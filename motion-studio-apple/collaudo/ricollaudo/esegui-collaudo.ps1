# Motion Studio - collaudo in EffectCraft
# Uso:  powershell -ExecutionPolicy Bypass -File esegui-collaudo.ps1 [-Porta 9877] [-Solo 00,01]
# Requisiti: EffectCraft aperto con porta di controllo attiva (--control 9877),
#            Preferenze > Scripting > "Allow Scripts to Write Files and Access Network" ATTIVO.
param([int]$Porta = 9877, [string[]]$Solo = @(), [int]$TimeoutSec = 600)
$ErrorActionPreference = "Stop"
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path $dir "risultati"
New-Item -ItemType Directory -Force -Path $out | Out-Null
$sintesi = Join-Path $out "collaudo-risultato.txt"
"Motion Studio - collaudo  $(Get-Date -Format s)" | Set-Content -Encoding UTF8 $sintesi
$files = Get-ChildItem -Path $dir -Filter *.jsx | Sort-Object Name
if ($Solo.Count -gt 0) { $files = $files | Where-Object { $p = $_.Name.Substring(0,2); $Solo -contains $p } }
function JsUnescape([string]$s) {
  return [regex]::Replace($s, '%u([0-9A-Fa-f]{4})|%([0-9A-Fa-f]{2})', {
    param($m)
    if ($m.Groups[1].Success) { [string][char][Convert]::ToInt32($m.Groups[1].Value, 16) }
    else { [string][char][Convert]::ToInt32($m.Groups[2].Value, 16) } })
}
$id = 0
foreach ($f in $files) {
  $id++
  Write-Host ("[{0}/{1}] {2} ..." -f $id, $files.Count, $f.Name) -NoNewline
  $t0 = Get-Date
  $req = @{ id = $id; method = "engine.execute"; params = @{ command = "file.runScript"; params = @{ path = $f.FullName } } } | ConvertTo-Json -Depth 6 -Compress
  $raw = ""; $err = ""
  try {
    $c = New-Object System.Net.Sockets.TcpClient
    $c.Connect("127.0.0.1", $Porta)
    $ns = $c.GetStream(); $ns.ReadTimeout = $TimeoutSec * 1000
    $w = New-Object System.IO.StreamWriter($ns); $w.NewLine = "`n"; $w.WriteLine($req); $w.Flush()
    $r = New-Object System.IO.StreamReader($ns)
    $raw = $r.ReadLine()
    $c.Close()
  } catch { $err = $_.Exception.Message }
  $sec = [math]::Round(((Get-Date) - $t0).TotalSeconds, 1)
  $base = [IO.Path]::GetFileNameWithoutExtension($f.Name)
  Set-Content -Encoding UTF8 -Path (Join-Path $out "$base.risposta.json") -Value ($(if ($err) { "ERRORE: $err" } else { $raw }))
  $dec = ""
  $m = [regex]::Match([string]$raw, 'MSTEST1\|([^|"\\]*)\|END')
  if ($m.Success) { $dec = JsUnescape $m.Groups[1].Value }
  $m2 = [regex]::Match([string]$raw, 'MS3D[^"\\]*')
  if (-not $dec -and $m2.Success) { $dec = $m2.Value }
  Add-Content -Encoding UTF8 $sintesi "`n===== $($f.Name)  ($sec s) ====="
  if ($err) { Add-Content -Encoding UTF8 $sintesi "ERRORE CONNESSIONE/TIMEOUT: $err" }
  elseif ($dec) { Add-Content -Encoding UTF8 $sintesi $dec }
  else { Add-Content -Encoding UTF8 $sintesi "NESSUN BLOCCO MSTEST1 NELLA RISPOSTA. Risposta grezza (primi 2000 car.):"; Add-Content -Encoding UTF8 $sintesi ([string]$raw).Substring(0, [math]::Min(2000, ([string]$raw).Length)) }
  Write-Host (" {0} s {1}" -f $sec, $(if ($err) { "ERRORE" } elseif ($dec -match 'KO\s') { "con KO" } else { "ok" }))
}
Write-Host "Fatto. Sintesi: $sintesi"
