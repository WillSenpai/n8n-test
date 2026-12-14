# Collaudo Motion Studio in EffectCraft

Script ExtendScript già pronti (motore testo + camera 3D incorporati, nessuna dipendenza).

| File | Contenuto |
|---|---|
| `00_sonda.jsx` | Sonda 3D: restituisce un codice `MS3D…` con le capacità camera rilevate |
| `01_camera_prova.jsx` | 1 movimento camera, senza PNG, non tiene la comp: verifica che la risposta arrivi |
| `02–19_testo.jsx` | 69 preset testo, 4 per file |
| `20–23_testo.jsx` | 4 combinazioni di opzioni su "Sale Lettere" (entrata+uscita, direzione+ordine, easing+intensità, colore) |
| `24–34_camera.jsx` | 22 movimenti camera, 2 per file (EffectCraft chiude la richiesta dopo 60 s) |

Ogni file crea comp 1080×1920 nella cartella di progetto "MS Collaudo", legge i valori reali da EffectCraft,
li confronta con i motori della preview, salva PNG (inizio/metà/fine) e scrive tutto in
`MotionStudio_Collaudo/rapporto.txt` (accanto al progetto salvato, altrimenti Documenti, altrimenti temp).

Esecuzione automatica: `powershell -ExecutionPolicy Bypass -File esegui-collaudo.ps1`
(EffectCraft aperto con porta di controllo 9877; risultati in `risultati/`).
Prima prova: `-Solo 00,01`.

## Ricollaudo (cartella `ricollaudo/`)

Storico: giro 1 su EffectCraft 0.26 → 96 OK, 0 KO; giro 2 → sonda testo: in EffectCraft il raggruppamento
dell'ancoraggio si trova per nome ("More Options" > "Anchor Point Grouping", matchName `anchorGrouping`);
Fly-Through con dissolvenza vicino alla camera verificato.

Giro 3: `00–05_testo_raggruppamento.jsx` = i 23 preset per parola/riga, ora con il raggruppamento impostato.
Esito atteso: nessun avviso "raggruppamento ancoraggio non leggibile".
