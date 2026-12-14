# Motion Studio HTML: audit UI e restyling in stile Apple

Data: 14/12/2026. Ambito: `index.html`, `style.css`, `app.js` (solo le parti di UI) e `Motion_Studio.html` (rigenerato con `build-single.py`).
Logica, builder JSX, ponte EffectCraft e preview canvas: **non modificati**.

## 1. Audit della UI originale

| # | Area | Problema | Gravità |
|---|------|----------|---------|
| 1 | Gerarchia visiva | Tutto è "vetro" viola: topbar, nav, card e footer hanno lo stesso peso, quindi l'occhio non trova il punto focale (la preview). | Alta |
| 2 | Sfondo | Tre blob sfocati colorati (viola, blu, rosa) dietro elementi semitrasparenti: rumore visivo, contrasto variabile a seconda della zona. | Alta |
| 3 | Contrasto | Il testo secondario `--muted` (#cfc8ea) su vetro bianco al 13% sopra blob chiari scende sotto 4.5:1 in diversi punti. Con le palette chiare (Giallo) il problema peggiora. | Alta |
| 4 | Stato selezionato | La selezione usa il riempimento pieno con l'accento (nav, liste, preset, pulsanti `aria-pressed`): troppi blocchi viola saturi in competizione con il CTA primario. | Media |
| 5 | CTA | "Applica in EffectCraft" ha lo stesso colore della voce di nav attiva e della lista attiva: l'azione principale non si distingue. | Media |
| 6 | Navigazione | La scrollbar custom è una barra viola di 8px a tutta larghezza, molto pesante e visibile anche quando non serve. Le frecce sono rettangoli alti 52px. | Media |
| 7 | Tipografia | Una sola scala poco differenziata (19/14/13/12px), niente tracking ottico, titoli card deboli rispetto ai contenuti. | Media |
| 8 | Slider | `accent-color` di default: traccia e thumb del browser, diversi tra un sistema operativo e l'altro, senza riempimento coerente. | Bassa |
| 9 | Segmented control | "In/Out", "Verticale/Orizzontale" e le direzioni sono pulsanti separati, non un controllo segmentato riconoscibile. | Bassa |
| 10 | Stato del ponte | "Ponte: …" è solo testo: non c'è un indicatore immediato di stato (off / locale / diretto). | Bassa |
| 11 | Layout largo | Su schermi ampi il contenuto si allarga senza limiti, perché non c'è una larghezza massima. | Bassa |
| 12 | Mobile | La topbar va a capo su 3 righe (fps, ponte, aiuto) e consuma metà della prima schermata. | Bassa |
| 13 | Palette | Le 10 palette cambiano lo sfondo dell'intera app: il risultato cambia identità visiva a ogni scelta, e alcune combinazioni hanno un contrasto insufficiente. | Media |

## 2. Linee guida applicate (design language Apple)

Nota: la pagina `uiskillbook.com/design-md/apple` non era raggiungibile dalla rete di questa sessione. Ho applicato i token del design language di apple.com e delle Apple HIG:

- **Superfici:** pagina `#f5f5f7`, card `#ffffff` con raggio 18px e ombra morbida. La preview video resta su nero, come le "product tile" Apple.
- **Testo:** `#1d1d1f` per il primario, `#6e6e73` per il secondario, `#86868b` per il terziario.
- **Font:** stack SF Pro Display / Text (`-apple-system`), con Inter come fallback. Tracking negativo: -0.022em a 17px, -0.016em a 14px, -0.01em a 12px.
- **Accento:** `#0071e3`, hover `#0077ed`. Link e azioni testuali in blu.
- **Pulsanti:** a pillola (raggio 980px). Il primario è pieno in accento a 17px, il secondario usa `#e8e8ed`.
- **Global nav traslucida e sticky:** `rgba(251,251,253,.8)` con `saturate(180%) blur(20px)` e un hairline in basso.
- **Sub-nav a "chiclet":** icona e label senza riquadri. La sezione attiva ha label e icona in accento su una tinta al 9%. Le icone sono maschere CSS, quindi seguono il colore.
- **Selezione stile configuratore Apple Store:** bordo da 1px `#d2d2d7`, che diventa un bordo accento da 2px quando l'elemento è selezionato.
- **Slider iOS:** traccia da 4px con riempimento in accento, thumb bianco da 22px con ombra.
- **Segmented control:** track `rgba(118,118,128,.12)`, segmento attivo bianco con ombra.
- **Pulsanti freccia circolari** in stile carosello apple.com. La scrollbar della nav è sottile (3px) e si nasconde quando tutte le sezioni sono visibili.
- **Focus ring accessibile** da 4px con l'accento al 35%. `prefers-reduced-motion` resta rispettato.
- **Palette → colori d'accento:** le 10 palette ora cambiano solo l'accento e usano i system color Apple nelle varianti con contrasto AA su bianco. Il Giallo ha il testo scuro. Gli `id` sono rimasti gli stessi, quindi i preset salvati restano compatibili.
- **Indicatore di stato del ponte:** pallino grigio (download .jsx), arancione (ponte locale), verde (applica diretto).
- **Contenuto:** larghezza massima 1280px, centrato. Footer in stile apple.com (12px, hairline in alto).
- **Mobile:** fps e sottotitolo nascosti, nav non sticky, liste orizzontali.

## 3. File modificati

- `style.css`: riscritto da zero.
- `app.js`: modifiche mirate:
  - palette con accenti Apple;
  - `applyPalette` cambia solo l'accento;
  - icone nav come maschere CSS;
  - riempimento degli slider (`paintRange`);
  - `data-state` sul chip del ponte;
  - swatch circolari e testi della sezione Palette;
  - classe `fits` sulla nav.
- `Motion_Studio.html`: rigenerato con `build-single.py`.

## 4. Verifica

Ho aperto l'app in Chromium (1440×900 e 390×844) e fatto un tour completo, registrato in `Motion_Studio_Apple_UI_registrazione.mp4` (circa 98 s):

- Template: cambio template, testo personalizzato, slider del blur;
- Velocity;
- Testo: preset e testo campione;
- Box: tipi e titolo;
- Captions: verticale e orizzontale;
- Transizioni;
- Progetti;
- Palette: Viola, Verde, ripristino;
- dialog "Come applicare".

Durante il tour non sono emersi errori. L'apply reale in EffectCraft non è testabile qui: il codice del ponte non è stato modificato.
