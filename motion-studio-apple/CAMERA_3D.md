# Motion Studio — Camera 3D per il 9:16 (fase 0 + fase 1)

Nuova sezione **Camera 3D** nel plugin, per EffectCraft. Contiene:

1. **Sonda EffectCraft**: uno script che verifica cosa supporta davvero il 3D di EffectCraft.
2. **Motore camera condiviso** (`camfx.js`): la preview 9:16 e lo script per EffectCraft leggono lo stesso stato del rig. Quello che vedi in anteprima è quello che viene creato.
3. **Catalogo di 22 movimenti**, con preview CSS 3D vera (prospettiva, parallasse, orbite), zone sicure TikTok/Reels/Shorts e "Applica in EffectCraft".

Video dimostrativo: `Motion_Studio_Camera_3D.mp4`.

## 1. Sonda (fase 0)

**Esegui sonda in EffectCraft** fa queste operazioni:

- crea una comp temporanea 1080×1920;
- prova ogni funzione dentro un `try/catch`;
- **elimina la comp**;
- restituisce un codice, ad esempio `MS3D:ver=…;cam=1;onenode=1;camparent=1;zoom=1;dof=0;…`.

Come arriva il codice al plugin:

- **Con il ponte attivo** (AVVIA_Motion_Studio.bat), il plugin legge il codice dalla risposta di EffectCraft e lo salva da solo.
- **Senza ponte** il plugin scarica il `.jsx`. Lo esegui in EffectCraft e l'avviso mostra il codice. Lo incolli in **Codice dalla sonda → Leggi codice**.

Le capacità restano salvate (`localStorage`) e compaiono come chip ✓ / ✕. Le note sotto la preview avvisano quando un movimento usa qualcosa che EffectCraft non supporta. Esempio: *zoom non modificabile → verrà creato un dolly equivalente*.

Cosa viene testato:

| Codice | Verifica |
|---|---|
| `null`, `n3d` | null 3D, la Z viene davvero memorizzata |
| `rotx` `roty` `rotz` `orient` | rotazioni X/Y/Z e Orientamento |
| `parent`, `keys` | parenting tra null, keyframe 3D |
| `cam`, `onenode`, `poi`, `camrot`, `camparent` | camera, camera a un nodo (autoOrient off), punto di interesse, rotazione camera, camera figlia di un null |
| `zoomdef`, `zoom` | zoom predefinito e zoom modificabile |
| `dof` `focus` `aperture` | profondità di campo, distanza di fuoco, apertura |
| `mblayer` `mbcomp` `shutter` | motion blur su layer e comp, angolo otturatore |
| `expr`, `wiggle` | espressioni, `wiggle()` valutato davvero |
| `text3d`, `shape3d` | testo e forme 3D |

## 2. Il rig

```
MS_Cam_Posizione (null 3D)   ← dolly, truck, pedestal: spostamento px / py / pz
 └─ MS_Cam_Rotazione (null 3D) ← orbit, crane, roll: ruota attorno al SOGGETTO
     └─ MS_Camera (un nodo)    ← a distanza D davanti al soggetto; tilt/pan propri, zoom, fuoco
```

- **D = zoom = focale / 36 mm × larghezza comp**. Con larghezza 1080: 24 mm = 720, 35 mm = 1050, 50 mm = 1500.
- Lo zoom della camera coincide con la distanza dal soggetto, quindi il piano Z = 0 resta in scala 1:1.
- I keyframe vengono calcolati a ogni fotogramma e poi **ridotti**: restano solo quelli necessari perché l'interpolazione lineare resti entro 0,25 px e 0,02° dal valore esatto a ogni fotogramma (in media −75% di keyframe). La curva scelta è già nei valori, quindi non c'è easing doppio.
- Si muove solo ciò che cambia. Un dolly crea chiavi solo sulla posizione del null.
- **Fallback automatico**: se EffectCraft rifiuta la camera a un nodo o la camera figlia di un null, i null vengono rimossi e la camera torna a due nodi. In quel caso posizione e punto di interesse vengono cotti in coordinate mondo.
- **Senza zoom modificabile**: Crash Zoom e Dolly Zoom diventano un dolly equivalente, cioè con la stessa scala sul soggetto.
- **Profondità di campo**: viene cotta la distanza di fuoco (`D − pz + spostamento fuoco`), con apertura ≈ 8% di D.
- **Motion blur**: si attiva su comp e layer, con otturatore 180°, oppure 270° per i whip.

