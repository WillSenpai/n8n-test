# Motion Studio HTML - ponte locale per Applica DIRETTO in EffectCraft
# -------------------------------------------------------------------
# Perche' serve: il canale di controllo di EffectCraft parla TCP grezzo
# (una riga JSON per comando, porta 9877) e il browser non puo' usarlo.
# Questo script fa da ponte: serve l'app su http://127.0.0.1:8765 e
# inoltra gli Apply a EffectCraft. Usa solo PowerShell, gia' presente
# su Windows: niente Python, niente amministratore, niente rete
# (ascolta solo su 127.0.0.1, cioe' questo PC).
#
# Avvio: doppio click su AVVIA_Motion_Studio.bat (o sul collegamento
# "Motion Studio" che questo script crea sul Desktop la prima volta).
# Lascia aperta la finestra mentre lavori; chiudila per fermare tutto.

$ErrorActionPreference = "Continue"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppPort = 8765
$ControlPort = 9877
$ConfigFile = Join-Path $Root "motion-studio-config.txt"

function Write-Step($msg) { Write-Host "  $msg" }
function Test-TcpPort($port) {
    $c = New-Object System.Net.Sockets.TcpClient([System.Net.Sockets.AddressFamily]::InterNetwork)
    try {
        $t = $c.ConnectAsync([System.Net.IPAddress]::Loopback, $port)
        if (-not $t.Wait(800)) { return $false }
        return (-not $t.IsFaulted)
    } catch { return $false } finally { $c.Close() }
}

# -------------------------------------------------------------------
# 1. Trova EffectCraft.exe (config salvata, registro, cartelle note,
#    collegamenti Desktop/Menu Avvio; ultima spiaggia: chiedi all'utente)
# -------------------------------------------------------------------
# Accetta solo un vero programma .exe (mai immagini, icone o documenti
# che hanno "EffectCraft" nel nome: Windows li aprirebbe col visualizzatore).
function Test-EffectCraftExe($p) {
    if (-not $p) { return $false }
    if ([IO.Path]::GetExtension($p) -ne ".exe") { return $false }
    if ((Split-Path $p -Leaf) -notlike "*EffectCraft*") { return $false }
    return (Test-Path -LiteralPath $p -PathType Leaf)
}

