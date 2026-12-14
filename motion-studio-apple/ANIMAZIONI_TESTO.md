# Motion Studio: animazioni di testo (controllo + playlist)

Data: 14/12/2026. Il plugin genera script per **EffectCraft**: tutto è scritto con le API di scripting che il bundle già usa in EffectCraft (animatori di testo, selettori, keyframe, Glow, Turbulent Displace, maschere, espressione `loopOut`).

## 1. Controllo delle 28 animazioni esistenti: problemi trovati

| Problema | Effetto in EffectCraft |
|---|---|
| **Colore Accento / Evidenzia Giallo**: il keyframe animava *Start* da 0 a 100 | Il testo partiva colorato e tornava bianco: l'opposto dell'anteprima e del nome |
| **Rimbalzo / Elastico / Pop**: la curva di rimbalzo era applicata a *Start* del selettore | Le lettere non rimbalzavano: oltre il 100% e sotto lo 0% il selettore non fa nulla, quindi il rimbalzo spariva |
| **Durata**: l'anteprima usava un ritardo fisso di 0,07 s per lettera più la durata; lo script spalmava tutto sulla durata | Tempi diversi tra anteprima e risultato |
| **Distanze**: l'anteprima misurava in px a 960, lo script in px a 1920 | A parità di testo, movimenti circa 2 volte diversi |
| **Uscita** (`inOut: "Uscita"`): gli stessi keyframe dell'entrata | L'uscita non funzionava |
| **Ancoraggio per parola**: mancava | Nei preset per parola, scala e rotazione agivano su ogni lettera invece che sulla parola |

## 2. Correzione: un solo motore per anteprima ed EffectCraft

Nuovo file `textfx.js`, in JavaScript **ES3**, lo stesso dialetto dello scripting di EffectCraft (verificato con un parser ES3).

- `MSFX_LIB()` definisce ogni preset come funzione dello stato di ogni lettera, parola o riga nel tempo. Lo stato comprende:
  - posizione, scala, scala X e scala Y, rotazione, opacità, blur, skew e colore;
  - le distanze in **em** (multipli del corpo del font), così valgono a qualunque risoluzione.
- L'**anteprima** Canvas disegna esattamente quello stato.
- `MSFX_APPLY()` crea in **EffectCraft** un animatore per unità, con un selettore quadrato che copre solo quell'unità. Poi "cuoce" lo stesso stato in keyframe: calcolato a ogni fotogramma, poi ridotto alle sole chiavi necessarie (interpolazione lineare entro 0,25 px / 0,05° / 0,25% di opacità dal valore esatto). L'anteprima e il risultato coincidono per costruzione.
- Preset ciclici: un periodo di keyframe più `loopOut('cycle')`.
- Preset a testo sorgente (Scramble, Macchina da Scrivere, Conto alla Rovescia): keyframe del testo, come prima.
- Effetti di livello: Glow (`addDeepGlow` del bundle), Turbulent Displace con evoluzione animata, maschera rettangolare per i reveal.

### Verifica eseguita

- Tutti i **69 preset** sono stati eseguiti su un finto progetto EffectCraft che registra animatori e keyframe, con i testi "SAMPLE" e "Motion Studio". Risultati:
  - nessun errore;
  - numero di animatori corretto (uno per unità, spazi esclusi);
  - ogni animazione d'entrata termina sul testo a riposo;
  - i loop si chiudono e hanno `loopOut`.
  Le uniche "eccezioni" sono volute: Evidenzia Giallo resta al 118% ed evidenziato, e Fade In e Out termina sparito.
- Lo script `.jsx` scaricato dal pulsante Applica è sintatticamente valido.
- L'anteprima gira in Chromium senza errori JavaScript.
- **Non verificato**: l'esecuzione dentro EffectCraft, che non è disponibile in questo ambiente. Da provare una volta sul tuo PC.

## 3. Playlist: 64 video, 41 nuovi preset

Fonte: playlist YouTube di Smertimba Graphics (tutorial per After Effects). Le animazioni sono state ricostruite da zero, con codice originale, per EffectCraft.

