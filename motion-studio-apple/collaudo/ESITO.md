# Esito collaudo in EffectCraft 0.26 (Linux)

| Giro | Contenuto | Esito |
|---|---|---|
| 1 | 69 preset testo + 4 combinazioni + 22 movimenti camera + sonda 3D | 96 OK, 0 KO; proiezione camera = preview (max 0,06 px); 270 PNG |
| 2 | Sonda testo, Fly-Through, preset per parola | Raggruppamento ancoraggio trovato per nome; Fly-Through = preview |
| 3 | 23 preset per parola/riga con raggruppamento corretto | 23 OK, 0 KO, 0 avvisi; parole scalate/ruotate come blocco |
| 4 | Collaudo completo, valori a ogni fotogramma | Testo 73/73 OK (keyframe ridotti interpolati correttamente); camera 16/22 OK (max 0,29 px), 6 crash di EffectCraft |
| 5 | Camera 22 movimenti, sfondo 2D | **22/22 OK, 0 crash**, max 0,35 px a ogni fotogramma; lotti da ~13 s (prima 55–100 s); titolo intero e nessuna zona scoperta nei PNG |

Correzioni nate dal collaudo:
- `escape()` assente in EffectCraft → codifica propria nel collaudo.
- Fly-Through: dissolvenza dei livelli vicino alla camera cotta in opacità (come la preview).
- Testo: "More Options" > "Anchor Point Grouping" (`anchorGrouping`) cercato anche per nome.
- Lotti camera da 2: EffectCraft chiude la richiesta di controllo dopo 60 s.

Dopo il giro 3 (da verificare con il giro 4, collaudo completo):
- formato delle comp nuove selezionabile, 9:16 di default;
- ampiezze per il 9:16 (Truck 100 px, Pan 5°, Crash Zoom ×1.2, Orbit max 45°) e sfondo 6×5 schermi;
- keyframe ridotti con interpolazione lineare (camera −75%, testo ≈ −38%), controllati a ogni fotogramma.

Giro 4 → crash camera: compaiono solo nei lotti con Push-in/Hook Punch, Orbit lento, Whip Tilt, Floating.
Causa più probabile: lo sfondo 3D ingrandito a 6×5 schermi (con la compensazione di profondità ≈ 14.000×20.000 px,
≈ 290 Mpx) su renderer software. Correzione: sfondo 2D a tutto schermo, fuori dal rig (1080×1920), mai scoperto.
Lotti camera corretti (2 movimenti per file, senza sovrapposizioni). Da verificare: giro 5, file 24–34.

**Esito finale (giro 5):** motore testo (69 preset + opzioni) e motore camera 3D (22 movimenti) verificati in
EffectCraft 0.26 su Linux, valori confrontati con la preview a ogni fotogramma. Il crash del giro 4 era dovuto allo
sfondo 3D enorme: con lo sfondo 2D i lotti camera sono ~4 volte più veloci e stabili.