function Find-EffectCraft {
    if (Test-Path $ConfigFile) {
        $saved = (Get-Content $ConfigFile -TotalCount 1).Trim()
        if (Test-EffectCraftExe $saved) { return $saved }
        Remove-Item $ConfigFile -ErrorAction SilentlyContinue   # percorso salvato non valido: lo richiedo
    }
    $candidates = @()
    foreach ($base in @($env:LOCALAPPDATA, $env:ProgramFiles, ${env:ProgramFiles(x86)})) {
        if ($base) {
            $candidates += (Join-Path $base "Programs\EffectCraft\EffectCraft.exe")
            $candidates += (Join-Path $base "EffectCraft\EffectCraft.exe")
        }
    }
    if ($env:USERPROFILE) {
        $candidates += (Join-Path $env:USERPROFILE "Desktop\EffectCraft.exe")
        $candidates += (Join-Path $env:USERPROFILE "Downloads\EffectCraft.exe")
    }
    foreach ($p in $candidates) { if (Test-EffectCraftExe $p) { return $p } }

    $uninstallKeys = @(
        "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*",
        "HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall\*",
        "HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*"
    )
    foreach ($key in $uninstallKeys) {
        try {
            $apps = Get-ItemProperty $key -ErrorAction SilentlyContinue |
                Where-Object { $_.DisplayName -like "*EffectCraft*" }
            foreach ($a in $apps) {
                if ($a.InstallLocation) {
                    $exe = Join-Path $a.InstallLocation "EffectCraft.exe"
                    if (Test-EffectCraftExe $exe) { return $exe }
                }
                if ($a.DisplayIcon) {
                    $icon = ($a.DisplayIcon -split ",")[0].Trim('"')
                    if (Test-EffectCraftExe $icon) { return $icon }
                }
            }
        } catch {}
    }

    try {
        $shell = New-Object -ComObject WScript.Shell
        $lnkDirs = @(
            (Join-Path $env:USERPROFILE "Desktop"),
            (Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs"),
            (Join-Path $env:ProgramData "Microsoft\Windows\Start Menu\Programs")
        )
        foreach ($dir in $lnkDirs) {
            if (-not (Test-Path $dir)) { continue }
            $lnks = Get-ChildItem $dir -Filter "*.lnk" -Recurse -ErrorAction SilentlyContinue |
                Where-Object { $_.Name -like "*EffectCraft*" }
            foreach ($lnk in $lnks) {
                $target = $shell.CreateShortcut($lnk.FullName).TargetPath
                if (Test-EffectCraftExe $target) { return $target }
            }
        }
    } catch {}

    Write-Step "EffectCraft non trovato automaticamente: seleziona EffectCraft.exe nella finestra che si apre (una volta sola, poi lo ricordo)."
    try {
        Add-Type -AssemblyName System.Windows.Forms
        $dlg = New-Object System.Windows.Forms.OpenFileDialog
        $dlg.Title = "Dov'e' EffectCraft.exe?"
        $dlg.Filter = "EffectCraft (EffectCraft.exe)|EffectCraft.exe|Programmi (*.exe)|*.exe"
        if ($dlg.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK -and (Test-EffectCraftExe $dlg.FileName)) {
            Set-Content -Path $ConfigFile -Value $dlg.FileName -Encoding ASCII
            return $dlg.FileName
        }
    } catch {}
    return $null
}

# -------------------------------------------------------------------
# 2. Prepara EffectCraft: variabile utente (una volta) + avvio con
#    --control se non e' gia' in ascolto. Non chiude mai un
#    EffectCraft gia' aperto (potresti avere lavoro non salvato).
# -------------------------------------------------------------------
Write-Host ""
Write-Host "============================================"
Write-Host " Motion Studio - ponte per Applica diretto"
Write-Host "============================================"

try {
    if ([Environment]::GetEnvironmentVariable("EFFECTCRAFT_CONTROL_PORT", "User") -ne "$ControlPort") {
        [Environment]::SetEnvironmentVariable("EFFECTCRAFT_CONTROL_PORT", "$ControlPort", "User")
        Write-Step "Impostata una volta la variabile EFFECTCRAFT_CONTROL_PORT=${ControlPort} (da ora EffectCraft si apre sempre col canale attivo)."
    }
} catch {}
$env:EFFECTCRAFT_CONTROL_PORT = "$ControlPort"

$EcExe = Find-EffectCraft
if (Test-TcpPort $ControlPort) {
    Write-Step "EffectCraft e' gia' in ascolto sulla porta ${ControlPort}: Applica diretto pronto."
} elseif (Get-Process -Name "EffectCraft" -ErrorAction SilentlyContinue) {
    Write-Step "ATTENZIONE: EffectCraft e' aperto ma senza canale di controllo."
    Write-Step "Salva il lavoro, chiudi EffectCraft e rilancia AVVIA_Motion_Studio.bat:"
    Write-Step "lo riapro io nel modo giusto e Applica diventa diretto."
} elseif ($EcExe) {
    Write-Step "Avvio EffectCraft: $EcExe"
    Start-Process -FilePath $EcExe -ArgumentList "--control", "$ControlPort"
    $waited = 0
    while (-not (Test-TcpPort $ControlPort) -and $waited -lt 25) {
        Start-Sleep -Seconds 1; $waited++
    }
    if (Test-TcpPort $ControlPort) {
        Write-Step "EffectCraft pronto (canale di controllo attivo)."
    } else {
        Write-Step "EffectCraft si sta ancora aprendo: Applica diretto appena finisce di caricare."
    }
} else {
    Write-Step "EffectCraft non trovato: il ponte parte lo stesso; Applica scarichera' il .jsx finche' non lo selezioni."
}

# Collegamento sul Desktop per le prossime volte (un click e via)
try {
    $desktop = [Environment]::GetFolderPath("Desktop")
    $lnkPath = Join-Path $desktop "Motion Studio.lnk"
    if (-not (Test-Path $lnkPath)) {
        $shell = New-Object -ComObject WScript.Shell
        $lnk = $shell.CreateShortcut($lnkPath)
        $lnk.TargetPath = Join-Path $Root "AVVIA_Motion_Studio.bat"
        $lnk.WorkingDirectory = $Root
        $lnk.Description = "Motion Studio HTML - Applica diretto in EffectCraft"
        if ($EcExe -and (Test-Path $EcExe)) { $lnk.IconLocation = "$EcExe,0" }
        $lnk.Save()
        Write-Step "Creato il collegamento 'Motion Studio' sul Desktop: le prossime volte basta quello."
    }
} catch {}

# -------------------------------------------------------------------
# 3. Server locale minimo (TcpListener: niente diritti admin)
# -------------------------------------------------------------------
function Get-ScriptsDir {
    $dir = Join-Path $env:APPDATA "EffectCraft\Scripts"
    if (Test-Path (Join-Path $env:APPDATA "EffectCraft")) {
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
        return $dir
    }
    $out = Join-Path $Root "apply-out"
    if (-not (Test-Path $out)) { New-Item -ItemType Directory -Path $out -Force | Out-Null }
    return $out
}

function Send-Response($stream, $code, $contentType, $bytes) {
    $reason = @{200="OK";204="No Content";400="Bad Request";404="Not Found"}[$code]
    $head = "HTTP/1.1 $code $reason`r`n" +
            "Content-Type: $contentType`r`n" +
            "Content-Length: $($bytes.Length)`r`n" +
            "Access-Control-Allow-Origin: *`r`n" +
            "Access-Control-Allow-Methods: GET, POST, OPTIONS`r`n" +
            "Access-Control-Allow-Headers: Content-Type`r`n" +
            "Access-Control-Allow-Private-Network: true`r`n" +
            "Connection: close`r`n`r`n"
    $headBytes = [System.Text.Encoding]::ASCII.GetBytes($head)
    $stream.Write($headBytes, 0, $headBytes.Length)
    if ($bytes.Length -gt 0) { $stream.Write($bytes, 0, $bytes.Length) }
    $stream.Flush()
}
function Send-Json($stream, $code, $obj) {
    $json = $obj | ConvertTo-Json -Compress -Depth 5
    Send-Response $stream $code "application/json" ([System.Text.Encoding]::UTF8.GetBytes($json))
}

function Invoke-Apply($stream, $bodyText) {
    try {
        $data = $bodyText | ConvertFrom-Json
        $name = [System.IO.Path]::GetFileName([string]$data.name)
        if (-not $name.EndsWith(".jsx")) { $name += ".jsx" }
        $dest = Join-Path (Get-ScriptsDir) $name
        [System.IO.File]::WriteAllText($dest, [string]$data.code, (New-Object System.Text.UTF8Encoding($false)))
        Write-Step "Apply ricevuto: $name"
        try {
            $req = @{ id = 1; method = "engine.execute";
                      params = @{ command = "file.runScript"; params = @{ path = $dest } } } |
                   ConvertTo-Json -Compress -Depth 5
            $tcp = New-Object System.Net.Sockets.TcpClient([System.Net.Sockets.AddressFamily]::InterNetwork)
            $tcp.Connect([System.Net.IPAddress]::Loopback, $ControlPort)
            $ns = $tcp.GetStream()
            $ns.ReadTimeout = 180000
            $reqBytes = [System.Text.Encoding]::UTF8.GetBytes($req + "`n")
            $ns.Write($reqBytes, 0, $reqBytes.Length)
            $reader = New-Object System.IO.StreamReader($ns, [System.Text.Encoding]::UTF8)
            $resp = $reader.ReadLine()
            $tcp.Close()
            Write-Step "Applicato diretto in EffectCraft."
            Send-Json $stream 200 @{ ok = $true; mode = "one-click"; path = $dest; result = "$resp" }
        } catch {
            Write-Step "EffectCraft non in ascolto: .jsx salvato in $dest"
            Send-Json $stream 200 @{ ok = $true; mode = "manual"; path = $dest }
        }
    } catch {
        Send-Json $stream 400 @{ error = "$_" }
    }
}

$mime = @{ ".html"="text/html; charset=utf-8"; ".js"="text/javascript"; ".css"="text/css";
           ".png"="image/png"; ".jpg"="image/jpeg"; ".wav"="audio/wav"; ".json"="application/json" }

if (Test-TcpPort $AppPort) {
    Write-Step "Il ponte e' gia' attivo: apro il browser."
    try { Start-Process "http://127.0.0.1:$AppPort/" } catch {}
    exit 0
}

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $AppPort)
try { $listener.Start() } catch {
    Write-Step "Porta $AppPort occupata da un altro programma: chiudilo e riprova."
    Read-Host "Premi Invio per chiudere"
    exit 1
}
Write-Step "Motion Studio: http://127.0.0.1:$AppPort/ (apro il browser...)"
Write-Step "Lascia aperta questa finestra mentre lavori. Chiudila per fermare tutto."
try { Start-Process "http://127.0.0.1:$AppPort/" } catch {}

