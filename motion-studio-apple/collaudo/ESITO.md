# Esito collaudo in EffectCraft 0.26 (Linux)

| Giro | Contenuto | Esito |
|---|---|---|
| 1 | 69 preset testo + 4 combinazioni + 22 movimenti camera + sonda 3D | 96 OK, 0 KO; proiezione camera = preview (max 0,06 px); 270 PNG |
| 2 | Sonda testo, Fly-Through, preset per parola | Raggruppamento ancoraggio trovato per nome; Fly-Through = preview |
| 3 | 23 preset per parola/riga con raggruppamento corretto | 23 OK, 0 KO, 0 avvisi; parole scalate/ruotate come blocco |

Correzioni nate dal collaudo:
- `escape()` assente in EffectCraft → codifica propria nel collaudo.
- Fly-Through: dissolvenza dei livelli vicino alla camera cotta in opacità (come la preview).
- Testo: "More Options" > "Anchor Point Grouping" (`anchorGrouping`) cercato anche per nome.
- Lotti camera da 2: EffectCraft chiude la richiesta di controllo dopo 60 s.

Aperti: comp di default 9:16; ampiezza di Crash Zoom / Pan / Truck (titolo tagliato a fine corsa) e
sfondo di Whip Tilt (banda nera in alto) — uguali nella preview, scelte di ampiezza.