## 3. Scene

- **Demo 9:16** (opzionale): crea una comp nuova 1080×1920 con i layer già disposti per profondità:
  - sfondo e bagliore a Z +1200;
  - piani a +600;
  - card a +220;
  - titolo e sottotitolo a 0;
  - bokeh in primo piano a −350.

  Ogni elemento è **compensato** ((D+z)/D in scala e posizione), quindi a camera ferma l'inquadratura è identica e in movimento ogni piano ha la sua parallasse. Fly-Through crea 4 schermate distanziate di 900 px. Fly-Through sulle parole crea un piano per ogni parola del testo.
- **Comp attiva** (predefinita): applica il rig alla comp aperta in EffectCraft, sui layer selezionati o su tutti se non ne selezioni, a partire dall'indicatore del tempo. Se non c'è una comp aperta, ripiega sulla demo. Riapplicando, il rig precedente (MS_Camera, MS_Cam_Posizione, MS_Cam_Rotazione) viene sostituito senza compensare due volte i layer.
  - Con **Profondità automatica** i layer vengono distribuiti in Z, dal più alto nella pila (vicino, −350) al più basso (+1200). Per i fly-through il passo è 900 px.
  - I layer vengono compensati, quindi il frame iniziale non cambia.
  - Con "No, lascia Z" i layer già 3D restano dove sono.
  - Camere e luci vengono ignorate.

## 4. Controlli

- **Durata**, **Intensità** (0–200%).
- **Curva di velocità**: Snap, Picco, Morbida, Lineare, Back, Elastica.
- **Direzione**: dipende dal movimento.
- **Focale**: 24 / 35 / 50 mm.
- **Motion blur**, **Profondità di campo**.
- **Scena**, **Testo della demo**.
- **Zone sicure**: TikTok / Reels / Shorts. Sono ingombri indicativi dell'interfaccia delle app, utili per tenere il soggetto fuori da pulsanti e didascalie.
- **Stato del rig in tempo reale** sotto la preview: posizione, rotazioni, zoom, fuoco.

## 4b. Sequenze e "Continua"

**Sequenza.** Nella sezione Camera 3D, la card *Sequenza* raccoglie più movimenti per la stessa camera.
- **+ Aggiungi alla sequenza** prende il movimento scelto con durata, intensità, curva e direzione correnti.
- Ogni passo dopo il primo parte **Dopo** (alla fine del precedente) o **Insieme** (con il precedente, e i movimenti si sommano: es. Floating sopra un Dolly).
- Ogni movimento riparte da dove si trova la camera: il motore somma la *differenza* di ogni passo dal suo stato iniziale (`MSCAM_LIB().seq`), quindi non ci sono scatti tra un passo e l'altro (salto massimo misurato 0,002 px su tutte le coppie).
- Clic su un passo per modificarlo (*Aggiorna passo*), ↑ ↓ per riordinare, ✕ per togliere. La sequenza resta salvata nel browser.
- L'anteprima riproduce tutta la sequenza; *Solo movimento* mostra il movimento scelto nel catalogo.
- Focale, ottica, scena e profondità valgono per tutta la sequenza. I fly-through dispongono i livelli in profondità, quindi possono essere solo il **primo** passo.

**Continua dall'indicatore** (solo *Comp attiva*): se nella comp c'è già il rig Motion Studio (`MS_Camera`, `MS_Cam_Posizione`, `MS_Cam_Rotazione`), il nuovo movimento o la sequenza:
- legge lo stato della camera nel punto dell'indicatore e riparte da lì;
- toglie i keyframe del rig da quel punto in avanti e li sostituisce; quelli prima restano;
- non ricrea la camera e non sposta i livelli.
Se non trova il rig (o è a due nodi, o EffectCraft non permette di togliere keyframe), crea una camera nuova e lo scrive nel resoconto.

## 5. Catalogo (22 movimenti)

⚠︎ = usa zoom o profondità di campo. Se la sonda dice che EffectCraft non li supporta, si attiva il fallback descritto sopra.

**Dolly & Push**