while ($true) {
    $client = $null
    try {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        $stream.ReadTimeout = 8000
        # Leggi richiesta grezza: intestazioni + corpo secondo Content-Length
        $buf = New-Object System.IO.MemoryStream
        $chunk = New-Object byte[] 16384
        $headerEnd = -1; $contentLength = 0
        while ($true) {
            $n = $stream.Read($chunk, 0, $chunk.Length)
            if ($n -le 0) { break }
            $buf.Write($chunk, 0, $n)
            if ($headerEnd -lt 0) {
                $text = [System.Text.Encoding]::ASCII.GetString($buf.ToArray())
                $idx = $text.IndexOf("`r`n`r`n")
                if ($idx -ge 0) {
                    $headerEnd = $idx + 4
                    if ($text -match "(?im)^Content-Length:\s*(\d+)") { $contentLength = [int]$Matches[1] }
                }
            }
            if ($headerEnd -ge 0 -and ($buf.Length - $headerEnd) -ge $contentLength) { break }
        }
        $raw = $buf.ToArray()
        if ($raw.Length -eq 0) { $client.Close(); continue }
        $headText = [System.Text.Encoding]::ASCII.GetString($raw, 0, [Math]::Min($headerEnd, $raw.Length))
        $firstLine = ($headText -split "`r`n")[0]
        $parts = $firstLine -split " "
        $method = $parts[0]; $path = $parts[1]
        $bodyText = ""
        if ($contentLength -gt 0 -and $raw.Length -gt $headerEnd) {
            $bodyText = [System.Text.Encoding]::UTF8.GetString($raw, $headerEnd, $raw.Length - $headerEnd)
        }

        if ($method -eq "OPTIONS") {
            Send-Response $stream 204 "text/plain" (New-Object byte[] 0)
        } elseif ($path -eq "/api/ping") {
            Send-Json $stream 200 @{ ok = $true; control = (Test-TcpPort $ControlPort); scriptsDir = (Get-ScriptsDir) }
        } elseif ($method -eq "POST" -and $path -eq "/api/apply") {
            Invoke-Apply $stream $bodyText
        } elseif ($method -eq "GET") {
            $rel = [System.Uri]::UnescapeDataString(($path -split "\?")[0]).TrimStart("/")
            if ($rel -eq "" -or $rel -eq "index.html") { $rel = "Motion_Studio.html" }
            $full = Join-Path $Root $rel
            $fullNorm = [System.IO.Path]::GetFullPath($full)
            if ($fullNorm.StartsWith([System.IO.Path]::GetFullPath($Root)) -and (Test-Path $fullNorm -PathType Leaf)) {
                $ext = [System.IO.Path]::GetExtension($fullNorm).ToLower()
                $type = $mime[$ext]; if (-not $type) { $type = "application/octet-stream" }
                Send-Response $stream 200 $type ([System.IO.File]::ReadAllBytes($fullNorm))
            } else {
                Send-Json $stream 404 @{ error = "not found" }
            }
        } else {
            Send-Json $stream 404 @{ error = "not found" }
        }
    } catch {
        # Connessione chiusa dal browser ecc.: continua ad ascoltare
    } finally {
        if ($client) { try { $client.Close() } catch {} }
    }
}