YouTube blocca la visione dei video da server cloud (verifica anti-bot), quindi **non ho potuto guardare i video interi**. Ho analizzato, per ogni video, il titolo, la copertina e 3 fotogrammi automatici. Per le animazioni semplici basta; per i dettagli fini (tempi esatti, curve) sono ricostruzioni fedeli allo stile, non copie fotogramma per fotogramma.

Nell'app i preset della playlist hanno il numero del video (es. `#14`) e c'è un filtro **Tutti / Base / Playlist / Loop**.

| # | Video | Preset in Motion Studio |
|---|---|---|
| 1 | Animazione fluida del testo in After Effects | ✅ Fluido Lettere |
| 2 | 5 animazioni di titoli in After Effects / Tutorial di After Effects | ➖ Raccolta di 5 animazioni: dalle miniature non si distinguono una per una; quelle riconoscibili (fade, blur, rimbalzo, scala) sono già coperte |
| 3 | Tutorial sull'animazione di testo flicker in After Effects / Effetto testo tremolante | ✅ Flicker |
| 4 | Animazione testo fluido in After Effects / Animazione rivelazione testo / Animazione titolo | ✅ Reveal Fluido |
| 5 | Tutorial sull'effetto rimbalzo del testo in After Effects / Nessuna espressione | ✅ Rimbalzo Overshoot |
| 6 | Come realizzare un'ANIMAZIONE DEL TESTO FLUIDA in After Effects | ✅ Parole Glow |
| 7 | Scala l'animazione del testo in After Effects / Tutorial sull'animazione del testo | ✅ Scala dal Basso |
| 8 | Animazione BOUNCE TEXT in After Effects / NESSUNA ESPRESSIONE | ✅ Rimbalzo Caduta |
| 9 | Dripping Liquid Text Tutorial in After Effects  / Drip Effect | ✅ Liquido (gocce) — approssimato |
| 10 | Tutorial di animazione di dissolvenza in entrata e in uscita del testo in After Effects / Animazi... | ✅ Fade In e Out |
| 11 | Tutorial sul testo cinematografico in After Effects / Effetto sfocatura cinematografico / Animazi... | ✅ Cinematico Blur |
| 12 | Tutorial sull'animazione del testo scorrevole in After Effects / Testo scorrevole / Nessun plugin | ✅ Rolling |
| 13 | Tutorial per creare un timer per il conto alla rovescia in After Effects | ✅ Conto alla Rovescia |
| 14 | Text Along Path Tutorial in After Effects / Text On Path | ✅ Su Tracciato |
| 15 | Tutorial sull'animazione dell'effetto testo scritto a mano in After Effects / Effetto Scrivi su | ✅ Scrittura — approssimato |
| 16 | Tutorial sul testo 3D di Element in After Effects / Animazione del testo 3D in Element 3D | ➖ Richiede il plugin Element 3D |
| 17 | Light Stroke Text Tutorial in After Effects / Text Reveal / Text Animation | ➖ Tratto luminoso che percorre il contorno: servono i tracciati delle lettere (non disponibili da script) |
| 18 | Add Text Behind Moving Object in After Effects / Rotobrush Tutorial | ➖ Testo dietro un soggetto: richiede rotoscoping di un video |
| 19 | 10 animazioni di testo in After Effects / 10 animazioni di titoli / Tutorial di After Effects | ➖ Raccolta di 10 animazioni: come sopra, coperte da Fade/Fluido/Rimbalzo/Macchina da scrivere |
| 20 | Tutorial sul testo POP UP in After Effects / Effetto rimbalzo del testo | ✅ Pop Up Blur |
| 21 | Tutorial di animazione per la rivelazione del testo in linea in After Effects / Maschera per la r... | ✅ Reveal da Linea |
| 22 | Come aggiungere un testo ondulato in After Effects | ✅ Onda Continua |
| 23 | Tutorial semplice per creare effetti neon luminosi in After Effects / Nessun plugin | ✅ Neon |
| 24 | Camera Fly Through 3D Text Tutorial in After Effects | ✅ Volo Attraverso (2D) — approssimato |
| 25 | Animazione di rivelazione del testo in After Effects / Animazione di testo scorrevole | ✅ Reveal dal Basso |
| 26 | Tutorial sull'animazione Split Typography in After Effects / Tipografia creativa / Testo Split-Stack | ➖ Composizione tipografica a più livelli (non è un animatore di testo) |
| 27 | Animazione della posizione del testo in After Effects / Animazione di rivelazione del testo / Ani... | ✅ Slide Lettere Blur |
| 28 | Effetto testo fluttuante e tremolante in After Effects / Effetto fluttuante / Effetto tremolante ... | ✅ Fluttua + Trema |
| 29 | Tutorial sull'animazione del rimbalzo del testo in After Effects / Effetto rimbalzo del testo | ✅ Rimbalzo Caduta |
| 30 | Tutorial per titoli animati in After Effects / Animazione del testo | ✅ Titolo Inclinato |
| 31 | Tutorial per animare un testo rimbalzante in After Effects / Overshoot Bounce / Nessun plugin | ✅ Rimbalzo Overshoot Scala |
| 32 | How to Reveal Text in After Effects / New Track Matte / After Effects 2026 | ✅ Reveal dal Basso |
| 33 | Animazione del testo scorrevole in After Effects / Animazione del testo scorrevole | ✅ Rolling |
| 34 | Tutorial di animazione di testo 3D in After Effects / SENZA PLUGIN / Testo 3D riflettente | ➖ Estrusione 3D con livelli duplicati e riflessi |
| 35 | RIDIMENSIONAMENTO AUTOMATICO DELLA CASELLA DI TESTO in After Effects | ➖ Box che si ridimensiona: già nella sezione Box |
| 36 | Come aggiungere un VIDEO all'interno del TESTO / Tutorial After Effects | ➖ Video dentro il testo: compositing con footage (track matte) |
| 37 | Callout Title Tutorial in After Effects / Animated Call Out Title / Motion Track | ➖ Callout con motion tracking su un video |
| 38 | Tutorial sull'effetto contorno del testo in After Effects / Effetto contorno del testo | ➖ Testo dietro un soggetto: richiede rotoscoping di un video |
| 39 | Animazione del testo in sezioni in After Effects / Nessun plugin | ➖ Taglio a metà: servono due livelli duplicati con maschere |
| 40 | Tutorial sull'animazione del testo in espansione in After Effects / Effetto testo in espansione | ✅ Espandi |
| 41 | Come AGGIUNGERE MOSSO AL TESTO in After Effects | ✅ Mosso |
| 42 | Animazione di capovolgimento del testo in After Effects / Animazione del testo / Rivelazione del ... | ✅ Capovolgi Lettere |
| 43 | Typewriter Text Effect Tutorial in After Effects / Without Expressions | ✅ Macchina da Scrivere (base) |
| 44 | Tutorial sull'animazione dinamica del testo in After Effects / Tutorial sulla grafica animata | ✅ Salto Dinamico |
| 45 | POP UP BOUNCE Animation in After Effects / TEXT ANIMATION | ✅ Pop Lettere |
| 46 | Come creare l'effetto MACCHINA DA SCRIVERE in After Effects | ✅ Macchina da Scrivere (base) |
| 47 | Tutorial testo 3D in After Effects / Senza plugin / Animazione testo 3D | ➖ Estrusione 3D con livelli duplicati |
| 48 | Tutorial sull'animazione di titoli cinematografici 3D in After Effects / Animazione di testo Elem... | ✅ Cinematico 3D (2D) — approssimato |
| 49 | Animazione testo rapida in After Effects / Animazione testo in After Effects | ✅ Scatto Rapido |
| 50 | SMOOTH TEXT Animation in After Effects | ✅ Glow Fluido |
| 51 | Come far tremolare il testo in After Effects | ✅ Flicker |
| 52 | I 5 MIGLIORI PRESET DI ANIMAZIONE DEL TESTO in After Effects | ➖ Raccolta di 5 preset After Effects: coperti da Fade, Blur, Macchina da Scrivere, Rimbalzo |
| 53 | Stretch Text Tutorial in After Effects / No Plugins / Stretch Effect | ✅ Stretch Verticale |
| 54 | Animazione del testo speculare in After Effects / Effetto di riflessione del testo / Titolo cinem... | ➖ Riflesso a specchio: serve un livello duplicato e ribaltato |
| 55 | Tutorial per animare testi accattivanti in After Effects / Tutorial di tipografia | ✅ Promo Snappy |
| 56 | Effetto di allungamento del testo in After Effects / Effetto rimbalzo del testo | ✅ Stretch Pop |
| 57 | 3D Text Animation in After Effects / No Plugins / Extrude Text | ➖ Estrusione 3D con livelli duplicati |
| 58 | Tutorial sull'animazione del titolo del trailer cinematografico in After Effects / Nessun plugin | ✅ Trailer Cinematico |
| 59 | Animazione di testo casuale e fluida in After Effects | ✅ Casuale Fluido |
| 60 | Animazione di dissolvenza del testo uniforme in After Effects | ✅ Fade Casuale |
| 61 | Turbulent Displace Text Effect in After Effects / NO PLUGINS / Text Effects for TIKTOK | ✅ Turbolento |
| 62 | Fai rimbalzare il testo all'infinito con questo trucco in After Effects | ✅ Rimbalzo Infinito |
| 63 | Come aggiungere un VIDEO NEL TESTO in After Effects | ➖ Video dentro il testo: compositing con footage |
| 64 | Come aggiungere un VIDEO NEL TESTO in After Effects / Video nel testo | ➖ Video dentro il testo: compositing con footage |
✅ 46 video coperti, di cui 4 approssimati. Diversi video coprono la stessa animazione, quindi i preset nuovi sono 41.
➖ 18 video non coperti: sono raccolte già coperte da altri preset, richiedono 3D/plugin o compositing con video, oppure non sono animazioni di testo. Il motivo è indicato per ognuno.