| Movimento | Durata | Curva | Direzioni | Cosa fa | Quando usarlo |
|---|---|---|---|---|---|
| Dolly In lento | 4 s | Morbida | Avanti / Indietro | Avvicinamento quasi impercettibile (≈7% della distanza): dà tensione senza farsi notare. | Talking head, citazioni, momenti di attesa |
| Dolly In Reveal | 1.5 s | Snap | Avanti / Indietro | Spinta decisa verso il soggetto con partenza a scatto: il titolo 'arriva' in faccia. | Hook nei primi 2 secondi, rivelazione del titolo |
| Dolly Out | 3 s | Morbida | Indietro / Avanti | La camera arretra e allarga il contesto: chiude un concetto o mostra l'insieme. | Finale, 'big picture', chiusura con CTA |
| Push-in + Roll | 2 s | Morbida | Orario / Antiorario | Avvicinamento con leggera rotazione sull'asse ottico: dinamico ma leggibile. | Cambio di tono, enfasi su una frase chiave |
| Hook Punch | 500 ms | Back | Orario / Antiorario | Colpo rapido in avanti con overshoot e 2° di roll: lo 'schiaffo' visivo d'apertura. | Primo fotogramma del video, sync su kick/drop |

**Laterali & Verticali**

| Movimento | Durata | Curva | Direzioni | Cosa fa | Quando usarlo |
|---|---|---|---|---|---|
| Truck laterale | 3 s | Morbida | Destra / Sinistra | La camera scorre di lato: i piani vicini corrono più dei lontani (parallasse vera). | Seguire un elenco, passare da un elemento all'altro |
| Pedestal | 3 s | Morbida | Su / Giù | Movimento verticale puro, nativo del 9:16: scopre il contenuto sopra o sotto. | Scorrere una lista verticale, rivelare un prezzo o un titolo |
| Parallax Drift | 5 s | Lineare | Destra / Sinistra | Deriva lenta laterale + leggero avanzamento: profondità continua sotto il voice-over. | B-roll, sfondi di sottotitoli, foto 2.5D |

**Orbit & Crane**

| Movimento | Durata | Curva | Direzioni | Cosa fa | Quando usarlo |
|---|---|---|---|---|---|
| Orbit 30° | 2.5 s | Morbida | Destra / Sinistra | Gira attorno al soggetto restando puntata su di lui (15–45° nel 9:16). | Prodotto, logo, titolo 3D 'eroe' |
| Orbit lento 15° | 6 s | Lineare | Destra / Sinistra | Orbita lenta e costante: il soggetto sembra un oggetto fisico nello spazio. | Packshot, sfondo di una spiegazione lunga |
| Crane | 3 s | Morbida | Su / Giù | La camera sale (o scende) su un arco restando puntata sul soggetto. | Apertura epica, passaggio da dettaglio a panoramica |

**Pan & Tilt**

| Movimento | Durata | Curva | Direzioni | Cosa fa | Quando usarlo |
|---|---|---|---|---|---|
| Tilt | 2.5 s | Morbida | Su / Giù | La camera resta ferma e ruota in verticale: lo sguardo sale o scende. | Rivelare dall'alto in basso, 'guardare' un edificio o un grafico |
| Pan | 2.5 s | Morbida | Destra / Sinistra | Rotazione orizzontale della camera sul posto: diverso dal truck, la prospettiva ruota. | Seguire un movimento, passare tra due elementi affiancati |

**Whip & Impatto**

| Movimento | Durata | Curva | Direzioni | Cosa fa | Quando usarlo |
|---|---|---|---|---|---|
| Whip Tilt | 330 ms | Picco | Su / Giù | Frustata verticale fuori campo in un terzo di secondo: con motion blur è una transizione. | Transizione tra due scene in 9:16, cambio argomento |
| Whip Pan | 330 ms | Picco | Destra / Sinistra | Frustata orizzontale fuori campo: la transizione 'swish' classica. | Transizione, prima/dopo, lista di esempi |
| Crash Zoom ⚠︎ | 400 ms | Snap | Dentro / Fuori | Zoom ottico secco (×1.2 al 100%, il titolo resta intero nel 9:16; oltre il 100% taglia i bordi): niente parallasse. Senza zoom → dolly. | Reazione, punchline, meme |
| Camera Roll | 800 ms | Snap | Orario / Antiorario | Rotazione sull'asse ottico che si posa inclinata: energia, squilibrio voluto. | Drop musicale, errore/ironia, gaming |

