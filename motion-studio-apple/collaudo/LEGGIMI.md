# Collaudo Motion Studio in EffectCraft

Script ExtendScript già pronti (motore testo + camera 3D incorporati, nessuna dipendenza).

| File | Contenuto |
|---|---|
| `00_sonda.jsx` | Sonda 3D: restituisce un codice `MS3D…` con le capacità camera rilevate |
| `01_camera_prova.jsx` | 1 movimento camera, senza PNG, non tiene la comp: verifica che la risposta arrivi |
| `02–19_testo.jsx` | 69 preset testo, 4 per file |
| `20–23_testo.jsx` | 4 combinazioni di opzioni su "Sale Lettere" (entrata+uscita, direzione+ordine, easing+intensità, colore) |
| `24–34_camera.jsx` | 22 movimenti camera, 2 per file (EffectCraft chiude la richiesta dopo 60 s) |
| `35_camera_sequenza.jsx` | 2 sequenze (3 e 4 movimenti, Dopo/Insieme) sulla stessa camera: rig confrontato a ogni fotogramma |
| `36_camera_continua.jsx` | Comp con un testo: prima camera, indicatore a 1,5 s / 1,2 s, poi **Continua**. Verifica che prima dell'indicatore la camera resti com'era e che dopo prosegua senza salti (usa `removeKey` e `comp.time`, non ancora provati su EffectCraft) |

Ogni file crea comp 1080×1920 nella cartella di progetto "MS Collaudo", legge i valori reali da EffectCraft,
li confronta con i motori della preview, salva PNG (inizio/metà/fine) e scrive tutto in
`MotionStudio_Collaudo/rapporto.txt` (accanto al progetto salvato, altrimenti Documenti, altrimenti temp).

Esecuzione automatica: `powershell -ExecutionPolicy Bypass -File esegui-collaudo.ps1`
(EffectCraft aperto con porta di controllo 9877; risultati in `risultati/`).
Prima prova: `-Solo 00,01`.

Il collaudo controlla i valori a **ogni fotogramma** (testo e rig camera): serve a verificare che EffectCraft
interpoli in modo lineare i keyframe ridotti. Esito dei giri precedenti: `ESITO.md`.
