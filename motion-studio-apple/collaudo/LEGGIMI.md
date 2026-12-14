# Collaudo Motion Studio in EffectCraft

Script ExtendScript già pronti (motore testo + camera 3D incorporati, nessuna dipendenza).

| File | Contenuto |
|---|---|
| `00_sonda.jsx` | Sonda 3D: restituisce un codice `MS3D…` con le capacità camera rilevate |
| `01_camera_prova.jsx` | 1 movimento camera, senza PNG, non tiene la comp: verifica che la risposta arrivi |
| `02–19_testo.jsx` | 69 preset testo, 4 per file |
| `20–23_testo.jsx` | 4 combinazioni di opzioni su "Sale Lettere" (entrata+uscita, direzione+ordine, easing+intensità, colore) |
| `24–31_camera.jsx` | 22 movimenti camera, 3 per file |

Ogni file crea comp 1080×1920 nella cartella di progetto "MS Collaudo", legge i valori reali da EffectCraft,
li confronta con i motori della preview, salva PNG (inizio/metà/fine) e scrive tutto in
`MotionStudio_Collaudo/rapporto.txt` (accanto al progetto salvato, altrimenti Documenti, altrimenti temp).

Esecuzione automatica: `powershell -ExecutionPolicy Bypass -File esegui-collaudo.ps1`
(EffectCraft aperto con porta di controllo 9877; risultati in `risultati/`).
Prima prova: `-Solo 00,01`.