**Fly-Through**

| Movimento | Durata | Curva | Direzioni | Cosa fa | Quando usarlo |
|---|---|---|---|---|---|
| Fly-Through | 3 s | Morbida | Avanti / Indietro | Volo attraverso piani distanziati in Z: ogni piano passa accanto alla camera. | Sequenza di schermate, step 1-2-3, intro |
| Fly-Through sulle parole | 3.5 s | Lineare | Avanti / Indietro | Una parola per piano: la camera le attraversa una dopo l'altra, al ritmo del parlato. | Frase chiave, slogan, lyric video |

**Atmosfera & Ottica**

| Movimento | Durata | Curva | Direzioni | Cosa fa | Quando usarlo |
|---|---|---|---|---|---|
| Floating | 6 s | Lineare | Lieve / Marcato | Deriva organica tipo camera a mano su gimbal, in loop perfetto (rumore cotto, niente wiggle). | Sotto il parlato, sfondi, 'vita' su scene statiche |
| Rack Focus ⚠︎ | 2 s | Morbida | Verso il soggetto / Verso il primo piano | Il fuoco passa dal primo piano al soggetto (o viceversa) con un minimo push. | Spostare l'attenzione, rivelare il titolo dietro un oggetto |
| Dolly Zoom (Vertigo) ⚠︎ | 3 s | Morbida | Allontana / Avvicina | La camera arretra mentre lo zoom compensa: il soggetto resta uguale, lo sfondo si deforma. | Realizzazione, shock, momento drammatico |

## 6. Verifiche fatte

- **Motore**: parse ES3 (ExtendScript) OK. JSX completo (bundle + testo + camera) OK.
- **EffectCraft simulato**: 22 movimenti × 3 combinazioni di opzioni × 4 profili di EffectCraft:
  - tutto supportato;
  - senza zoom;
  - senza camera a un nodo;
  - senza parent camera e senza DOF.

  In più: modalità layer selezionati e sonda. In totale **268 esecuzioni, 0 problemi**. Il test controllava:
  - valori finali del rig uguali allo stato del motore;
  - numero di keyframe;
  - camera a distanza D;
  - layer 3D con scala a 3 componenti;
  - fallback con punto di interesse attivo;
  - zoom e fuoco cotti;
  - Z ordinate e compensate;
  - comp della sonda rimossa.
- **Browser**: nessun errore JS. I `.jsx` scaricati (Applica e Sonda) vengono analizzati senza errori. Il codice incollato viene letto e le note si aggiornano. Preview a 45–60 fps.
- **Non verificato dentro EffectCraft reale**, che qui non è disponibile. È proprio il motivo della sonda: eseguila una volta e il plugin si adatta.

## 7. Prossime fasi proposte

- Coreografia su timeline (più movimenti in sequenza con blending), sync sui beat della sezione Beat, regola di moderazione (non più di un movimento forte ogni N secondi).
- Migrare la sezione Parallasse sul nuovo rig.
- Esportare il catalogo come JSON + Markdown (anche come "skill").

## Aggiornamento dopo il collaudo in EffectCraft 0.26

- **Formato:** le comp nuove create da Motion Studio usano il formato scelto in alto ("Nuove comp", 9:16 di default). Con una comp attiva si usa quella.
- **Ampiezze per il 9:16** (al 100%): Truck 100 px (era 300), Pan 5° (era 12°), Crash Zoom ×1.2 (era ×2.2), Orbit al massimo 45° anche al 200%. Il titolo resta intero in tutti i movimenti, tranne Whip e Fly-Through, che lo portano fuori quadro per natura.
- **Sfondo** della scena demo: 6 × 5 volte lo schermo, nessuna zona scoperta in tutti i movimenti fino al 200% (controllo a pixel).
- **Keyframe ridotti** (vedi sopra) anche nel motore testo, con interpolazione lineare esplicita; il collaudo ora controlla i valori a ogni fotogramma.
- **Fly-Through:** i livelli vicini alla camera sfumano come nella preview.