## 4. Personalizzazioni (aggiornamento)

Nella sezione Testo, sotto l'anteprima, c'è il pannello **Personalizza**. Ogni opzione passa dal motore condiviso: vale nell'anteprima grande, nelle mini-anteprime e nello script per EffectCraft.

| Opzione | Cosa fa | Limiti |
|---|---|---|
| **Intensità** (0–200%) | Moltiplica spostamenti, rotazioni, blur, skew e variazioni di scala. A 0% resta solo la dissolvenza. | – |
| **Ritardo tra unità** (0–300 ms, oppure Auto) | Tempo tra una lettera/parola e la successiva. Auto usa il valore del preset. | – |
| **Provenienza** (Preset, ← Sx, Dx →, ↓ Alto, ↑ Basso) | Ruota la direzione di arrivo del preset; anche i percorsi curvi (es. Su Tracciato) ruotano. | Disattivata per i preset senza spostamento direzionale (fade, zoom, flicker, loop…). |
| **Ordine** (Preset, Inizio, Fine, Centro, Lati, Casuale) | Ordine in cui partono le unità. Con Casuale compare "Nuovo ordine casuale" (cambia il seme). | – |
| **Easing** (Del preset, Morbida, Morbida forte, Esponenziale, Ease in-out, Accelera, Lineare, Back, Elastica, Rimbalzo) | Sostituisce la curva principale del preset. | Non cambia i preset con curva propria: Flicker, Neon, Mosso, Salto Dinamico, loop. |
| **Modalità** (Entrata, Uscita, Entrata + Uscita, con pausa 0–4 s) | L'uscita è l'entrata al contrario: parte dal testo fermo e lo porta via con lo stesso ordine. | Non per i loop, i preset a testo sorgente e Fade In e Out. |
| **Colore testo** | Imposta il colore del layer in EffectCraft e nell'anteprima. | – |
| **Colore accento** | Colore d'arrivo di Colore Accento, Evidenzia Giallo e Neon. | Attivo solo su quei preset. |

Quando un'opzione non si applica al preset selezionato, il controllo è disattivato e sotto compare una nota che lo spiega.

**Verifica:** 69 preset × 28 combinazioni di opzioni = **1.932 esecuzioni** dello script EffectCraft su progetto simulato, **0 problemi**. Ho controllato che:
- l'entrata finisca a riposo;
- l'uscita parta da riposo;
- con Entrata + Uscita il testo sia fermo a metà;
- i loop si chiudano;
- il colore venga applicato al layer.

Il motore è ancora ES3 valido. Il file .jsx scaricato dal pulsante Applica contiene le opzioni ed è sintatticamente valido. Resta da provare dentro EffectCraft vero.
