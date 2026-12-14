// Motion Studio HTML — generato il 14/12/2026, 22:13:56
// In EffectCraft: File > Scripts > Run Script File... e scegli questo file.
(function(){

    // ------------------------------------------------------------------------
    // PALETTE STILE APPLE (macOS Dark Mode)
    // ------------------------------------------------------------------------
    // Palette UI (glassmorphism simulato in ScriptUI: niente backdrop-filter,
    // quindi sfondo PNG con blob sfocati + card "vetro" a tinta piena chiara
    // con bordo chiaro e testo bianco; vedi MS_PALETTES e pagina Palette).
    var COLORS = {
        bg:          [0.106, 0.059, 0.220, 1], // #1B0F38 base gradiente glass
        card:        [0.216, 0.165, 0.369, 1], // vetro simulato: bianco 15% su base
        cardHover:   [0.275, 0.227, 0.451, 1],
        cardPress:   [0.173, 0.129, 0.286, 1],
        border:      [0.541, 0.498, 0.753, 1], // bordo chiaro tipo rgba(255,255,255,.2) su viola
        accent:      [0.545, 0.000, 1.000, 1], // #8B00FF
        accentHover: [0.627, 0.200, 1.000, 1],
        accentPress: [0.427, 0.000, 0.800, 1],
        success:     [0.188, 0.820, 0.345, 1],
        textPrimary: [1.000, 1.000, 1.000, 1],
        textMuted:   [0.812, 0.784, 0.918, 1],
        pillBadge:   [0.290, 0.239, 0.478, 1],
        onAccent:    [1.000, 1.000, 1.000, 1]
    };
    // 10 palette selezionabili (pagina Palette, persistite in
    // app.settings MotionStudio/palette). Ogni palette ha il suo sfondo
    // assets/backgrounds/bg-<id>.png (gradiente + blob sfocati generati
    // con PIL) e tinte card/bordo/accento coerenti. Giallo/Marrone usano
    // varianti scure del gradiente e testo scuro sull'accento per contrasto.
    var MS_PALETTES = [
        { id: "glass", label: "Glass", bg: [0.106,0.059,0.220,1], card: [0.216,0.165,0.369,1], cardHover: [0.275,0.227,0.451,1], cardPress: [0.173,0.129,0.286,1], border: [0.541,0.498,0.753,1], accent: [0.545,0.000,1.000,1], accentHover: [0.627,0.200,1.000,1], accentPress: [0.427,0.000,0.800,1], textMuted: [0.812,0.784,0.918,1], pillBadge: [0.290,0.239,0.478,1], onAccent: [1,1,1,1] },
        { id: "blu", label: "Blu", bg: [0.024,0.102,0.200,1], card: [0.071,0.196,0.353,1], cardHover: [0.106,0.259,0.447,1], cardPress: [0.051,0.153,0.278,1], border: [0.357,0.518,0.722,1], accent: [0.000,0.502,1.000,1], accentHover: [0.200,0.600,1.000,1], accentPress: [0.000,0.400,0.800,1], textMuted: [0.725,0.824,0.933,1], pillBadge: [0.118,0.290,0.478,1], onAccent: [1,1,1,1] },
        { id: "rosso", label: "Rosso", bg: [0.165,0.031,0.063,1], card: [0.290,0.078,0.125,1], cardHover: [0.369,0.110,0.165,1], cardPress: [0.227,0.059,0.094,1], border: [0.659,0.357,0.420,1], accent: [0.898,0.220,0.231,1], accentHover: [0.949,0.333,0.353,1], accentPress: [0.757,0.153,0.176,1], textMuted: [0.937,0.765,0.788,1], pillBadge: [0.420,0.141,0.196,1], onAccent: [1,1,1,1] },
        { id: "verde", label: "Verde", bg: [0.024,0.137,0.102,1], card: [0.059,0.239,0.173,1], cardHover: [0.086,0.314,0.227,1], cardPress: [0.039,0.188,0.133,1], border: [0.373,0.659,0.541,1], accent: [0.055,0.624,0.353,1], accentHover: [0.090,0.725,0.431,1], accentPress: [0.043,0.498,0.278,1], textMuted: [0.741,0.902,0.824,1], pillBadge: [0.106,0.361,0.251,1], onAccent: [1,1,1,1] },
        { id: "arancione", label: "Arancione", bg: [0.180,0.082,0.012,1], card: [0.302,0.153,0.031,1], cardHover: [0.388,0.204,0.047,1], cardPress: [0.243,0.122,0.024,1], border: [0.710,0.498,0.302,1], accent: [0.969,0.404,0.027,1], accentHover: [1.000,0.541,0.239,1], accentPress: [0.827,0.329,0.000,1], textMuted: [0.949,0.827,0.702,1], pillBadge: [0.455,0.251,0.059,1], onAccent: [1,1,1,1] },
        { id: "giallo", label: "Giallo", bg: [0.180,0.141,0.020,1], card: [0.290,0.227,0.047,1], cardHover: [0.369,0.290,0.063,1], cardPress: [0.231,0.180,0.031,1], border: [0.722,0.608,0.302,1], accent: [1.000,0.769,0.000,1], accentHover: [1.000,0.835,0.302,1], accentPress: [0.878,0.659,0.000,1], textMuted: [0.937,0.878,0.690,1], pillBadge: [0.420,0.333,0.078,1], onAccent: [0.141,0.102,0.000,1] },
        { id: "marrone", label: "Marrone", bg: [0.129,0.075,0.035,1], card: [0.227,0.141,0.082,1], cardHover: [0.298,0.188,0.114,1], cardPress: [0.180,0.110,0.063,1], border: [0.612,0.478,0.361,1], accent: [0.663,0.443,0.247,1], accentHover: [0.776,0.545,0.349,1], accentPress: [0.553,0.333,0.141,1], textMuted: [0.890,0.804,0.714,1], pillBadge: [0.361,0.231,0.133,1], onAccent: [1,1,1,1] },
        { id: "viola", label: "Viola", bg: [0.114,0.031,0.212,1], card: [0.200,0.071,0.341,1], cardHover: [0.259,0.102,0.431,1], cardPress: [0.157,0.055,0.275,1], border: [0.561,0.435,0.753,1], accent: [0.545,0.000,1.000,1], accentHover: [0.627,0.200,1.000,1], accentPress: [0.427,0.000,0.800,1], textMuted: [0.847,0.776,0.949,1], pillBadge: [0.290,0.141,0.471,1], onAccent: [1,1,1,1] },
        { id: "rosa", label: "Rosa", bg: [0.180,0.039,0.118,1], card: [0.302,0.082,0.200,1], cardHover: [0.388,0.118,0.259,1], cardPress: [0.243,0.063,0.161,1], border: [0.722,0.420,0.576,1], accent: [0.914,0.118,0.498,1], accentHover: [0.949,0.302,0.604,1], accentPress: [0.761,0.094,0.408,1], textMuted: [0.949,0.776,0.855,1], pillBadge: [0.447,0.149,0.302,1], onAccent: [1,1,1,1] },
        { id: "teal", label: "Teal", bg: [0.016,0.157,0.145,1], card: [0.043,0.247,0.231,1], cardHover: [0.067,0.322,0.298,1], cardPress: [0.031,0.196,0.180,1], border: [0.373,0.659,0.627,1], accent: [0.059,0.463,0.431,1], accentHover: [0.078,0.584,0.541,1], accentPress: [0.043,0.361,0.333,1], textMuted: [0.741,0.910,0.886,1], pillBadge: [0.090,0.369,0.341,1], onAccent: [1,1,1,1] }
    ];
    function msPaletteById(id) {
        for (var i = 0; i < MS_PALETTES.length; i++)
            if (MS_PALETTES[i].id === id) return MS_PALETTES[i];
        return MS_PALETTES[0];
    }
    // Copia le tinte della palette in COLORS (i controlli custom leggono
    // COLORS a ogni onDraw, quindi basta ridisegnarli per ricolorare).
    function msSetPaletteColors(id) {
        var pal = msPaletteById(id);
        var keys = ["bg","card","cardHover","cardPress","border","accent","accentHover",
                    "accentPress","textMuted","pillBadge","onAccent"];
        for (var i = 0; i < keys.length; i++) COLORS[keys[i]] = pal[keys[i]];
        COLORS.textPrimary = [1, 1, 1, 1];
        return pal;
    }
    // Registro controlli ricolorabili: setBgSafe/setFgSafe ricordano il
    // ruolo (nome in COLORS) di ogni controllo, cosi' il cambio palette
    // ricolora anche label/gruppi gia' creati senza ricostruire la UI.
    var msThemeTargets = [];
    function msThemeRole(rgba) {
        for (var k in COLORS) if (COLORS[k] === rgba) return k;
        return null;
    }


    // ------------------------------------------------------------------------
    // HELPER DI COMPATIBILITA EFFECTCRAFT / AFTER EFFECTS
    // ------------------------------------------------------------------------
    function safeAddEffect(layer, names) {
        var fxGroup = layer.property("ADBE Effect Parade");
        if (!fxGroup) return null;
        for (var i = 0; i < names.length; i++) {
            try {
                var fx = fxGroup.addProperty(names[i]);
                if (fx) return fx;
            } catch (e) {}
        }
        return null;
    }

    function safeSet(propParent, propNames, value) {
        if (!propParent) return null;
        if (typeof propNames === "string") propNames = [propNames];
        for (var i = 0; i < propNames.length; i++) {
            try {
                var p = propParent.property(propNames[i]);
                if (p) {
                    p.setValue(value);
                    return p;
                }
            } catch (e) {}
        }
        return null;
    }

    function safeProp(propParent, propNames) {
        if (!propParent) return null;
        if (typeof propNames === "string") propNames = [propNames];
        for (var i = 0; i < propNames.length; i++) {
            try {
                var p = propParent.property(propNames[i]);
                if (p) return p;
            } catch (e) {}
        }
        return null;
    }

    function safeEase(prop, keyIndex, inInfluence, outInfluence) {
        try {
            var easeIn = new KeyframeEase(0, inInfluence || 85);
            var easeOut = new KeyframeEase(0, outInfluence || 20);
            var val = prop.keyValue(keyIndex);
            if (val instanceof Array) {
                var arrIn = [], arrOut = [];
                for (var i = 0; i < val.length; i++) {
                    arrIn.push(easeIn);
                    arrOut.push(easeOut);
                }
                prop.setTemporalEaseAtKey(keyIndex, arrIn, arrOut);
            } else {
                prop.setTemporalEaseAtKey(keyIndex, [easeIn], [easeOut]);
            }
        } catch (e) {}
    }

    function setEasyKeys(prop, t1, v1, t2, v2) {
        if (!prop) return;
        try {
            prop.setValueAtTime(t1, v1);
            prop.setValueAtTime(t2, v2);
            safeEase(prop, 1, 20, 80);
            safeEase(prop, 2, 85, 20);
        } catch (e) {}
    }

    // ------------------------------------------------------------------------
    // PARAMETRI PANNELLO -> BUILDER (preview fedele)
    // Duration (default 0.80 s nel pannello) = moltiplicatore di timing:
    //   mult = duration / 0.80, quindi al default mult = 1.0 e i fotogrammi
    //   pre-renderizzati in previews/ sono IDENTICI a quelli di Applica.
    //   Duration cambia anche la velocita' del loop preview nel pannello.
    // Blur (default 12 px) = raggio glow/blur principale di ogni template.
    // Scale start (default 60%) = scala iniziale dell'elemento protagonista.
    // Testo personalizzato: solo dove l'originale ha testo (02 parola,
    //   03 testo scena B). 01 NON ha testo, come nel video originale.
    // ------------------------------------------------------------------------
    function normParams(p, defWord) {
        if (typeof p === "string") p = { customWord: p };
        p = p || {};
        var duration = (p.duration != null) ? p.duration : 0.80;
        var blur = (p.blur != null) ? p.blur : 12;
        var scaleStart = (p.scaleStart != null) ? p.scaleStart : 60;
        var mult = duration / 0.80;
        if (mult < 0.25) mult = 0.25;
        if (mult > 3) mult = 3;
        return {
            duration: duration, mult: mult, blur: blur, scaleStart: scaleStart,
            customWord: (p.customWord && p.customWord.length > 0) ? p.customWord : defWord,
            bgImage: p.bgImage || null,
            cursorImage: p.cursorImage || null
        };
    }
    function addCenterText(comp, text, size, color, y, bold) {
        return addTextAt(comp, text, size, color, 960, y, bold);
    }
    // Font: Archivo/Inter ExtraBold OFL in assets/fonts (da installare sul
    // sistema, vedi CREDITS.txt). Se mancano, fallback bold di sistema con
    // faux-bold (tratto stesso colore).
    function applyBoldFont(doc, color, size) {
        var fonts = ["Archivo-ExtraBold", "Inter-ExtraBold", "Archivo-Bold", "Inter-Bold",
                     "Arial-BoldMT", "Arial-Bold", "Helvetica-Bold", "SFProDisplay-Bold", "DejaVuSans-Bold"];
        var real = false;
        for (var i = 0; i < fonts.length; i++) {
            try {
                doc.font = fonts[i];
                if (doc.font === fonts[i]) { real = (i < 4); break; }
            } catch (e) {}
        }
        if (!real) {
            try {
                doc.applyStroke = true;
                doc.strokeColor = color;
                doc.strokeWidth = Math.max(3, size / 36);
            } catch (e2) {}
        }
        return real;
    }
    function addTextAt(comp, text, size, color, x, y, bold) {
        var layer = comp.layers.addText(text);
        try {
            var doc = layer.property("ADBE Text Properties").property("ADBE Text Document").value;
            doc.fontSize = size; doc.fillColor = color;
            doc.justification = ParagraphJustification.CENTER_JUSTIFY;
            if (bold) applyBoldFont(doc, color, size);
            layer.property("ADBE Text Properties").property("ADBE Text Document").setValue(doc);
        } catch (e2) {}
        safeSet(layer.property("ADBE Transform Group"), ["ADBE Position", "Position"], [x, y]);
        return layer;
    }
    // Deep Glow originale non esiste in EffectCraft: si usa il plug-in wasm
    // nostro "MS Deep Glow" (plugins/ms-deep-glow.wasm, da installare in
    // Effect > Install Effect Plug-in). Senza plug-in, fallback Glow nativo.
    function addDeepGlow(layer, radius, exposure, blurParam) {
        var dg = safeAddEffect(layer, ["MS Deep Glow"]);
        if (dg) {
            safeSet(dg, ["Radius", 1], radius);
            safeSet(dg, ["Exposure", 2], exposure);
            safeSet(dg, ["Threshold", 3], 0);
            return dg;
        }
        var glow = safeAddEffect(layer, ["Glow", "ADBE Glo2"]);
        if (glow) {
            safeSet(glow, ["Glow Threshold", 2], 20);
            safeSet(glow, ["Glow Radius", 3], Math.max(10, (blurParam || 12) * 6));
            safeSet(glow, ["Glow Intensity", 4], 1.6);
        }
        return glow;
    }
    function shapeLayer(comp, name, pos) {
        var layer = comp.layers.addShape();
        layer.name = name;
        var gc = layer.property("ADBE Root Vectors Group")
            .addProperty("ADBE Vector Group").property("ADBE Vectors Group");
        if (pos) safeSet(layer.property("ADBE Transform Group"), ["ADBE Position", "Position"], pos);
        return { layer: layer, gc: gc };
    }
    function addEllipse(gc, size, fill, strokeColor, strokeWidth) {
        var ell = gc.addProperty("ADBE Vector Shape - Ellipse");
        safeSet(ell, ["ADBE Vector Ellipse Size", "Size"], size);
        if (fill) {
            var f = gc.addProperty("ADBE Vector Graphic - Fill");
            safeSet(f, ["ADBE Vector Fill Color", "Color"], fill);
        }
        if (strokeColor) {
            var s = gc.addProperty("ADBE Vector Graphic - Stroke");
            safeSet(s, ["ADBE Vector Stroke Color", "Color"], strokeColor);
            safeSet(s, ["ADBE Vector Stroke Width", "Stroke Width"], strokeWidth || 6);
        }
        return ell;
    }
    function addRectShape(gc, size, roundness, fill, strokeColor, strokeWidth) {
        var rect = gc.addProperty("ADBE Vector Shape - Rect");
        safeSet(rect, ["ADBE Vector Rect Size", "Size"], size);
        safeSet(rect, ["ADBE Vector Rect Roundness", "Roundness"], roundness || 0);
        if (fill) {
            var f = gc.addProperty("ADBE Vector Graphic - Fill");
            safeSet(f, ["ADBE Vector Fill Color", "Color"], fill);
        }
        var stroke = null;
        if (strokeColor) {
            stroke = gc.addProperty("ADBE Vector Graphic - Stroke");
            safeSet(stroke, ["ADBE Vector Stroke Color", "Color"], strokeColor);
            safeSet(stroke, ["ADBE Vector Stroke Width", "Stroke Width"], strokeWidth || 6);
        }
        return { rect: rect, stroke: stroke };
    }
    function addPolygon(gc, points, fill, strokeColor, strokeWidth) {
        var path = gc.addProperty("ADBE Vector Shape - Group");
        try {
            var shape = new Shape();
            shape.vertices = points;
            var zeros = [];
            for (var i = 0; i < points.length; i++) zeros.push([0, 0]);
            shape.inTangents = zeros; shape.outTangents = zeros;
            shape.closed = true;
            safeSet(path, ["ADBE Vector Shape", "Path"], shape);
        } catch (e) {}
        if (fill) {
            var f = gc.addProperty("ADBE Vector Graphic - Fill");
            safeSet(f, ["ADBE Vector Fill Color", "Color"], fill);
        }
        if (strokeColor) {
            var s = gc.addProperty("ADBE Vector Graphic - Stroke");
            safeSet(s, ["ADBE Vector Stroke Color", "Color"], strokeColor);
            safeSet(s, ["ADBE Vector Stroke Width", "Stroke Width"], strokeWidth || 6);
        }
        return path;
    }
    // ------------------------------------------------------------------------
    // RISOLUZIONE CARTELLA BUNDLE (condivisa builder + pannello)
    // In un pannello ScriptUI di EffectCraft $.fileName e' RELATIVO
    // ("Motion_Studio_Bundle/Motion_Studio.jsx") e viene risolto rispetto
    // alla CWD del processo: File($.fileName).parent.fsName + "/assets/..."
    // punta quasi sempre nel vuoto (preview nera, asset/SFX non trovati).
    // Non esiste API per la cartella assoluta (Folder.* sono null, $.getenv
    // non esiste): si provano le basi candidate plausibili. Con "Allow
    // Scripts to Write Files" spenta File.exists e' sempre false, mentre
    // importFile legge lo stesso: la sonda importFile (item rimosso subito)
    // e' quindi il test affidabile. Il pulsante "Bundle..." del pannello
    // salva la cartella in app.settings come base assoluta prioritaria.
    // Questa logica e' l'UNICA: la usano defaultAssetPath()/MS.insertSfx
    // (builder) e bundleBase()/bundlePath()/image impilati (pannello).
    // ------------------------------------------------------------------------
    var msBundlePrefixes = [
        "",                                                     // CWD = ScriptUI Panels
        "Scripts/ScriptUI Panels/",                             // CWD = cartella config EffectCraft
        ".config/effectcraft/Scripts/ScriptUI Panels/",         // Linux, CWD = home
        "AppData/Roaming/EffectCraft/Scripts/ScriptUI Panels/", // Windows, CWD = profilo utente
        "Roaming/EffectCraft/Scripts/ScriptUI Panels/",         // Windows, CWD = AppData
        "EffectCraft/Scripts/ScriptUI Panels/",                 // Windows, CWD = Roaming
        "Library/Application Support/EffectCraft/Scripts/ScriptUI Panels/", // Mac, CWD = home
        "effectcraft/Scripts/ScriptUI Panels/"                  // Linux, CWD = ~/.config
    ];
    var msResolvedBase = null;
    var msBundleFoundFlag = false;
    function msEnv(name) {
        try { if (typeof $.getenv === "function") return $.getenv(name) || null; } catch (e) {}
        return null;
    }
    function msBundleFound() { return msBundleFoundFlag || !!msStoredBundle(); }
    function msBundleRel() {
        try { return File($.fileName).parent.fsName; }
        catch (e) { return "Motion_Studio_Bundle"; }
    }
    function msBundleIsAbs() {
        return /^(\/|[A-Za-z]:[\\\/])/.test(msBundleRel());
    }
    function msStoredBundle() {
        try {
            if ($.global.__msBundleFolder) return $.global.__msBundleFolder;
        } catch (eGlobal) {}
        try {
            if (app.settings.haveSetting("MotionStudio", "bundleFolder"))
                return app.settings.getSetting("MotionStudio", "bundleFolder") || null;
        } catch (eStored) {}
        return null;
    }
    // Basi candidate della cartella bundle (slot fissi: salvata, assoluta, prefissi).
    function msBundleBases() {
        var rel = msBundleRel();
        var names = [rel, "Motion_Studio_Bundle", "motion-studio-bundle",
                     "Motion_Studio", "motion_studio_bundle"];
        var prefixes = msBundlePrefixes.slice(0);
        // Percorsi assoluti da ambiente (Windows: APPDATA/USERPROFILE,
        // Mac/Linux: HOME). "Install ScriptUI Panel" copia SOLO il .jsx:
        // se la cartella completa e' nelle posizioni standard la troviamo.
        var appData = msEnv("APPDATA"), home = msEnv("HOME") || msEnv("USERPROFILE");
        if (appData) prefixes.unshift(appData + "/EffectCraft/Scripts/ScriptUI Panels/");
        if (home) {
            prefixes.unshift(home + "/.config/effectcraft/Scripts/ScriptUI Panels/");
            prefixes.unshift(home + "/Library/Application Support/EffectCraft/Scripts/ScriptUI Panels/");
            prefixes.unshift(home + "/AppData/Roaming/EffectCraft/Scripts/ScriptUI Panels/");
        }
        var bases = [msStoredBundle(), msBundleIsAbs() ? rel : null], seen = {};
        for (var i = 0; i < prefixes.length; i++)
            for (var j = 0; j < names.length; j++) {
                var cand = prefixes[i] + names[j];
                if (!seen[cand]) { seen[cand] = 1; bases.push(cand); }
            }
        return bases;
    }
    // Base singola per path che devono essere stringhe uniche (asset
    // default, SFX, scrittura previews-live, miniatura preset):
    // cartella salvata > cache > sonda sui candidati (exists, solo con
    // permesso file attivo; poi importFile di un frame noto, che funziona
    // anche con permesso spento; item rimosso subito).
    // Anche la base assoluta viene SONDATA, non accettata cieca: via
    // $.evalFile $.fileName e' quello dello script chiamante (assoluto ma
    // cartella sbagliata, verificato headless), mentre in AE / Run Script
    // File e' la cartella vera e la sonda la conferma. In coda, candidati
    // di ripiego col nome standard "Motion_Studio_Bundle" nelle posizioni
    // note (coprono appunto il caso evalFile/wrapper).
    function msBundleBase() {
        var stored = msStoredBundle();
        if (stored) { msBundleFoundFlag = true; return stored; }
        if (msResolvedBase) return msResolvedBase;
        var bases = msBundleBases();
        var i, probe;
        for (i = 0; i < bases.length; i++) {
            if (!bases[i]) continue;
            try {
                if (File(bases[i] + "/previews/04/frame_05.jpg").exists) {
                    msResolvedBase = bases[i]; msBundleFoundFlag = true;
                    return msResolvedBase;
                }
            } catch (eExists) {}
        }
        for (i = 0; i < bases.length; i++) {
            if (!bases[i]) continue;
            try {
                probe = app.project.importFile(
                    new ImportOptions(new File(bases[i] + "/previews/04/frame_05.jpg")));
                try { probe.remove(); } catch (eRemove) {}
                msResolvedBase = bases[i]; msBundleFoundFlag = true;
                return msResolvedBase;
            } catch (eImport) {}
        }
        // Nessun candidato risolve (CWD imprevista / previews assenti):
        // ripiego sulla cartella assoluta se c'e' (AE), altrimenti sul
        // candidato home Linux; la preview impilata puo' comunque
        // funzionare e "Bundle..." permette di fissare la cartella a mano.
        if (msBundleIsAbs()) return msBundleRel();
        return msBundlePrefixes[2] + msBundleRel();
    }
    function msBundlePath(relPath) { return msBundleBase() + "/" + relPath; }
    // Immagini personalizzabili: default in assets/ del bundle (risolto con
    // la logica candidati/sonda qui sopra, NON col path relativo grezzo),
    // sostituibili dal pannello (Scegli sfondo / Scegli cursore).
    function defaultAssetPath(name) {
        try { return msBundlePath("assets/" + name); }
        catch (e) { return null; }
    }
    function assetWarning(msg) { $.global.__msAssetWarning = msg; }
    // Importa un'immagine e la adatta a coprire 1920x1080 (cover, centrata).
    // Ritorna il layer, o null se il file manca / import fallisce.
    function addCoverImage(comp, path, layerName) {
        if (!path) return null;
        try {
            var item = app.project.importFile(new ImportOptions(new File(path)));
            if (!item) throw new Error("importFile vuoto");
            var layer = comp.layers.add(item);
            layer.name = layerName;
            var iw = item.width || 1920, ih = item.height || 1080;
            var sc = Math.max(1920 / iw, 1080 / ih) * 100;
            safeSet(layer.property("ADBE Transform Group"), ["ADBE Scale", "Scale"], [sc, sc]);
            safeSet(layer.property("ADBE Transform Group"), ["ADBE Position", "Position"], [960, 540]);
            return layer;
        } catch (e) {
            assetWarning("Import immagine fallito (" + path + "): " + e.toString() + " - usato lo sfondo disegnato.");
            return null;
        }
    }
    // Paesaggio: foto CC0 (default assets/landscape.jpg o scelta utente) se
    // disponibile, altrimenti disegnato (cielo, sole, colline) come fallback.
    function addLandscape(comp, prefix, bgPath) {
        var img = addCoverImage(comp, bgPath || defaultAssetPath("landscape.jpg"), prefix + "_Sfondo_Foto");
        if (img) return img;
        var sky = comp.layers.addSolid([0.45, 0.75, 0.95], prefix + "_Cielo", 1920, 1080, 1.0);
        var ramp = safeAddEffect(sky, ["Gradient Ramp", "ADBE Ramp"]);
        if (ramp) {
            safeSet(ramp, ["Start of Ramp", 1], [960, 0]);
            safeSet(ramp, ["Start Color", 2], [0.25, 0.60, 0.95, 1]);
            safeSet(ramp, ["End of Ramp", 3], [960, 1080]);
            safeSet(ramp, ["End Color", 4], [0.85, 0.95, 1.0, 1]);
            safeSet(ramp, ["Ramp Shape", 5], 1);
        }
        var sun = shapeLayer(comp, prefix + "_Sole", [1560, 210]);
        addEllipse(sun.gc, [170, 170], [1.0, 0.85, 0.35, 1], null, 0);
        var hill1 = shapeLayer(comp, prefix + "_Collina_Lontana", [420, 980]);
        addEllipse(hill1.gc, [1500, 560], [0.35, 0.75, 0.40, 1], null, 0);
        var hill2 = shapeLayer(comp, prefix + "_Collina_Vicina", [1450, 1030]);
        addEllipse(hill2.gc, [1600, 620], [0.18, 0.62, 0.28, 1], null, 0);
        var ground = shapeLayer(comp, prefix + "_Prato", [960, 1180]);
        addEllipse(ground.gc, [2200, 520], [0.25, 0.70, 0.32, 1], null, 0);
        return sky;
    }

    // 01 - Contorno Luminoso. Catena letterale dell'originale, tutta nativa
    // tranne Deep Glow (plug-in wasm nostro): pillola vuota 889.7x324.4
    // Roundness 190, tratto sottile, Gradient Ramp direzione 332 gradi,
    // Colorama (Modify Alpha OFF), CC Light Sweep Cut Out con centro che
    // corre sul perimetro veloce->lento, Sweep Intensity 0, Edge Intensity
    // alzata e Width 0->250 in ~5 s, MS Deep Glow Radius 1000 (Exposure
    // 1.8 nel nostro plug-in: a 1 il glow di un tratto da 5 px e' quasi
    // invisibile, misurato). Nessun testo, come nel video.
    // PARTENZA NON COLORATA (feedback William 2026-12-13): nell'originale
    // la pillola NON parte gia' tutta arcobaleno: parte nera/vuota, un
    // punto di luce corre sul perimetro e il contorno colorato si rivela
    // progressivamente dietro la testa, completo solo a ~5.2 s. Qui:
    // Trim Paths (Offset -180 = partenza a meta' lato sinistro, verso
    // orario: sinistra -> alto -> destra -> basso -> sinistra;
    // semantica Offset di EffectCraft verificata con render probe:
    // il segmento e' ancorato al punto di partenza e cresce in senso
    // orario, al contrario dell'intuizione AE Start/End) con End keyframato sulle frazioni di
    // perimetro degli stessi istanti della testa Light Sweep, piu' un
    // punto luce additivo sulla testa. Prima il Gradient+Colorama era
    // visibile intero da t=0: era il difetto segnalato.
    function buildTemplate01(params) {
        var P = normParams(params, "");
        app.beginUndoGroup("01 - Contorno Luminoso");
        try {
            var comp = app.project.items.addComp("01_Contorno_Luminoso", 1920, 1080, 1.0, 6.0, 30);
            comp.bgColor = [0, 0, 0];
            var bg = comp.layers.addSolid([0, 0, 0], "Sfondo_Nero", 1920, 1080, 1.0);
            bg.locked = true;
            var ctrl = comp.layers.addNull();
            ctrl.name = "Controller_Scala";
            // Anchor a [0,0]: il null nasce con anchor [50,50] e spostava
            // pillola e alone di -50,-50 px dal centro (misurato sul render:
            // centro pillola 908,490 invece di 960,540).
            safeSet(ctrl.property("ADBE Transform Group"), ["ADBE Anchor Point", "Anchor Point"], [0, 0]);
            safeSet(ctrl.property("ADBE Transform Group"), ["ADBE Position", "Position"], [960, 540]);
            var ctrlScale = ctrl.property("ADBE Transform Group").property("ADBE Scale");
            try {
                ctrlScale.setValueAtTime(0, [P.scaleStart, P.scaleStart]);
                ctrlScale.setValueAtTime(0.8 * P.mult, [100, 100]);
                safeEase(ctrlScale, 1, 20, 80); safeEase(ctrlScale, 2, 85, 20);
            } catch (e0) {}
            // Alone arancio a sinistra (nell'originale il glow e' piu' caldo li')
            var halo = shapeLayer(comp, "Alone_Arancio_Sinistra", [505, 540]);
            addEllipse(halo.gc, [340, 340], [1.0, 0.42, 0.05, 1], null, 0);
            try { halo.layer.blendingMode = BlendingMode.ADD; } catch (eH) {}
            // Opacita' 7 (era 20): a 20 l'ellisse lasciava un velo marrone
            // visibile dentro la pillola (RGB 24,14,1 a x=650); a 7 resta
            // solo il calore arancio fuori dal lato sinistro. Keyframata
            // 0 -> 7 in 2 s: a t=0 il frame deve essere nero/vuoto.
            var haloOp = safeProp(halo.layer.property("ADBE Transform Group"), ["ADBE Opacity", "Opacity"]);
            if (haloOp) {
                try {
                    haloOp.setValueAtTime(0, 0);
                    haloOp.setValueAtTime(2.0 * P.mult, 7);
                } catch (eHO) { safeSet(halo.layer.property("ADBE Transform Group"), ["ADBE Opacity", "Opacity"], 7); }
            }
            var haloBlur = safeAddEffect(halo.layer, ["Fast Box Blur", "ADBE Box Blur2"]);
            if (haloBlur) {
                safeSet(haloBlur, ["Blur Radius", 1], 130);
                safeSet(haloBlur, ["Iterations", 2], 3);
                safeSet(haloBlur, ["Repeat Edge Pixels", 4], true);
            }
            try { halo.layer.parent = ctrl; } catch (eH2) {}
            safeSet(halo.layer.property("ADBE Transform Group"), ["ADBE Scale", "Scale"], [100, 100]);
            safeSet(halo.layer.property("ADBE Transform Group"), ["ADBE Position", "Position"], [-475, 0]);
            // Pillola vuota, tratto sottile
            var pill = shapeLayer(comp, "Pillola_Contorno", [960, 540]);
            addRectShape(pill.gc, [889.7, 324.4], 190, null, [1, 1, 1, 1], 5);
            try { pill.layer.parent = ctrl; } catch (eP) {}
            safeSet(pill.layer.property("ADBE Transform Group"), ["ADBE Scale", "Scale"], [100, 100]);
            safeSet(pill.layer.property("ADBE Transform Group"), ["ADBE Position", "Position"], [0, 0]);
            // Rivelazione progressiva: Trim Paths End 0 -> 100 sulle
            // frazioni di perimetro raggiunte dalla testa di luce agli
            // stessi istanti (perimetro ~2150 px: tratti dritti 565,
            // semicerchi r=162 -> quarti d'arco 255 = 11.9%). Offset 90:
            // partenza a meta' lato sinistro, senso antiorario (probe
            // renderizzato: offset 0 parte dal basso, 90 da sinistra).
            // A t=0 End=0: niente contorno colorato, frame nero.
            var reveal = [
                [0.0, 0], [0.43, 11.9], [0.87, 38.1], [1.36, 50.0],
                [2.11, 61.9], [3.22, 88.1], [5.20, 100]
            ];
            try {
                var trim = pill.gc.addProperty("ADBE Vector Filter - Trim");
                if (trim) {
                    safeSet(trim, ["ADBE Vector Trim Start", "Start"], 0);
                    safeSet(trim, ["ADBE Vector Trim Offset", "Offset"], -180);
                    var trimEnd = safeProp(trim, ["ADBE Vector Trim End", "End"]);
                    if (trimEnd) {
                        for (var ti = 0; ti < reveal.length; ti++)
                            trimEnd.setValueAtTime(reveal[ti][0] * P.mult, reveal[ti][1]);
                    }
                }
            } catch (eTrim) {}
            // Punto di luce sulla testa della rivelazione: ellisse bianca
            // additiva sfocata che corre sul perimetro orario con gli
            // stessi istanti, si accende subito e si spegne a giro chiuso.
            var head = shapeLayer(comp, "Testa_Luce", [960, 540]);
            addEllipse(head.gc, [30, 30], [1, 1, 1, 1], null, 0);
            try { head.layer.blendingMode = BlendingMode.ADD; } catch (eHD) {}
            var headBlur = safeAddEffect(head.layer, ["Fast Box Blur", "ADBE Box Blur2"]);
            if (headBlur) {
                safeSet(headBlur, ["Blur Radius", 1], 16);
                safeSet(headBlur, ["Iterations", 2], 3);
                safeSet(headBlur, ["Repeat Edge Pixels", 4], true);
            }
            try { head.layer.parent = ctrl; } catch (eHD2) {}
            safeSet(head.layer.property("ADBE Transform Group"), ["ADBE Scale", "Scale"], [100, 100]);
            var headPath = [
                [0.0, [-445, 0]], [0.43, [-283, -162]], [0.87, [283, -162]],
                [1.36, [445, 0]], [2.11, [283, 162]], [3.22, [-283, 162]],
                [5.20, [-445, 0]]
            ];
            var headPos = safeProp(head.layer.property("ADBE Transform Group"), ["ADBE Position", "Position"]);
            if (headPos) {
                for (var hi = 0; hi < headPath.length; hi++) {
                    try { headPos.setValueAtTime(headPath[hi][0] * P.mult, headPath[hi][1]); } catch (eHP) {}
                }
            }
            var headOp = safeProp(head.layer.property("ADBE Transform Group"), ["ADBE Opacity", "Opacity"]);
            if (headOp) {
                try {
                    headOp.setValueAtTime(0, 0);
                    headOp.setValueAtTime(0.18 * P.mult, 90);
                    headOp.setValueAtTime(5.20 * P.mult, 90);
                    headOp.setValueAtTime(5.60 * P.mult, 0);
                } catch (eHO2) {}
            }
            // Gradient Ramp direzione 332 gradi (nero basso-sinistra -> bianco alto-destra)
            var ramp = safeAddEffect(pill.layer, ["Gradient Ramp", "ADBE Ramp"]);
            if (ramp) {
                safeSet(ramp, ["Start of Ramp", 1], [567, 749]);
                safeSet(ramp, ["Start Color", 2], [0, 0, 0, 1]);
                safeSet(ramp, ["End of Ramp", 3], [1353, 331]);
                safeSet(ramp, ["End Color", 4], [1, 1, 1, 1]);
                safeSet(ramp, ["Ramp Shape", 5], 1);
                safeSet(ramp, ["Blend With Original", 7], 0);
            }
            // Colorama: Modify Alpha OFF, Cycle 0.85 / Phase 340 da matrice
            // renderizzata (cycle 0.75-4.7): sopra ~1 l'arcobaleno si ripete
            // a strisce lungo il gradiente e i lati non coincidono piu' con
            // l'originale; a 0.85 sinistra rosso-arancio, sopra giallo-verde-
            // ciano, destra magenta-violetto-blu, basso ciano-verde-giallo.
            var col = safeAddEffect(pill.layer, ["Colorama", "ADBE Colorama"]);
            if (col) {
                safeSet(col, ["Cycle Repetitions", "Output Cycle/Cycle Repetitions"], 0.85);
                try { col.property("Modify").property("Modify Alpha").setValue(false); } catch (eC) {}
                try { col.property("Input Phase").property("Phase Shift").setValue(340); } catch (eC2) {}
            }
            // CC Light Sweep Cut Out: centro sul perimetro, veloce poi lento
            var sweep = safeAddEffect(pill.layer, ["CC Light Sweep", "Light Sweep"]);
            if (sweep) {
                safeSet(sweep, ["Direction", 2], 332);
                safeSet(sweep, ["Shape", 3], 3); // Cut Out
                safeSet(sweep, ["Sweep Intensity", 5], 0); // 0 come l'originale (era 55: sbiancava 1/3 del perimetro)
                safeSet(sweep, ["Edge Intensity", 6], 60); // alzata, ma a 100+ il segmento in corsa diventa bianco pieno
                safeSet(sweep, ["Edge Thickness", 7], 2);
                safeSet(sweep, ["Light Color", 8], [1, 1, 1, 1]);
                var center = safeProp(sweep, ["Center", 1]);
                var width = safeProp(sweep, ["Width", 4]);
                // Giro completo in ~5.2 s orario da meta' sinistra
                // (stesso verso/istanti di Trim Paths e Testa_Luce, cosi'
                // la luce corre sulla testa della rivelazione), veloce
                // poi lento, in linea con Width 0->250 in ~5 s.
                var path = [
                    [0.0, [515, 540]], [0.43, [677, 378]], [0.87, [1243, 378]],
                    [1.36, [1405, 540]], [2.11, [1243, 702]], [3.22, [677, 702]],
                    [5.20, [515, 540]]
                ];
                if (center) {
                    for (var i = 0; i < path.length; i++) {
                        try { center.setValueAtTime(path[i][0] * P.mult, path[i][1]); } catch (eS) {}
                    }
                }
                if (width) {
                    try {
                        width.setValueAtTime(0, 0);
                        width.setValueAtTime(0.8 * P.mult, 40);
                        width.setValueAtTime(4.2 * P.mult, 210);
                        width.setValueAtTime(5.0 * P.mult, 250);
                        width.setValueAtTime(5.6 * P.mult, 250);
                    } catch (eS2) {}
                }
            }
            // Deep Glow (wasm nostro) Radius 1000 scalato dallo slider Blur,
            // Exposure 1.8: a 1 l'estensione glow >10 era 23/57/40 px
            // (sinistra/sopra/basso), a 1.8 e' 38/105/56, a 2.6 il tratto
            // si ingrossa troppo. Threshold 0 (helper).
            addDeepGlow(pill.layer, Math.min(1000, 1000 * P.blur / 12), 1.8, P.blur);
            comp.openInViewer();
            return "01_Contorno_Luminoso";
        } finally { app.endUndoGroup(); }
    }

    // 02 - Testo Scramble & Rimbalzo. Originale: parola bold bianca su nero,
    // simboli scramble ogni 2 fotogrammi, lettere che si risolvono e
    // rimbalzano in sequenza (Soft Bounce AppleFX, qui espressione damped
    // originale per lettera). Variante $ verde #43E820: il simbolo $ (e un
    // eventuale $ nella parola) e' verde.
    function buildTemplate02(params) {
        var P = normParams(params, "Motion");
        var word = P.customWord;
        app.beginUndoGroup("02 - Testo Scramble & Rimbalzo");
        try {
            var comp = app.project.items.addComp("02_Testo_Scramble_Rimbalzo", 1920, 1080, 1.0, 4.0, 30);
            comp.bgColor = [0, 0, 0];
            var bg = comp.layers.addSolid([0, 0, 0], "Sfondo_Nero", 1920, 1080, 1.0);
            bg.locked = true;
            var ctrl = comp.layers.addNull();
            ctrl.name = "Controller_Scala";
            safeSet(ctrl.property("ADBE Transform Group"), ["ADBE Position", "Position"], [960, 540]);
            var ctrlScale = ctrl.property("ADBE Transform Group").property("ADBE Scale");
            try {
                ctrlScale.setValueAtTime(0, [P.scaleStart, P.scaleStart]);
                ctrlScale.setValueAtTime(0.7 * P.mult, [100, 100]);
                safeEase(ctrlScale, 1, 20, 80); safeEase(ctrlScale, 2, 85, 20);
            } catch (e0) {}
            var size = 290;
            // Avanzamenti approssimati Archivo ExtraBold (em) per centrare
            function advance(ch) {
                var m = { "M":0.88,"W":1.0,"I":0.30,"i":0.28,"l":0.28,"t":0.38,"f":0.34,"r":0.40,
                          "o":0.62,"n":0.64,"m":0.98,"e":0.58,"a":0.60,"s":0.54,"c":0.55,"u":0.64,
                          "v":0.58,"x":0.56,"y":0.58,"g":0.62,"p":0.64,"b":0.64,"d":0.64,"h":0.64,
                          "k":0.58,"j":0.30,"q":0.64,"w":0.82,"z":0.54," ":0.30,"$":0.62,"!":0.34,
                          "%":0.95,"#":0.72,"*":0.50,"^":0.55,"(":0.40,")":0.40 };
                if (m[ch] != null) return m[ch];
                if (ch >= "A" && ch <= "Z") return 0.72;
                if (ch >= "0" && ch <= "9") return 0.62;
                return 0.58;
            }
            var total = 0, i;
            for (i = 0; i < word.length; i++) total += advance(word.charAt(i)) * size;
            var cursorX = -total / 2;
            var symbols = ["*", "%", "$", "^", "!", "#", "7", "("];
            var green = [0.263, 0.910, 0.125]; // #43E820
            for (i = 0; i < word.length; i++) {
                var ch = word.charAt(i);
                var adv = advance(ch) * size;
                var cx = cursorX + adv / 2;
                cursorX += adv;
                if (ch === " ") continue;
                var finalColor = (ch === "$") ? green : [1, 1, 1];
                var layer = addTextAt(comp, ch, size, finalColor, 960 + cx, 640, true);
                layer.name = "Lettera_" + i + "_" + ch;
                try { layer.parent = ctrl; } catch (ePar) {}
                safeSet(layer.property("ADBE Transform Group"), ["ADBE Scale", "Scale"], [100, 100]);
                safeSet(layer.property("ADBE Transform Group"), ["ADBE Position", "Position"], [cx, 100]);
                // Scramble ogni 2 fotogrammi finche' la lettera si risolve
                var src = layer.property("ADBE Text Properties").property("ADBE Text Document");
                var resolveT = (0.30 + i * 0.10) * P.mult;
                var step = (2 / 30) * P.mult;
                var frame = 0;
                for (var t = 0; t < resolveT; t += step, frame++) {
                    var sym = symbols[(frame * 3 + i * 5) % symbols.length];
                    try {
                        var td = src.value;
                        td.fontSize = size;
                        applyBoldFont(td, [1, 1, 1], size);
                        td.text = sym;
                        td.fillColor = (sym === "$") ? green : [1, 1, 1];
                        src.setValueAtTime(t, td);
                    } catch (eScr) {}
                }
                try {
                    var tdF = src.value;
                    tdF.fontSize = size;
                    applyBoldFont(tdF, finalColor, size);
                    tdF.text = ch;
                    tdF.fillColor = finalColor;
                    src.setValueAtTime(resolveT, tdF);
                } catch (eFin) {}
                // Soft Bounce sequenziale: espressione damped originale.
                // La lettera sale da sotto con overshoot e si assesta.
                var delay = (i * 0.07) * P.mult;
                var pos = layer.property("ADBE Transform Group").property("ADBE Position");
                try {
                    pos.expression =
                        "var d = " + delay.toFixed(3) + ";\n" +
                        "var t = Math.max(0, time - d);\n" +
                        "var amp = 120.0, freq = 2.1, decay = 3.4;\n" +
                        "var y = (t <= 0) ? amp : amp * Math.cos(freq * t * 2 * Math.PI) / Math.exp(decay * t);\n" +
                        "if (t > 1.6) y = 0;\n" +
                        "[value[0], value[1] + y];";
                } catch (eExpr) {}
                var op = layer.property("ADBE Transform Group").property("ADBE Opacity");
                try {
                    op.setValueAtTime(delay, 0);
                    op.setValueAtTime(delay + 0.12 * P.mult, 100);
                } catch (eOp) {}
                var blurFx = safeAddEffect(layer, ["Gaussian Blur", "ADBE Gaussian Blur 2"]);
                if (blurFx) {
                    var bp = safeProp(blurFx, ["Blurriness", 1]);
                    if (bp) {
                        try {
                            bp.setValueAtTime(0, P.blur);
                            bp.setValueAtTime(0.6 * P.mult, 0);
                        } catch (eBl) {}
                    }
                }
            }
            comp.openInViewer();
            return "02_Testo_Scramble_Rimbalzo";
        } finally { app.endUndoGroup(); }
    }

    // 03 - Transizione Griglia Circolare. Originale: CHIUSURA a cerchio di
    // quadratini verso bianco (Grid Width 48 Border 42 Invert, Feather
    // maschera 155->247, Turbulent + Colorama + glow debole, frangia
    // cromatica pastello sul bordo), poi testo verde scena B.
    function buildTemplate03(params) {
        var P = normParams(params, "Hello Everyone!");
        app.beginUndoGroup("03 - Transizione Griglia Circolare");
        try {
            var mainComp = app.project.items.addComp("03_Transizione_Griglia_Circolare", 1920, 1080, 1.0, 4.0, 30);
            var white = mainComp.layers.addSolid([1, 1, 1], "Scena_B_Bianco", 1920, 1080, 1.0);
            var sceneBText = addCenterText(mainComp, P.customWord, 125, [0.10, 0.72, 0.28], 600, true);
            sceneBText.name = "Testo_Scena_B";
            var tbScale = sceneBText.property("ADBE Transform Group").property("ADBE Scale");
            try {
                tbScale.setValueAtTime(2.15 * P.mult, [92, 92]);
                tbScale.setValueAtTime(2.55 * P.mult, [100, 100]);
                safeEase(tbScale, 1, 20, 80); safeEase(tbScale, 2, 85, 20);
            } catch (eTB) {}
            // Scena A: paesaggio + Focus
            var sceneAComp = app.project.items.addComp("03_Scena_A", 1920, 1080, 1.0, 4.0, 30);
            addLandscape(sceneAComp, "ScenaA", P.bgImage);
            addCenterText(sceneAComp, "Focus", 150, [1, 1, 1], 580, true);
            var sceneA = mainComp.layers.add(sceneAComp);
            sceneA.name = "Scena_A";
            var saOp = sceneA.property("ADBE Transform Group").property("ADBE Opacity");
            try {
                saOp.setValueAtTime(2.15 * P.mult, 100);
                saOp.setValueAtTime(2.45 * P.mult, 0);
            } catch (eSA) {}
            function circleShape(r) {
                var shape = new Shape();
                var cx = 960, cy = 540, k = r * 0.5522847498;
                shape.vertices = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
                shape.inTangents = [[-k, 0], [0, -k], [k, 0], [0, k]];
                shape.outTangents = [[k, 0], [0, k], [-k, 0], [0, -k]];
                shape.closed = true;
                return shape;
            }
            var startR = 1150 * (P.scaleStart / 60);
            if (startR > 1600) startR = 1600;
            // Frangia pastello sul bordo del cerchio che chiude
            var ringColors = [[1.0, 0.55, 0.80, 1], [0.40, 0.90, 0.95, 1], [1.0, 0.90, 0.40, 1]];
            for (var ri = 0; ri < 3; ri++) {
                var ring = shapeLayer(mainComp, "Frangia_Pastello_" + ri, [960, 540]);
                addEllipse(ring.gc, [880, 880], null, ringColors[ri], 30);
                var rs = ring.layer.property("ADBE Transform Group").property("ADBE Scale");
                var startScale = (startR / 440) * 100;
                try {
                    rs.setValueAtTime(0.3 * P.mult, [startScale, startScale]);
                    rs.setValueAtTime(1.3 * P.mult, [98, 98]);
                    rs.setValueAtTime(2.1 * P.mult, [5, 5]);
                } catch (e3) {}
                var ro = ring.layer.property("ADBE Transform Group").property("ADBE Opacity");
                try {
                    ro.setValueAtTime(0.3 * P.mult, 40);
                    ro.setValueAtTime(2.0 * P.mult, 40);
                    ro.setValueAtTime(2.4 * P.mult, 0);
                } catch (e4) {}
                var rb = safeAddEffect(ring.layer, ["Fast Box Blur", "ADBE Box Blur2"]);
                if (rb) safeSet(rb, ["Blur Radius", 1], 22 + P.blur * 2);
            }
            // Quadratini bianchi che chiudono: Grid 48/42 Invert su solido,
            // maschera circolare invertita (buco che si restringe)
            var gridLayer = mainComp.layers.addSolid([1, 1, 1], "Quadratini_Griglia", 1920, 1080, 1.0);
            var gridFx = safeAddEffect(gridLayer, ["Grid", "ADBE Grid"]);
            if (gridFx) {
                safeSet(gridFx, ["Size From", 2], 2);
                safeSet(gridFx, ["Width", 4], 48.0);
                safeSet(gridFx, ["Height", 5], 48.0);
                safeSet(gridFx, ["Border", 6], 24.0); // 42 = quasi solido in EffectCraft; 24 mostra i quadratini
                safeSet(gridFx, ["Invert Grid", 8], false); // OFF qui = quadratini pieni (ON rende puntini)
                safeSet(gridFx, ["Color", 9], [1, 1, 1, 1]);
                safeSet(gridFx, ["Opacity", 10], 100);
            }
            var turb = safeAddEffect(gridLayer, ["Turbulent Displace", "ADBE Turbulent Displace"]);
            if (turb) {
                safeSet(turb, ["Amount", 2], 14);
                safeSet(turb, ["Size", 3], 55);
                var evo = safeProp(turb, ["Evolution", 6]);
                if (evo) { try { evo.expression = "time * 160"; } catch (e2) {} }
            }
            var colFx = safeAddEffect(gridLayer, ["Colorama", "ADBE Colorama"]);
            if (colFx) {
                safeSet(colFx, ["Blend With Original", 6], 88);
                try { colFx.property("Modify").property("Modify Alpha").setValue(false); } catch (eCF) {}
            }
            addDeepGlow(gridLayer, 120 * P.blur / 12, 0.35, P.blur);
            try {
                var mask = gridLayer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
                mask.inverted = true;
                mask.maskMode = MaskMode.ADD;
                var maskShape = mask.property("ADBE Mask Shape");
                maskShape.setValueAtTime(0.3 * P.mult, circleShape(startR));
                maskShape.setValueAtTime(1.3 * P.mult, circleShape(430));
                maskShape.setValueAtTime(2.1 * P.mult, circleShape(20));
                maskShape.setValueAtTime(2.4 * P.mult, circleShape(1));
                var feather = mask.property("ADBE Mask Feather");
                feather.setValueAtTime(0.3 * P.mult, [155, 155]);
                feather.setValueAtTime(2.1 * P.mult, [247, 247]);
            } catch (eM) {}
            try {
                for (var mv = 1; mv <= mainComp.numLayers; mv++) {
                    var ml = mainComp.layer(mv);
                    if (ml.name.indexOf("Frangia_Pastello_") === 0) ml.moveBefore(gridLayer);
                }
            } catch (eMV) {}
            var gridOp = gridLayer.property("ADBE Transform Group").property("ADBE Opacity");
            try {
                gridOp.setValueAtTime(2.15 * P.mult, 100);
                gridOp.setValueAtTime(2.55 * P.mult, 0);
            } catch (eG) {}
            mainComp.openInViewer();
            return "03_Transizione_Griglia_Circolare";
        } finally { app.endUndoGroup(); }
    }

    // 04 - Anello Pixel Click. Originale: paesaggio luminoso, cursore mano
    // pixel bianco, anello di blocchi rettangolari (tratto 85, Fractal Max
    // Noise Block, track matte, Fast Box Blur, Tritone, Find Edges Invert)
    // in Add che si espande oltre il frame con colori dalla scena.
    function buildTemplate04(params) {
        var P = normParams(params, "");
        app.beginUndoGroup("04 - Anello Pixel Click");
        try {
            var ringPrecomp = app.project.items.addComp("04_Sorgente_Anello_Pixel", 1920, 1080, 1.0, 3.0, 30);
            var ringShape = shapeLayer(ringPrecomp, "Anello_Matte", [960, 540]);
            addEllipse(ringShape.gc, [340, 340], null, [1, 1, 1, 1], 85);
            var ringScale = ringShape.layer.property("ADBE Transform Group").property("ADBE Scale");
            var startScale = Math.max(2, P.scaleStart / 6);
            try {
                ringScale.setValueAtTime(0.25 * P.mult, [startScale, startScale]);
                ringScale.setValueAtTime(1.5 * P.mult, [270, 270]);
                ringScale.setValueAtTime(2.5 * P.mult, [560, 560]);
                ringScale.setValueAtTime(2.9 * P.mult, [760, 760]);
            } catch (e) {}
            var boxBlur = safeAddEffect(ringShape.layer, ["Fast Box Blur", "ADBE Box Blur2"]);
            if (boxBlur) {
                var bb = safeProp(boxBlur, ["Blur Radius", 1]);
                if (bb) {
                    try {
                        bb.setValueAtTime(0.25 * P.mult, P.blur * 0.7);
                        bb.setValueAtTime(2.2 * P.mult, P.blur * 1.8);
                    } catch (e2) {}
                }
                safeSet(boxBlur, ["Iterations", 2], 3);
                safeSet(boxBlur, ["Repeat Edge Pixels", 4], true);
            }
            var noiseSolid = ringPrecomp.layers.addSolid([1, 1, 1], "Blocchi_Pixel_Fractal", 1920, 1080, 1.0);
            var fNoise = safeAddEffect(noiseSolid, ["Fractal Noise", "ADBE Fractal Noise"]);
            if (fNoise) {
                safeSet(fNoise, ["Fractal Type", 1], 7);  // Max
                safeSet(fNoise, ["Noise Type", 2], 1);    // Block
                safeSet(fNoise, ["Contrast", 4], 165);
                safeSet(fNoise, ["Brightness", 5], -32);
                safeSet(fNoise, ["Complexity", 8], 2);
                safeSet(fNoise, ["Uniform Scaling", "Transform/Uniform Scaling"], false);
                safeSet(fNoise, ["Scale Width", "Transform/Scale Width"], 150);
                safeSet(fNoise, ["Scale Height", "Transform/Scale Height"], 70);
                var evo = safeProp(fNoise, ["Evolution", 12]);
                if (evo) { try { evo.expression = "time * 200"; } catch (e3) {} }
            }
            ringShape.layer.moveBefore(noiseSolid);
            ringShape.layer.enabled = false;
            try { noiseSolid.trackMatteType = TrackMatteType.ALPHA; } catch (e4) {}

            var mainComp = app.project.items.addComp("04_Anello_Pixel_Click", 1920, 1080, 1.0, 3.0, 30);
            addLandscape(mainComp, "Sfondo", P.bgImage);
            var ringUnder = mainComp.layers.add(ringPrecomp);
            ringUnder.name = "Anello_Pixel_Overlay";
            try { ringUnder.blendingMode = BlendingMode.OVERLAY; } catch (e5) {}
            safeSet(ringUnder.property("ADBE Transform Group"), ["ADBE Opacity", "Opacity"], 45);
            var ringTop = mainComp.layers.add(ringPrecomp);
            ringTop.name = "Anello_Pixel_Add";
            try { ringTop.blendingMode = BlendingMode.ADD; } catch (e6) {}
            var tritone = safeAddEffect(ringTop, ["Tritone", "ADBE Tritone"]);
            if (tritone) {
                safeSet(tritone, ["Highlights", 1], [0.85, 1.0, 0.90, 1]);
                safeSet(tritone, ["Midtones", 2], [0.30, 0.85, 0.50, 1]);
                safeSet(tritone, ["Shadows", 3], [0.00, 0.22, 0.32, 1]);
            }
            // Find Edges Invert su duplicato debole (bordi dei blocchi)
            var ringEdges = mainComp.layers.add(ringPrecomp);
            ringEdges.name = "Anello_Bordi_FindEdges";
            try { ringEdges.blendingMode = BlendingMode.ADD; } catch (eFE) {}
            var fe = safeAddEffect(ringEdges, ["Find Edges", "ADBE Find Edges"]);
            if (fe) {
                safeSet(fe, ["Invert", 1], true);
                safeSet(fe, ["Blend With Original", 2], 55);
            }
            safeSet(ringEdges.property("ADBE Transform Group"), ["ADBE Opacity", "Opacity"], 16);
            var fadeLayers = [[ringTop, 55], [ringUnder, 32], [ringEdges, 14]];
            for (var fl = 0; fl < fadeLayers.length; fl++) {
                var fop = fadeLayers[fl][0].property("ADBE Transform Group").property("ADBE Opacity");
                try {
                    fop.setValueAtTime(1.7 * P.mult, fadeLayers[fl][1]);
                    fop.setValueAtTime(2.7 * P.mult, 0);
                } catch (e8) {}
            }
            addDeepGlow(ringTop, 160 * P.blur / 12, 0.25, P.blur);
            // Cursore mano pixel (PNG personalizzabile, default assets/cursor.png)
            var cursorPath = P.cursorImage || defaultAssetPath("cursor.png");
            var cursorLayer = null, cursorBase = 100;
            try {
                if (cursorPath) {
                    var cItem = app.project.importFile(new ImportOptions(new File(cursorPath)));
                    cursorLayer = mainComp.layers.add(cItem);
                    cursorLayer.name = "Cursore_Mano_Pixel";
                    cursorBase = 175 / (cItem.width || 175) * 100;
                    safeSet(cursorLayer.property("ADBE Transform Group"), ["ADBE Position", "Position"], [960, 540]);
                } else {
                    assetWarning("Nessun cursore selezionato - usata la mano disegnata.");
                }
            } catch (eC) {
                cursorLayer = null;
                assetWarning("Import cursore fallito: " + eC.toString() + " - usata la mano disegnata.");
            }
            if (cursorLayer) {
                var cs = cursorLayer.property("ADBE Transform Group").property("ADBE Scale");
                try {
                    cs.setValueAtTime(0, [cursorBase, cursorBase]);
                    cs.setValueAtTime(0.22 * P.mult, [cursorBase * 0.82, cursorBase * 0.82]);
                    cs.setValueAtTime(0.45 * P.mult, [cursorBase * 1.08, cursorBase * 1.08]);
                    cs.setValueAtTime(0.8 * P.mult, [cursorBase, cursorBase]);
                } catch (eC2) {}
            } else {
                var cursor = shapeLayer(mainComp, "Cursore_Mano_Pixel", [1010, 590]);
                var handPts = [
                    [-30, -110], [10, -110], [10, -40], [45, -75], [75, -55], [55, -5],
                    [95, -15], [110, 15], [80, 95], [20, 135], [-55, 120], [-95, 45],
                    [-95, -20], [-60, -35], [-30, -10]
                ];
                addPolygon(cursor.gc, handPts, [1, 1, 1, 1], [0, 0, 0, 1], 10);
                var cursorScale = cursor.layer.property("ADBE Transform Group").property("ADBE Scale");
                try {
                    cursorScale.setValueAtTime(0, [100, 100]);
                    cursorScale.setValueAtTime(0.22 * P.mult, [82, 82]);
                    cursorScale.setValueAtTime(0.45 * P.mult, [108, 108]);
                    cursorScale.setValueAtTime(0.8 * P.mult, [100, 100]);
                } catch (e7) {}
            }
            mainComp.openInViewer();
            return "04_Anello_Pixel_Click";
        } finally { app.endUndoGroup(); }
    }

    // 05 - Raggi Colorati Fisheye. Originale: Fractal Contrast 168
    // Brightness -39 Scale 336x131, Fast Box Blur orizzontale 55+, Warp
    // Fisheye 88, Colorama Cycle 1.5 Modify Alpha OFF, duplicato specchiato
    // (sinistra magenta/rosso/rosa, destra ciano/giallo/verde/rosa), grana
    // monocromatica in Soft Light.
    function buildTemplate05(params) {
        var P = normParams(params, "");
        app.beginUndoGroup("05 - Raggi_Colorati_Fisheye");
        try {
            var comp = app.project.items.addComp("05_Raggi_Colorati_Fisheye", 1920, 1080, 1.0, 5.0, 30);
            comp.bgColor = [1, 1, 1];
            var bg = comp.layers.addSolid([1, 1, 1], "Sfondo_Bianco", 1920, 1080, 1.0);
            bg.locked = true;
            function createRayLayer(name, posX, scaleX, phaseShift, hueShift) {
                var layer = shapeLayer(comp, name, [posX, 540]);
                addRectShape(layer.gc, [1200, 820], 0, [0.2, 0.2, 0.2, 1], null, 0);
                safeSet(layer.layer.property("ADBE Transform Group"), ["ADBE Scale", "Scale"],
                    [scaleX * (P.scaleStart / 60), 145]);
                var fn = safeAddEffect(layer.layer, ["Fractal Noise", "ADBE Fractal Noise"]);
                if (fn) {
                    safeSet(fn, ["Fractal Type", 1], 11);
                    safeSet(fn, ["Noise Type", 2], 1);
                    safeSet(fn, ["Contrast", 4], 168);
                    safeSet(fn, ["Brightness", 5], -39);
                    safeSet(fn, ["Uniform Scaling", "Transform/Uniform Scaling"], false);
                    safeSet(fn, ["Scale Width", "Transform/Scale Width"], 336);
                    safeSet(fn, ["Scale Height", "Transform/Scale Height"], 131);
                    var evo = safeProp(fn, ["Evolution", 12]);
                    if (evo) { try { evo.expression = "time * " + Math.round(55 / P.mult); } catch (e) {} }
                }
                var blur = safeAddEffect(layer.layer, ["Fast Box Blur", "ADBE Box Blur2"]);
                if (blur) {
                    safeSet(blur, ["Blur Radius", 1], 55 + P.blur * 2);
                    safeSet(blur, ["Iterations", 2], 3);
                    safeSet(blur, ["Blur Dimensions", 3], 2); // solo orizzontale
                    safeSet(blur, ["Repeat Edge Pixels", 4], true);
                }
                var warp = safeAddEffect(layer.layer, ["Warp", "ADBE BEZMESH", "ADBE Warp"]);
                if (warp) {
                    safeSet(warp, ["Warp Style", 1], 12); // Fisheye
                    safeSet(warp, ["Warp Axis", 2], 1);   // orizzontale
                    safeSet(warp, ["Bend", 3], 42); // 88 in EffectCraft chiude a cerchi; 42 = raggi
                    safeSet(warp, ["Horizontal Distortion", 4], 0);
                    safeSet(warp, ["Vertical Distortion", 5], 0);
                }
                var col = safeAddEffect(layer.layer, ["Colorama", "ADBE Colorama"]);
                if (col) {
                    safeSet(col, ["Cycle Repetitions", "Output Cycle/Cycle Repetitions"], 1.5);
                    try { col.property("Modify").property("Modify Alpha").setValue(false); } catch (e2) {}
                    try { col.property("Input Phase").property("Phase Shift").setValue(phaseShift); } catch (e2b) {}
                }
                var hs = safeAddEffect(layer.layer, ["Hue/Saturation", "ADBE HUE SATURATION"]);
                if (hs) { safeSet(hs, ["Master Saturation", 3], -25); safeSet(hs, ["Master Hue", 2], hueShift || 0); }
                addDeepGlow(layer.layer, 140 * P.blur / 12, 0.45, P.blur);
                return layer.layer;
            }
            // Destra ciano/giallo/verde/rosa, sinistra duplicato specchiato magenta/rosso/rosa
            createRayLayer("Raggi_Destra", 1380, 100, 150, 35);
            createRayLayer("Raggi_Sinistra_Specchiati", 540, -100, 305, -35);
            function pastelVeil(name, posX, color, opacity) {
                var veil = comp.layers.addSolid(color, name, 960, 1080, 1.0);
                safeSet(veil.property("ADBE Transform Group"), ["ADBE Position", "Position"], [posX, 540]);
                safeSet(veil.property("ADBE Transform Group"), ["ADBE Opacity", "Opacity"], opacity);
                try { veil.blendingMode = BlendingMode.SOFT_LIGHT; } catch (e) {}
                return veil;
            }
            pastelVeil("Velo_Magenta_Sinistra", 480, [1.0, 0.35, 0.65], 22);
            pastelVeil("Velo_Ciano_Destra", 1440, [0.35, 0.90, 0.85], 32);
            var whiteVeil = pastelVeil("Velo_Bianco_Pastello", 960, [1.0, 1.0, 1.0], 22);
            safeSet(whiteVeil.property("ADBE Transform Group"), ["ADBE Scale", "Scale"], [200, 100]);
            // Grana monocromatica Soft Light (Add Grain nativo)
            var adj = comp.layers.addSolid([0.5, 0.5, 0.5], "Grana_Monocromatica", 1920, 1080, 1.0);
            try { adj.blendingMode = BlendingMode.SOFT_LIGHT; } catch (eG2) {}
            safeSet(adj.property("ADBE Transform Group"), ["ADBE Opacity", "Opacity"], 60);
            var grain = safeAddEffect(adj, ["Add Grain", "VISINF Grain Implant"]);
            if (grain) {
                safeSet(grain, ["Viewing Mode", 1], 3);
                try { grain.property("Tweaking").property("Intensity").setValue(0.55); } catch (eGr) {}
                try { grain.property("Tweaking").property("Size").setValue(0.6); } catch (eGr2) {}
                try { grain.property("Color").property("Monochromatic").setValue(true); } catch (eGr3) {}
            }
            comp.openInViewer();
            return "05_Raggi_Colorati_Fisheye";
        } finally { app.endUndoGroup(); }
    }

// ========================================================================
// MOTION STUDIO v5 - STRUMENTI (codice originale, scritto per questo bundle)
// Velocity/Curve, Motions/Bounce, Animazioni testo, Box, Captions,
// Transizioni, Progetti, Parallasse, Suoni, Edit Kit, Beat Marker,
// Preset, Utils. Nessun codice/icona/preset di terzi.
// Preview ibrida: matematica istantanea nel pannello (grafici curve,
// SAMPLE testo, mock Box) + fotogrammi reali renderizzati per i template
// e "Aggiorna preview". Ogni sezione dichiara il tipo di preview.
// ========================================================================
var MS = {};
MS.VERSION = "5.0";
MS.DISABLED_NOTES = [
    "Autopilot: non implementabile in ScriptUI (disattivato)",
    "Trascrizione automatica: non disponibile, captions manuali",
    "AI caption/mask/voice/tracking: non implementabili in ScriptUI",
    "Incolla da clipboard di sistema: non accessibile da ScriptUI",
    "Import da link: non implementabile in ScriptUI"
];
function msClamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function msActiveComp() {
    try {
        var it = app.project.activeItem;
        if (it && it.layers) return it;
    } catch (e) {}
    return null;
}
function msEnsureComp(name, w, h, dur) {
    var c = msActiveComp();
    if (c) return c;
    c = app.project.items.addComp(name || "Motion_Studio_Demo", w || 1080, h || 1920, 1.0, dur || 6, 30);
    try { c.openInViewer(); } catch (e) {}
    return c;
}
function msNewComp(name, w, h, dur) {
    var c = app.project.items.addComp(name, w || 1080, h || 1920, 1.0, dur || 6, 30);
    return c;
}
function msSel(comp, fallbackAll) {
    var out = [];
    try {
        var s = comp.selectedLayers;
        if (s) for (var i = 0; i < s.length; i++) out.push(s[i]);
    } catch (e) {}
    if (out.length === 0 && fallbackAll) {
        for (var j = 1; j <= comp.numLayers; j++) out.push(comp.layer(j));
    }
    return out;
}
function msTr(layer) { return layer.property("ADBE Transform Group"); }
function msProp(layer, names) { return safeProp(msTr(layer), names); }
function msPos(layer) { return msProp(layer, ["ADBE Position", "Position"]); }
function msScale(layer) { return msProp(layer, ["ADBE Scale", "Scale"]); }
function msRot(layer) { return msProp(layer, ["ADBE Rotate Z", "Rotation"]); }
function msOp(layer) { return msProp(layer, ["ADBE Opacity", "Opacity"]); }
function msAnchor(layer) { return msProp(layer, ["ADBE Anchor Point", "Anchor Point"]); }
function msKey(prop, t, v) { if (prop) { try { prop.setValueAtTime(t, v); } catch (e) {} } }
function msEaseKey(prop, idx, inInf, outInf) {
    if (!prop) return false;
    try {
        var val = prop.keyValue(idx);
        var n = (val instanceof Array) ? val.length : 1;
        var arrIn = [], arrOut = [];
        for (var i = 0; i < n; i++) {
            arrIn.push(new KeyframeEase(0, msClamp(inInf, 0.1, 100)));
            arrOut.push(new KeyframeEase(0, msClamp(outInf, 0.1, 100)));
        }
        prop.setTemporalEaseAtKey(idx, arrIn, arrOut);
        try { prop.setInterpolationTypeAtKey(idx, KeyframeInterpolationType.BEZIER); } catch (e2) {}
        return true;
    } catch (e) { return false; }
}
function msBg(comp, color, name) {
    var l = comp.layers.addSolid(color, name || "Sfondo", comp.width, comp.height, 1.0);
    try { l.locked = true; } catch (e) {}
    return l;
}
function msText(comp, text, x, y, size, color, bold, align) {
    var layer = comp.layers.addText(text);
    try {
        var doc = layer.property("ADBE Text Properties").property("ADBE Text Document").value;
        doc.fontSize = size; doc.fillColor = color;
        doc.justification = (align === "left") ? ParagraphJustification.LEFT_JUSTIFY :
            (align === "right") ? ParagraphJustification.RIGHT_JUSTIFY : ParagraphJustification.CENTER_JUSTIFY;
        if (bold) {
            var fonts = ["Arial-BoldMT", "Arial-Bold", "Helvetica-Bold", "DejaVuSans-Bold"];
            for (var i = 0; i < fonts.length; i++) { try { doc.font = fonts[i]; break; } catch (e) {} }
            try { doc.applyStroke = true; doc.strokeColor = color; doc.strokeWidth = Math.max(2, size / 40); } catch (e2) {}
        }
        layer.property("ADBE Text Properties").property("ADBE Text Document").setValue(doc);
    } catch (e3) {}
    safeSet(msTr(layer), ["ADBE Position", "Position"], [x, y]);
    return layer;
}
function msRect(comp, name, x, y, w, h, round, fill, stroke, strokeW) {
    var s = shapeLayer(comp, name, [x, y]);
    addRectShape(s.gc, [w, h], round || 0, fill, stroke, strokeW || 4);
    return s.layer;
}
function msEllipse(comp, name, x, y, w, h, fill, stroke, strokeW) {
    var s = shapeLayer(comp, name, [x, y]);
    addEllipse(s.gc, [w, h], fill, stroke, strokeW || 4);
    return s.layer;
}
function msStarPoints(rOut, rIn) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
        var r = (i % 2 === 0) ? rOut : rIn;
        var a = -Math.PI / 2 + i * Math.PI / 5;
        pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
}
function msIcon(comp, kind, x, y, size, color) {
    var s = shapeLayer(comp, "Icona_" + kind, [x, y]);
    var u = size / 2;
    if (kind === "stella") {
        addPolygon(s.gc, msStarPoints(u, u * 0.45), color, null, 0);
    } else if (kind === "play") {
        addPolygon(s.gc, [[-u * 0.6, -u], [-u * 0.6, u], [u, 0]], color, null, 0);
    } else if (kind === "check") {
        addPolygon(s.gc, [[-u, 0], [-u * 0.3, u * 0.7], [u, -u * 0.8], [u * 0.75, -u], [-u * 0.3, u * 0.25], [-u * 0.75, -u * 0.25]], color, null, 0);
    } else if (kind === "cuore") {
        addPolygon(s.gc, [[0, u], [-u, -u * 0.1], [-u * 0.55, -u], [0, -u * 0.45], [u * 0.55, -u], [u, -u * 0.1]], color, null, 0);
    } else if (kind === "campana") {
        addEllipse(s.gc, [size * 0.85, size * 0.95], color, null, 0);
    } else if (kind === "freccia") {
        addPolygon(s.gc, [[-u, -u * 0.35], [u * 0.25, -u * 0.35], [u * 0.25, -u], [u, 0], [u * 0.25, u], [u * 0.25, u * 0.35], [-u, u * 0.35]], color, null, 0);
    } else {
        addEllipse(s.gc, [size, size], color, null, 0);
    }
    return s.layer;
}
MS.activeComp = msActiveComp;
MS.ensureComp = msEnsureComp;

// ---------------- 1. VELOCITY / CURVE ----------------
// Carte: "uscita / entrata" = influenza in uscita dal 1o keyframe /
// in entrata nel 2o (keyframe interni: entrata=secondo valore, uscita=primo).
MS.VELOCITY_CARDS = [
    { label: "100 / 0", outInf: 100, inInf: 0.1 },
    { label: "100 / 30", outInf: 100, inInf: 30 },
    { label: "65 / 65", outInf: 65, inInf: 65 },
    { label: "100 / 50", outInf: 100, inInf: 50 },
    { label: "0 / 100", outInf: 0.1, inInf: 100 }
];
MS.EASING_PRESETS = [
    { name: "Lineare", x1: 0, y1: 0, x2: 1, y2: 1 },
    { name: "Ease", x1: 0.25, y1: 0.1, x2: 0.25, y2: 1 },
    { name: "Ease In", x1: 0.42, y1: 0, x2: 1, y2: 1 },
    { name: "Ease Out", x1: 0, y1: 0, x2: 0.58, y2: 1 },
    { name: "Ease In-Out", x1: 0.42, y1: 0, x2: 0.58, y2: 1 },
    { name: "Quad In", x1: 0.11, y1: 0, x2: 0.5, y2: 0 },
    { name: "Quad Out", x1: 0.5, y1: 1, x2: 0.89, y2: 1 },
    { name: "Cubic In", x1: 0.32, y1: 0, x2: 0.67, y2: 0 },
    { name: "Cubic Out", x1: 0.33, y1: 1, x2: 0.68, y2: 1 },
    { name: "Quart Out", x1: 0.25, y1: 1, x2: 0.5, y2: 1 },
    { name: "Expo Out", x1: 0.16, y1: 1, x2: 0.3, y2: 1 },
    { name: "Circ Out", x1: 0, y1: 0.55, x2: 0.45, y2: 1 },
    { name: "Back Out", x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 },
    { name: "Snap", x1: 0.85, y1: 0, x2: 0.15, y2: 1 }
];
MS.bezierY = function (x, x1, y1, x2, y2) {
    // y(x) della cubica di Bezier (0,0)-(x1,y1)-(x2,y2)-(1,1), Newton+bisezione
    var t = x, i;
    for (i = 0; i < 24; i++) {
        var u = 1 - t;
        var bx = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t;
        var dx = 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2);
        if (Math.abs(bx - x) < 0.0005 || dx === 0) break;
        t = msClamp(t - (bx - x) / dx, 0, 1);
    }
    var u2 = 1 - t;
    return 3 * u2 * u2 * t * y1 + 3 * u2 * t * t * y2 + t * t * t;
};
MS.bezierToInfluence = function (x1, y1, x2, y2) {
    // Approssimazione onesta: AE usa influenza (lunghezza maniglia), non
    // la bezier CSS completa. out = x1*100, in = (1-x2)*100.
    return { outInf: msClamp(x1 * 100, 0.1, 100), inInf: msClamp((1 - x2) * 100, 0.1, 100) };
};
function msVelocityProps(layer, filter) {
    var all = [
        ["Posizione", msPos(layer)], ["Scala", msScale(layer)],
        ["Rotazione", msRot(layer)], ["Opacita", msOp(layer)]
    ];
    var out = [];
    for (var i = 0; i < all.length; i++) {
        if (!all[i][1]) continue;
        if (filter && filter.length && filter.join(",").indexOf(all[i][0]) < 0) continue;
        out.push(all[i]);
    }
    return out;
}
MS.applyVelocity = function (comp, layers, outInf, inInf, filter, onlySelectedKeys) {
    var touched = 0, keys = 0;
    for (var li = 0; li < layers.length; li++) {
        var props = msVelocityProps(layers[li], filter);
        for (var pi = 0; pi < props.length; pi++) {
            var prop = props[pi][1];
            if (!prop.numKeys || prop.numKeys < 2) continue;
            var anySel = false, k;
            for (k = 1; k <= prop.numKeys; k++) { try { if (prop.keySelected(k)) anySel = true; } catch (e) {} }
            for (k = 1; k <= prop.numKeys; k++) {
                if (onlySelectedKeys && anySel) {
                    var sel = false;
                    try { sel = prop.keySelected(k); } catch (e2) {}
                    if (!sel) continue;
                }
                if (msEaseKey(prop, k, inInf, outInf)) keys++;
            }
            touched++;
        }
    }
    return { properties: touched, keys: keys, outInf: outInf, inInf: inInf };
};
MS.readEase = function (comp, layers) {
    for (var li = 0; li < layers.length; li++) {
        var props = msVelocityProps(layers[li], null);
        for (var pi = 0; pi < props.length; pi++) {
            var prop = props[pi][1];
            if (prop.numKeys >= 1) {
                try {
                    return {
                        layer: layers[li].name, property: props[pi][0],
                        inInf: prop.keyInTemporalEase(1)[0].influence,
                        outInf: prop.keyOutTemporalEase(1)[0].influence
                    };
                } catch (e) {}
            }
        }
    }
    return null;
};
MS.flipEase = function (comp, layers, filter) {
    var r = MS.readEase(comp, layers);
    if (!r) return null;
    return MS.applyVelocity(comp, layers, r.inInf, r.outInf, filter, false);
};

// ---------------- 2. MOTIONS + BOUNCE ----------------
MS.MOTION_KINDS = ["Fade", "Slide", "Pop", "Bounce", "Elastic", "Overshoot"];
MS.BOUNCE_KINDS = ["Pop", "Drop", "Slide", "Spin", "Elastic", "Bounce", "Jelly"];
MS.bounceCurve = function (kind, t, amp, freq, decay) {
    // t 0..1 -> fattore 0..~1.2 (grafico pannello + campionamento keyframe)
    amp = (amp == null) ? 1 : amp; freq = freq || 3; decay = (decay == null) ? 4 : decay;
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    if (kind === "Pop") return 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * 0.18 * amp;
    if (kind === "Drop") return Math.pow(t, 2.2) + Math.abs(Math.sin(t * Math.PI * freq)) * Math.exp(-decay * t) * 0.12 * amp * (t > 0.6 ? 1 : 0);
    if (kind === "Slide") return 1 - Math.pow(1 - t, 4);
    if (kind === "Spin") return 1 - Math.pow(1 - t, 3);
    if (kind === "Elastic") return 1 + Math.pow(2, -8 * t) * Math.sin((t * freq - 0.25) * 2 * Math.PI) * amp;
    if (kind === "Jelly") return 1 + Math.sin(t * freq * 2 * Math.PI) * Math.exp(-decay * t) * 0.22 * amp;
    // Bounce classico a rimbalzi decrescenti
    var n1 = 7.5625, d1 = 2.75;
    if (t < 1 / d1) return n1 * t * t;
    if (t < 2 / d1) { t -= 1.5 / d1; return n1 * t * t + 0.75; }
    if (t < 2.5 / d1) { t -= 2.25 / d1; return n1 * t * t + 0.9375; }
    t -= 2.625 / d1; return n1 * t * t + 0.984375;
};
MS.setAnchor9 = function (layer, col, row) {
    // col,row 0..2. Compensazione posizione: il layer non si sposta visivamente.
    try {
        var rect = layer.sourceRectAtTime(0, false);
        var oldA = msAnchor(layer).value;
        var pos = msPos(layer).value;
        var scale = msScale(layer).value;
        var newA = [rect.left + rect.width * col / 2, rect.top + rect.height * row / 2];
        var dx = (newA[0] - oldA[0]) * (scale[0] / 100);
        var dy = (newA[1] - oldA[1]) * (scale[1] / 100);
        msAnchor(layer).setValue(newA);
        if (!msPos(layer).numKeys) msPos(layer).setValue([pos[0] + dx, pos[1] + dy]);
        return { anchor: newA, compensated: [dx, dy] };
    } catch (e) { return null; }
};
var msLastMotion = null;
MS.applyMotion = function (comp, layers, opts) {
    opts = opts || {};
    var kind = opts.kind || "Pop";
    var dir = opts.direction || "Basso";
    var isOut = (opts.inOut === "Uscita");
    var frames = opts.frames || 18;
    var intensity = (opts.intensity == null) ? 60 : opts.intensity;
    var smooth = (opts.smooth == null) ? 50 : opts.smooth;
    var staggerF = opts.stagger || 0;
    var fps = comp.frameRate || 30;
    var dur = frames / fps;
    var start0 = (opts.startTime != null) ? opts.startTime : comp.time;
    var record = { comp: comp, entries: [] };
    var dirs = { "Basso": [0, 1], "Alto": [0, -1], "Sinistra": [-1, 0], "Destra": [1, 0] };
    var dv = dirs[dir] || [0, 1];
    function rec(layer, prop, t) { record.entries.push({ layer: layer, prop: prop, time: t }); }
    for (var li = 0; li < layers.length; li++) {
        var layer = layers[li];
        if (opts.anchorCol != null) MS.setAnchor9(layer, opts.anchorCol, opts.anchorRow || 1);
        var t0 = start0 + li * staggerF / fps;
        var pos = msPos(layer), scl = msScale(layer), op = msOp(layer), rot = msRot(layer);
        var basePos = pos.value, baseScale = scl.value, baseRot = rot ? rot.value : 0;
        var steps = Math.max(4, Math.round(frames / 2));
        var i, t, f;
        if (kind === "Fade") {
            msKey(op, t0, isOut ? 100 : 0); rec(layer, op, t0);
            msKey(op, t0 + dur, isOut ? 0 : 100); rec(layer, op, t0 + dur);
            msEaseKey(op, 1, smooth, smooth); msEaseKey(op, 2, smooth, smooth);
        } else if (kind === "Slide" || kind === "Overshoot") {
            var dist = intensity * 6;
            for (i = 0; i <= steps; i++) {
                f = i / steps; t = t0 + dur * f;
                var e = (kind === "Overshoot")
                    ? MS.bounceCurve("Pop", f, intensity / 60, 3, 4)
                    : 1 - Math.pow(1 - f, 3);
                var off = (1 - e) * dist;
                if (isOut) off = e * dist;
                msKey(pos, t, [basePos[0] + dv[0] * off, basePos[1] + dv[1] * off]);
                rec(layer, pos, t);
            }
            msKey(op, t0, isOut ? 100 : 0); rec(layer, op, t0);
            msKey(op, t0 + dur * 0.4, 100); rec(layer, op, t0 + dur * 0.4);
            if (isOut) { msKey(op, t0 + dur, 0); rec(layer, op, t0 + dur); }
        } else if (kind === "Pop" || kind === "Elastic" || kind === "Bounce") {
            var bk = opts.bounceKind || (kind === "Pop" ? "Pop" : kind);
            for (i = 0; i <= steps; i++) {
                f = i / steps; t = t0 + dur * f;
                var e2 = MS.bounceCurve(bk, isOut ? 1 - f : f, intensity / 60, opts.freq || 3, 6 - smooth / 25);
                var s = Math.max(0, e2) * 100;
                if (bk === "Spin" && rot) { msKey(rot, t, baseRot + (1 - e2) * 180 * (intensity / 60)); rec(layer, rot, t); }
                if (bk === "Drop" || bk === "Bounce") {
                    msKey(pos, t, [basePos[0], basePos[1] - (1 - e2) * intensity * 5]);
                    rec(layer, pos, t);
                    msKey(scl, t, [baseScale[0], baseScale[1]]);
                    rec(layer, scl, t);
                } else if (bk === "Jelly") {
                    msKey(scl, t, [baseScale[0] * (2 - e2), baseScale[1] * e2]);
                    rec(layer, scl, t);
                } else if (bk === "Slide") {
                    msKey(pos, t, [basePos[0] + dv[0] * (1 - e2) * intensity * 6, basePos[1] + dv[1] * (1 - e2) * intensity * 6]);
                    rec(layer, pos, t);
                } else {
                    msKey(scl, t, [baseScale[0] * s / 100, baseScale[1] * s / 100]);
                    rec(layer, scl, t);
                }
            }
            msKey(op, t0, isOut ? 100 : 0); rec(layer, op, t0);
            msKey(op, t0 + Math.min(dur, 0.25), 100); rec(layer, op, t0 + Math.min(dur, 0.25));
            if (isOut) { msKey(op, t0 + dur, 0); rec(layer, op, t0 + dur); }
        }
        if (opts.loop) {
            try { scl.expression = "loopOut('cycle')"; } catch (e) {}
        }
    }
    msLastMotion = record;
    return { layers: layers.length, keys: record.entries.length, kind: kind };
};
MS.removeLastMotion = function () {
    if (!msLastMotion) return { removed: 0 };
    var removed = 0;
    // dal fondo: gli indici keyframe non si spostano sotto di noi
    for (var i = msLastMotion.entries.length - 1; i >= 0; i--) {
        var en = msLastMotion.entries[i];
        try {
            for (var k = en.prop.numKeys; k >= 1; k--) {
                if (Math.abs(en.prop.keyTime(k) - en.time) < 0.001) {
                    en.prop.removeKey(k); removed++;
                }
            }
        } catch (e) {}
    }
    msLastMotion = null;
    return { removed: removed };
};


// ---------------- 3. ANIMAZIONI TESTO (24+ preset originali) ----------------
// basedOn: 1=caratteri 2=caratteri senza spazi 3=parole 4=linee
MS.TEXT_PRESETS = [
    { name: "Fade Lettere", basedOn: 1, opacity: 0 },
    { name: "Fade Parole", basedOn: 3, opacity: 0 },
    { name: "Fade Linee", basedOn: 4, opacity: 0 },
    { name: "Sale Lettere", basedOn: 1, opacity: 0, posY: 90 },
    { name: "Scende Lettere", basedOn: 1, opacity: 0, posY: -90 },
    { name: "Slide Sinistra Parole", basedOn: 3, opacity: 0, posX: -220 },
    { name: "Slide Destra Parole", basedOn: 3, opacity: 0, posX: 220 },
    { name: "Zoom Lettere", basedOn: 1, opacity: 0, scale: 0 },
    { name: "Zoom Parole", basedOn: 3, opacity: 0, scale: 30 },
    { name: "Zoom Blur", basedOn: 3, opacity: 0, scale: 160, blur: 28 },
    { name: "Blur In", basedOn: 3, opacity: 0, blur: 36 },
    { name: "Blur Lettere", basedOn: 1, opacity: 0, blur: 22 },
    { name: "Tracking Largo", basedOn: 1, opacity: 0, tracking: 140 },
    { name: "Tracking Stretto", basedOn: 1, opacity: 0, tracking: -60 },
    { name: "Rotazione Lettere", basedOn: 1, opacity: 0, rotation: 65, posY: 60 },
    { name: "Capovolta Parole", basedOn: 3, opacity: 0, rotation: -32, posY: 70 },
    { name: "Skew Dinamico", basedOn: 3, opacity: 0, skew: 38, posX: -160 },
    { name: "Colore Accento", basedOn: 3, fill: [0.04, 0.52, 1.0] },
    { name: "Evidenzia Giallo", basedOn: 3, fill: [1.0, 0.85, 0.1], scale: 118 },
    { name: "Rimbalzo Lettere", basedOn: 1, opacity: 0, posY: 150, shape: "bounce" },
    { name: "Elastico Parole", basedOn: 3, opacity: 0, scale: 0, shape: "elastic" },
    { name: "Scramble", basedOn: 1, scramble: true },
    { name: "Macchina da Scrivere", basedOn: 1, typewriter: true },
    { name: "Caduta Lettere", basedOn: 1, opacity: 0, posY: -260, rotation: 18 },
    { name: "Onda Lettere", basedOn: 1, opacity: 0, posY: 55, shape: "wave" },
    { name: "Pop Parole", basedOn: 3, opacity: 0, scale: 40, shape: "pop" },
    { name: "Sfuma Alto", basedOn: 4, opacity: 0, posY: 70, blur: 14 },
    { name: "Doppia Direzione", basedOn: 3, opacity: 0, posX: 180, posY: -90 }
];
function msTextDoc(layer) {
    return layer.property("ADBE Text Properties").property("ADBE Text Document");
}
MS.applyTextPreset = function (comp, layer, presetName, opts) {
    opts = opts || {};
    var preset = null, i;
    for (i = 0; i < MS.TEXT_PRESETS.length; i++)
        if (MS.TEXT_PRESETS[i].name === presetName) preset = MS.TEXT_PRESETS[i];
    if (!preset) preset = MS.TEXT_PRESETS[0];
    var fps = comp.frameRate || 30;
    var dur = (opts.frames || 24) / fps;
    var t0 = (opts.startTime != null) ? opts.startTime : comp.time;
    var isOut = (opts.inOut === "Uscita");
    var doc = msTextDoc(layer).value;
    var text = doc.text;
    if (preset.scramble || preset.typewriter) {
        var syms = ["*", "%", "#", "!", "7", "$", "^", "("];
        var stepsN = Math.max(4, Math.round((opts.frames || 24) / 2));
        for (i = 0; i <= stepsN; i++) {
            var f = i / stepsN;
            var d = msTextDoc(layer).value;
            if (preset.typewriter) {
                var n = Math.round(text.length * (isOut ? 1 - f : f));
                d.text = text.substring(0, n) + (f < 1 ? "|" : "");
            } else {
                var arr = text.split("");
                var reveal = Math.round(arr.length * f);
                for (var j = reveal; j < arr.length; j++)
                    if (arr[j] !== " ") arr[j] = syms[(j + i * 3) % syms.length];
                d.text = arr.join("");
            }
            try { msTextDoc(layer).setValueAtTime(t0 + dur * f, d); } catch (e) {}
        }
        var df = msTextDoc(layer).value; df.text = text;
        try { msTextDoc(layer).setValueAtTime(t0 + dur + 1 / fps, df); } catch (e2) {}
        return { preset: preset.name, method: preset.scramble ? "scramble" : "typewriter", keys: stepsN + 2 };
    }
    var animators = layer.property("ADBE Text Properties").property("ADBE Text Animators");
    var anim = animators.addProperty("ADBE Text Animator");
    anim.name = "MS_" + preset.name;
    var props = anim.property("ADBE Text Animator Properties");
    if (preset.posX || preset.posY) {
        try { props.addProperty("ADBE Text Position 3D").setValue([preset.posX || 0, preset.posY || 0, 0]); } catch (e3) {}
    }
    if (preset.scale != null) {
        try { props.addProperty("ADBE Text Scale 3D").setValue([preset.scale, preset.scale, 100]); } catch (e4) {}
    }
    if (preset.rotation) { try { props.addProperty("ADBE Text Rotation").setValue(preset.rotation); } catch (e5) {} }
    if (preset.opacity != null) { try { props.addProperty("ADBE Text Opacity").setValue(preset.opacity); } catch (e6) {} }
    if (preset.blur) { try { props.addProperty("ADBE Text Blur").setValue([preset.blur, preset.blur]); } catch (e7) {} }
    if (preset.tracking) { try { props.addProperty("ADBE Text Tracking Amount").setValue(preset.tracking); } catch (e8) {} }
    if (preset.skew) { try { props.addProperty("ADBE Text Skew").setValue(preset.skew); } catch (e9) {} }
    if (preset.fill) { try { props.addProperty("ADBE Text Fill Color").setValue(preset.fill); } catch (e10) {} }
    var range = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
    try {
        var adv = range.property("advanced");
        adv.property("basedOn").setValue(preset.basedOn);
        adv.property("smoothness").setValue(60);
        if (preset.shape === "wave") adv.property("shape").setValue(4);
    } catch (e11) {}
    var startP = range.property("ADBE Text Percent Start");
    var endP = range.property("ADBE Text Percent End");
    try { endP.setValue(100); } catch (e12) {}
    if (preset.shape === "bounce" || preset.shape === "elastic" || preset.shape === "pop") {
        // Start % campionato dalla curva matematica (overshoot incluso)
        var bk = preset.shape === "bounce" ? "Bounce" : (preset.shape === "elastic" ? "Elastic" : "Pop");
        var steps2 = 12;
        for (i = 0; i <= steps2; i++) {
            var f2 = i / steps2;
            var e = MS.bounceCurve(bk, f2, 0.8, 3, 4);
            msKey(startP, t0 + dur * f2, isOut ? e * 100 : msClamp(e, 0, 1.15) * 100);
        }
    } else {
        msKey(startP, t0, isOut ? 0 : 0);
        msKey(startP, t0 + dur, 100);
        msEaseKey(startP, 1, 70, 30); msEaseKey(startP, 2, 80, 20);
    }
    return { preset: preset.name, method: "animator", basedOn: preset.basedOn };
};
MS.splitText = function (comp, layer, mode) {
    // mode: Parole / Linee / Lettere. Posizioni stimate dalla larghezza
    // media carattere (onesto: ScriptUI non misura i glifi renderizzati).
    var doc = msTextDoc(layer).value;
    var text = doc.text, size = doc.fontSize;
    var pos = msPos(layer).value;
    var parts;
    if (mode === "Linee") parts = text.split("\n");
    else if (mode === "Lettere") parts = text.split("");
    else parts = text.split(" ");
    var charW = size * 0.52;
    var totalW = text.length * charW;
    var cursor = pos[0] - totalW / 2;
    var created = [];
    for (var i = 0; i < parts.length; i++) {
        if (parts[i] === "" || parts[i] === " ") { cursor += charW; continue; }
        var w = parts[i].length * charW;
        var nl = msText(comp, parts[i], cursor + w / 2, pos[1] + (mode === "Linee" ? i * size * 1.25 : 0),
            size, doc.fillColor, false);
        nl.name = "Split_" + mode + "_" + (i + 1) + "_" + parts[i].substring(0, 12);
        created.push(nl);
        cursor += w + charW;
    }
    try { layer.enabled = false; } catch (e) {}
    return created;
};
MS.textFavorites = function (toggleName) {
    var list = [];
    try {
        var raw = app.settings.getSetting("MotionStudio", "textFavorites");
        if (raw) list = raw.split("|");
    } catch (e) {}
    if (toggleName) {
        var idx = -1;
        for (var i = 0; i < list.length; i++) if (list[i] === toggleName) idx = i;
        if (idx >= 0) list.splice(idx, 1); else list.push(toggleName);
        try { app.settings.saveSetting("MotionStudio", "textFavorites", list.join("|")); } catch (e2) {}
    }
    return list;
};

// ---------------- 4. BOX ----------------
MS.BOX_TYPES = ["Card", "Pillola", "Notifica", "Chat", "Rating", "Sondaggio"];
MS.createBox = function (comp, opts) {
    opts = opts || {};
    var type = opts.type || "Card";
    var text = opts.text || "Titolo di esempio";
    var sub = opts.sub || "Testo secondario";
    var color = opts.color || [0.04, 0.52, 1.0, 1];
    var dark = [0.11, 0.11, 0.13, 1];
    var cx = comp.width / 2, cy = comp.height / 2;
    var sc = (opts.scale || 100) / 100;
    var layers = [];
    function L(layer) { layers.push(layer); return layer; }
    if (type === "Pillola") {
        L(msRect(comp, "Box_Pillola", cx, cy, 720 * sc, 130 * sc, 65 * sc, color, null, 0));
        L(msIcon(comp, opts.icon || "check", cx - 280 * sc, cy, 62 * sc, [1, 1, 1, 1]));
        L(msText(comp, text, cx + 40 * sc, cy + 20 * sc, 54 * sc, [1, 1, 1], true));
    } else if (type === "Notifica") {
        L(msRect(comp, "Box_Notifica", cx, cy, 860 * sc, 210 * sc, 36 * sc, [1, 1, 1, 1], null, 0));
        L(msEllipse(comp, "Box_IconaBg", cx - 330 * sc, cy, 120 * sc, 120 * sc, color, null, 0));
        L(msIcon(comp, opts.icon || "campana", cx - 330 * sc, cy, 64 * sc, [1, 1, 1, 1]));
        L(msText(comp, text, cx - 240 * sc, cy - 8 * sc, 50 * sc, [0.1, 0.1, 0.12], true, "left"));
        L(msText(comp, sub, cx - 240 * sc, cy + 52 * sc, 38 * sc, [0.45, 0.45, 0.5], false, "left"));
        L(msText(comp, "ora", cx + 360 * sc, cy - 52 * sc, 32 * sc, [0.6, 0.6, 0.65], false, "right"));
    } else if (type === "Chat") {
        L(msRect(comp, "Box_Chat", cx - 120 * sc, cy, 760 * sc, 190 * sc, 44 * sc, color, null, 0));
        var tail = shapeLayer(comp, "Box_Chat_Coda", [cx - 430 * sc, cy + 105 * sc]);
        addPolygon(tail.gc, [[0, 0], [70 * sc, 0], [0, 60 * sc]], color, null, 0);
        L(tail.layer);
        L(msText(comp, text, cx - 120 * sc, cy + 18 * sc, 50 * sc, [1, 1, 1], false));
    } else if (type === "Rating") {
        L(msRect(comp, "Box_Rating", cx, cy, 820 * sc, 300 * sc, 40 * sc, dark, null, 0));
        L(msText(comp, text, cx, cy - 55 * sc, 52 * sc, [1, 1, 1], true));
        for (var i = 0; i < 5; i++) {
            var filled = i < (opts.stars || 5);
            L(msIcon(comp, "stella", cx + (i - 2) * 130 * sc, cy + 55 * sc, 96 * sc,
                filled ? [1.0, 0.78, 0.1, 1] : [0.35, 0.35, 0.4, 1]));
        }
    } else if (type === "Sondaggio") {
        L(msRect(comp, "Box_Sondaggio", cx, cy, 880 * sc, 430 * sc, 40 * sc, dark, null, 0));
        L(msText(comp, text, cx, cy - 130 * sc, 52 * sc, [1, 1, 1], true));
        var optsArr = opts.options || [["Si", 68], ["No", 32]];
        for (var j = 0; j < optsArr.length; j++) {
            var y = cy - 30 * sc + j * 120 * sc;
            var pct = optsArr[j][1];
            L(msRect(comp, "Box_BarraBg_" + j, cx, y, 720 * sc, 74 * sc, 20 * sc, [0.24, 0.24, 0.28, 1], null, 0));
            var bw = 720 * sc * pct / 100;
            L(msRect(comp, "Box_Barra_" + j, cx - 360 * sc + bw / 2, y, bw, 74 * sc, 20 * sc, color, null, 0));
            L(msText(comp, optsArr[j][0], cx - 330 * sc, y + 16 * sc, 42 * sc, [1, 1, 1], true, "left"));
            L(msText(comp, pct + "%", cx + 330 * sc, y + 16 * sc, 42 * sc, [1, 1, 1], true, "right"));
        }
    } else { // Card
        L(msRect(comp, "Box_Card", cx, cy, 900 * sc, 480 * sc, 44 * sc, dark, null, 0));
        L(msEllipse(comp, "Box_IconaBg", cx - 330 * sc, cy - 130 * sc, 130 * sc, 130 * sc, color, null, 0));
        L(msIcon(comp, opts.icon || "stella", cx - 330 * sc, cy - 130 * sc, 72 * sc, [1, 1, 1, 1]));
        L(msText(comp, text, cx - 230 * sc, cy - 105 * sc, 60 * sc, [1, 1, 1], true, "left"));
        L(msText(comp, sub, cx - 380 * sc, cy + 40 * sc, 44 * sc, [0.75, 0.75, 0.8], false, "left"));
        L(msRect(comp, "Box_Bottone", cx - 250 * sc, cy + 150 * sc, 300 * sc, 84 * sc, 42 * sc, color, null, 0));
        L(msText(comp, opts.button || "Scopri", cx - 250 * sc, cy + 168 * sc, 42 * sc, [1, 1, 1], true));
    }
    // entrata Pop con stagger per tutti i layer del box
    if (opts.animate !== false) {
        MS.applyMotion(comp, layers, {
            kind: "Pop", frames: 20, intensity: 55, stagger: 2,
            startTime: (opts.startTime != null) ? opts.startTime : comp.time
        });
    }
    return layers;
};

// ---------------- 5. CAPTIONS (manuali, nessuna trascrizione automatica) ----------------
MS.CAPTION_STYLES = [
    { name: "Bold Bianco", size: 92, color: [1, 1, 1], highlight: [1.0, 0.85, 0.1], bg: null, bold: true },
    { name: "Halo Glow", size: 88, color: [1, 1, 1], highlight: [0.2, 0.9, 1.0], bg: null, bold: true, glow: true },
    { name: "Parola Evidenziata", size: 90, color: [1, 1, 1], highlight: [0.1, 0.1, 0.1], bg: [1.0, 0.85, 0.1, 1], bold: true },
    { name: "Zoom Blur", size: 96, color: [1, 1, 1], highlight: [1.0, 0.4, 0.7], bg: null, bold: true, zoomBlur: true },
    { name: "Serifa Elegante", size: 80, color: [0.98, 0.95, 0.88], highlight: [0.85, 0.65, 0.3], bg: null, bold: false, serif: true },
    { name: "Pillola Scura", size: 78, color: [1, 1, 1], highlight: [0.3, 0.95, 0.5], bg: [0.08, 0.08, 0.1, 0.92], bold: true },
    { name: "Contorno Forte", size: 94, color: [1, 1, 1], highlight: [1.0, 0.3, 0.25], bg: null, bold: true, stroke: 14 },
    { name: "Minimal Basso", size: 62, color: [0.95, 0.95, 0.97], highlight: [0.04, 0.52, 1.0], bg: null, bold: false }
];
MS.createCaptions = function (opts) {
    opts = opts || {};
    var style = null, i;
    for (i = 0; i < MS.CAPTION_STYLES.length; i++)
        if (MS.CAPTION_STYLES[i].name === opts.style) style = MS.CAPTION_STYLES[i];
    if (!style) style = MS.CAPTION_STYLES[0];
    var vertical = (opts.format !== "Orizzontale");
    var W = vertical ? 1080 : 1920, H = vertical ? 1920 : 1080;
    var text = opts.text || "Queste sono captions create a mano parola per parola";
    var words = text.split(/\s+/);
    var perPhrase = opts.wordsPerPhrase || 3;
    var secWord = opts.secPerWord || 0.42;
    var phrases = [];
    for (i = 0; i < words.length; i += perPhrase) phrases.push(words.slice(i, i + perPhrase));
    var dur = Math.max(2, words.length * secWord + 0.6);
    var comp = msNewComp("Captions_" + (vertical ? "1080x1920" : "1920x1080"), W, H, dur);
    msBg(comp, [0.09, 0.09, 0.12], "Sfondo_Captions");
    var cy = vertical ? H * 0.68 : H * 0.82;
    var wordLayers = 0;
    var tCursor = 0.15;
    for (var p = 0; p < phrases.length; p++) {
        var phrase = phrases[p];
        var phraseDur = phrase.length * secWord;
        var charW = style.size * 0.54;
        var widths = [], total = 0;
        for (i = 0; i < phrase.length; i++) { widths.push(phrase[i].length * charW); total += widths[i] + charW * 0.7; }
        total -= charW * 0.7;
        if (style.bg) {
            var bgL = msRect(comp, "Caption_Pillola_" + (p + 1), W / 2, cy - style.size * 0.36,
                total + 90, style.size * 1.55, style.size * 0.5, style.bg, null, 0);
            bgL.inPoint = tCursor; bgL.outPoint = tCursor + phraseDur;
        }
        var x = W / 2 - total / 2;
        for (i = 0; i < phrase.length; i++) {
            var wl = msText(comp, phrase[i], x + widths[i] / 2, cy, style.size, style.color, style.bold);
            wl.name = "Caption_" + phrase[i];
            if (style.serif) {
                try {
                    var d = msTextDoc(wl).value; d.font = "DejaVuSerif-Bold";
                    msTextDoc(wl).setValue(d);
                } catch (e) {}
            }
            if (style.stroke) {
                try {
                    var d2 = msTextDoc(wl).value;
                    d2.applyStroke = true; d2.strokeColor = [0, 0, 0]; d2.strokeWidth = style.stroke;
                    msTextDoc(wl).setValue(d2);
                } catch (e2) {}
            }
            if (style.glow) {
                var gl = safeAddEffect(wl, ["Glow", "ADBE Glo2"]);
                if (gl) { safeSet(gl, ["Glow Radius", 3], 42); safeSet(gl, ["Glow Intensity", 4], 1.2); }
            }
            wl.inPoint = tCursor; wl.outPoint = tCursor + phraseDur;
            // parola attiva: colore highlight + pop al suo tempo
            var wt = tCursor + i * secWord;
            var op = msOp(wl);
            msKey(op, tCursor, 55); msKey(op, wt, 100);
            msKey(op, Math.min(wt + secWord, tCursor + phraseDur), 100);
            var scl = msScale(wl);
            msKey(scl, wt, [100, 100]);
            msKey(scl, wt + 0.09, [118, 118]);
            msKey(scl, wt + 0.22, [100, 100]);
            if (style.zoomBlur) {
                var bf = safeAddEffect(wl, ["Gaussian Blur", "ADBE Gaussian Blur 2"]);
                if (bf) {
                    var bp = safeProp(bf, ["Blurriness", 1]);
                    if (bp) { msKey(bp, tCursor, 18); msKey(bp, wt + 0.15, 0); }
                }
            }
            // copia highlight visibile solo durante la parola attiva
            var hl = msText(comp, phrase[i], x + widths[i] / 2, cy, style.size,
                style.highlight, style.bold);
            hl.name = "Caption_HL_" + phrase[i];
            hl.inPoint = wt; hl.outPoint = Math.min(wt + secWord, tCursor + phraseDur);
            var hs = msScale(hl);
            msKey(hs, wt, [118, 118]); msKey(hs, wt + 0.22, [100, 100]);
            x += widths[i] + charW * 0.7;
            wordLayers++;
        }
        tCursor += phraseDur;
    }
    try { comp.openInViewer(); } catch (e3) {}
    return { comp: comp.name, phrases: phrases.length, words: wordLayers, style: style.name, duration: dur };
};


// ---------------- 6. TRANSIZIONI ----------------
MS.TRANSITIONS = ["Whip", "Zoom", "Push", "Spin", "Warp", "Glitch", "Flicker", "Burn", "Blocks", "VHS", "Blur", "Shake"];
MS.createTransition = function (comp, opts) {
    opts = opts || {};
    var kind = opts.kind || "Zoom";
    var frames = opts.frames || 16;
    var fps = comp.frameRate || 30;
    var dur = frames / fps;
    var mid = (opts.midTime != null) ? opts.midTime : 1.6;
    var t0 = mid - dur / 2, t1 = mid + dur / 2;
    var W = comp.width, H = comp.height, cx = W / 2, cy = H / 2;
    var A, B;
    if (opts.layers && opts.layers.length >= 2) {
        A = opts.layers[0]; B = opts.layers[1];
    } else {
        A = comp.layers.addSolid([0.05, 0.35, 0.95], "Scena_A", W, H, 1.0);
        var ta = msText(comp, "SCENA A", cx, cy + 40, 150, [1, 1, 1], true); ta.name = "Testo_A";
        B = comp.layers.addSolid([0.95, 0.45, 0.08], "Scena_B", W, H, 1.0);
        var tb = msText(comp, "SCENA B", cx, cy + 40, 150, [1, 1, 1], true); tb.name = "Testo_B";
        // testo segue la scena (parent) cosi' la transizione muove tutto
        try { ta.parent = A; tb.parent = B; } catch (e) {}
        try {
            msPos(ta).setValue([cx, cy + 40]); msPos(tb).setValue([cx, cy + 40]);
        } catch (e2) {}
    }
    A.inPoint = 0; A.outPoint = t1 + 0.01;
    B.inPoint = t0; B.outPoint = Math.max(comp.duration, t1 + 1.2);
    var pa = msPos(A), pb = msPos(B), sa = msScale(A), sb = msScale(B);
    var oa = msOp(A), ob = msOp(B), ra = msRot(A), rb = msRot(B);
    var baseA = [cx, cy], baseB = [cx, cy];
    function jitter(prop, base, amp, axis) {
        var steps = Math.max(4, frames);
        for (var i = 0; i <= steps; i++) {
            var f = i / steps;
            var a = amp * Math.sin(f * Math.PI) * ((i % 2 === 0) ? 1 : -1);
            var v = [base[0], base[1]];
            v[axis] += a;
            msKey(prop, t0 + dur * f, v);
        }
    }
    if (kind === "Push") {
        msKey(pa, t0, baseA); msKey(pa, t1, [cx - W, cy]);
        msKey(pb, t0, [cx + W, cy]); msKey(pb, t1, baseB);
    } else if (kind === "Whip") {
        msKey(pa, t0, baseA); msKey(pa, mid, [cx - W * 0.9, cy]);
        msKey(pb, mid, [cx + W * 0.9, cy]); msKey(pb, t1, baseB);
        var db = safeAddEffect(B, ["Directional Blur", "ADBE Motion Blur"]);
        if (db) { safeSet(db, ["Direction", 1], 90); var bl = safeProp(db, ["Blur Length", 2]); if (bl) { msKey(bl, mid, 90); msKey(bl, t1, 0); } }
        var db2 = safeAddEffect(A, ["Directional Blur", "ADBE Motion Blur"]);
        if (db2) { safeSet(db2, ["Direction", 1], 90); var bl2 = safeProp(db2, ["Blur Length", 2]); if (bl2) { msKey(bl2, t0, 0); msKey(bl2, mid, 90); } }
    } else if (kind === "Zoom") {
        msKey(sa, t0, [100, 100]); msKey(sa, t1, [320, 320]);
        msKey(oa, mid, 100); msKey(oa, t1, 0);
        msKey(sb, t0, [40, 40]); msKey(sb, t1, [100, 100]);
        msKey(ob, t0, 0); msKey(ob, mid, 100);
        var zb = safeAddEffect(B, ["Gaussian Blur", "ADBE Gaussian Blur 2"]);
        if (zb) { var zp = safeProp(zb, ["Blurriness", 1]); if (zp) { msKey(zp, t0, 40); msKey(zp, t1, 0); } }
    } else if (kind === "Spin") {
        msKey(ra, t0, 0); msKey(ra, t1, 180); msKey(sa, t0, [100, 100]); msKey(sa, t1, [160, 160]);
        msKey(oa, mid, 100); msKey(oa, t1, 0);
        msKey(rb, t0, -180); msKey(rb, t1, 0); msKey(sb, t0, [50, 50]); msKey(sb, t1, [100, 100]);
        msKey(ob, t0, 0); msKey(ob, mid, 100);
    } else if (kind === "Warp") {
        var wf = safeAddEffect(A, ["Warp", "ADBE BEZMESH", "ADBE Warp"]);
        if (wf) { safeSet(wf, ["Warp Style", 1], 2); var bend = safeProp(wf, ["Bend", 3]); if (bend) { msKey(bend, t0, 0); msKey(bend, t1, 85); } }
        msKey(oa, mid, 100); msKey(oa, t1, 0);
        var wf2 = safeAddEffect(B, ["Warp", "ADBE BEZMESH", "ADBE Warp"]);
        if (wf2) { safeSet(wf2, ["Warp Style", 1], 2); var bend2 = safeProp(wf2, ["Bend", 3]); if (bend2) { msKey(bend2, t0, -85); msKey(bend2, t1, 0); } }
        msKey(ob, t0, 0); msKey(ob, mid, 100);
    } else if (kind === "Glitch" || kind === "VHS") {
        jitter(pb, baseB, kind === "Glitch" ? 90 : 45, 0);
        msKey(ob, t0, 0); msKey(ob, t0 + dur * 0.25, 100);
        msKey(oa, t0, 100); msKey(oa, t1, 0);
        var off = safeAddEffect(B, ["Offset", "ADBE Offset"]);
        if (off) { var op2 = safeProp(off, ["Shift Center To", 1]); if (op2) { msKey(op2, t0, [cx + 120, cy]); msKey(op2, mid, [cx - 80, cy + 30]); msKey(op2, t1, [cx, cy]); } }
        var nz = safeAddEffect(B, ["Noise", "ADBE Noise"]);
        if (nz) { var np = safeProp(nz, ["Amount of Noise", 1]); if (np) { msKey(np, t0, 55); msKey(np, t1, 0); } }
        if (kind === "VHS") {
            var bar = comp.layers.addSolid([1, 1, 1], "VHS_Barra_Tracking", W, 46, 1.0);
            safeSet(msTr(bar), ["ADBE Opacity", "Opacity"], 35);
            var bp2 = msPos(bar);
            msKey(bp2, t0, [cx, H * 0.15]); msKey(bp2, t1, [cx, H * 0.9]);
            bar.inPoint = t0; bar.outPoint = t1;
        }
    } else if (kind === "Flicker") {
        var stepsF = frames;
        for (var fi = 0; fi <= stepsF; fi++) {
            var ff = fi / stepsF;
            msKey(ob, t0 + dur * ff, (fi % 2 === 0) ? 100 : 8);
            msKey(oa, t0 + dur * ff, (fi % 2 === 0) ? 8 : 100);
        }
        msKey(ob, t1 + 0.01, 100);
    } else if (kind === "Burn") {
        var fire = comp.layers.addSolid([1.0, 0.45, 0.08], "Burn_Fuoco", W, H, 1.0);
        try { fire.blendingMode = BlendingMode.ADD; } catch (e3) {}
        var fo = msOp(fire);
        msKey(fo, t0, 0); msKey(fo, mid, 52); msKey(fo, t1, 0);
        fire.inPoint = t0; fire.outPoint = t1;
        var gl = safeAddEffect(A, ["Glow", "ADBE Glo2"]);
        if (gl) { var gr = safeProp(gl, ["Glow Radius", 3]); if (gr) { msKey(gr, t0, 0); msKey(gr, mid, 160); } }
        msKey(oa, mid, 100); msKey(oa, t1, 0);
        msKey(ob, t0, 0); msKey(ob, mid, 100);
    } else if (kind === "Blocks") {
        var bd = safeAddEffect(B, ["Block Dissolve", "ADBE Block Dissolve"]);
        if (bd) {
            safeSet(bd, ["Block Width", 2], 90); safeSet(bd, ["Block Height", 3], 90);
            var tc = safeProp(bd, ["Transition Completion", 1]);
            if (tc) { msKey(tc, t0, 100); msKey(tc, t1, 0); }
        }
        var mo = safeAddEffect(A, ["Mosaic", "ADBE Mosaic"]);
        if (mo) { var hb = safeProp(mo, ["Horizontal Blocks", 1]); if (hb) { msKey(hb, t0, 220); msKey(hb, t1, 14); } }
        msKey(oa, t1 - dur * 0.2, 100); msKey(oa, t1, 0);
    } else if (kind === "Blur") {
        var ba = safeAddEffect(A, ["Gaussian Blur", "ADBE Gaussian Blur 2"]);
        if (ba) { var bpa = safeProp(ba, ["Blurriness", 1]); if (bpa) { msKey(bpa, t0, 0); msKey(bpa, t1, 65); } }
        var bb3 = safeAddEffect(B, ["Gaussian Blur", "ADBE Gaussian Blur 2"]);
        if (bb3) { var bpb = safeProp(bb3, ["Blurriness", 1]); if (bpb) { msKey(bpb, t0, 65); msKey(bpb, t1, 0); } }
        msKey(oa, mid, 100); msKey(oa, t1, 0);
        msKey(ob, t0, 0); msKey(ob, mid, 100);
    } else if (kind === "Shake") {
        jitter(pa, baseA, 55, 1);
        jitter(pb, baseB, 55, 0);
        msKey(oa, mid, 100); msKey(oa, t1, 0);
        msKey(ob, t0, 0); msKey(ob, mid, 100);
    }
    return { kind: kind, mid: mid, duration: dur, layerA: A.name, layerB: B.name };
};

// ---------------- 7. PROGETTI / LIBRERIA ----------------
MS.PROJECTS = [
    { id: "01", name: "Contorno Luminoso", meta: "1920x1080 - 6s - template", builder: "buildTemplate01" },
    { id: "02", name: "Testo Scramble", meta: "1920x1080 - 4s - template", builder: "buildTemplate02" },
    { id: "03", name: "Griglia Circolare", meta: "1920x1080 - 4s - template", builder: "buildTemplate03" },
    { id: "04", name: "Anello Pixel Click", meta: "1920x1080 - 3s - template", builder: "buildTemplate04" },
    { id: "05", name: "Raggi Fisheye", meta: "1920x1080 - 5s - template", builder: "buildTemplate05" },
    { id: "contatore", name: "Contatore Numerico", meta: "1920x1080 - 3s - demo", builder: "demo" },
    { id: "grafico", name: "Grafico a Barre", meta: "1920x1080 - 4s - demo", builder: "demo" },
    { id: "lista", name: "Lista Animata", meta: "1920x1080 - 4s - demo", builder: "demo" },
    { id: "frase", name: "Frase Impatto", meta: "1080x1920 - 3s - demo", builder: "demo" }
];
MS.buildProjectDemo = function (kind) {
    var i;
    if (kind === "contatore") {
        var c = msNewComp("Demo_Contatore", 1920, 1080, 3);
        msBg(c, [0.07, 0.07, 0.09], "Sfondo");
        msText(c, "ISCRITTI", 960, 360, 64, [0.6, 0.6, 0.65], true);
        var num = msText(c, "0", 960, 640, 260, [1, 1, 1], true);
        num.name = "Contatore";
        var steps = 24;
        for (i = 0; i <= steps; i++) {
            var f = i / steps;
            var v = Math.round(125000 * (1 - Math.pow(1 - f, 3)));
            var d = msTextDoc(num).value;
            d.text = "" + v;
            try { msTextDoc(num).setValueAtTime(0.2 + f * 1.8, d); } catch (e) {}
        }
        msText(c, "+125.000", 960, 800, 72, [0.19, 0.82, 0.35], true);
        return c.name;
    }
    if (kind === "grafico") {
        var c2 = msNewComp("Demo_Grafico_Barre", 1920, 1080, 4);
        msBg(c2, [0.07, 0.07, 0.09], "Sfondo");
        msText(c2, "CRESCITA 2026", 960, 180, 76, [1, 1, 1], true);
        var vals = [35, 52, 44, 71, 88, 100];
        var cols = [[0.04, 0.52, 1, 1], [0.19, 0.82, 0.35, 1], [1, 0.8, 0.1, 1],
                    [1, 0.45, 0.1, 1], [0.85, 0.3, 0.9, 1], [0.1, 0.85, 0.9, 1]];
        for (i = 0; i < vals.length; i++) {
            var h = vals[i] * 6.2;
            var bar = msRect(c2, "Barra_" + (i + 1), 420 + i * 220, 900 - h / 2, 150, h, 18, cols[i], null, 0);
            var bs = msScale(bar);
            msKey(bs, 0.3 + i * 0.14, [100, 0]);
            msKey(bs, 1.1 + i * 0.14, [100, 100]);
            msText(c2, vals[i] + "%", 420 + i * 220, 880 - h, 48, [1, 1, 1], true);
        }
        return c2.name;
    }
    if (kind === "lista") {
        var c3 = msNewComp("Demo_Lista", 1920, 1080, 4);
        msBg(c3, [0.07, 0.07, 0.09], "Sfondo");
        msText(c3, "COSA HO IMPARATO", 960, 200, 80, [1, 1, 1], true);
        var items = ["Montaggio veloce", "Motion graphics", "Audio pulito", "Titoli leggibili"];
        var rows = [];
        for (i = 0; i < items.length; i++) {
            var y = 380 + i * 160;
            rows.push(msRect(c3, "Riga_" + (i + 1), 960, y, 1100, 120, 28, [0.17, 0.17, 0.19, 1], null, 0));
            rows.push(msIcon(c3, "check", 500, y, 56, [0.19, 0.82, 0.35, 1]));
            rows.push(msText(c3, items[i], 580, y + 20, 56, [1, 1, 1], true, "left"));
        }
        MS.applyMotion(c3, rows, { kind: "Slide", direction: "Sinistra", frames: 18, intensity: 45, stagger: 3, startTime: 0.3 });
        return c3.name;
    }
    // frase impatto verticale
    var c4 = msNewComp("Demo_Frase_Impatto", 1080, 1920, 3);
    msBg(c4, [0.05, 0.05, 0.08], "Sfondo");
    var lines = ["NON", "MOLLARE", "MAI"];
    var lineLayers = [];
    for (i = 0; i < lines.length; i++) {
        var lt = msText(c4, lines[i], 540, 760 + i * 240, i === 1 ? 190 : 150,
            i === 1 ? [1.0, 0.85, 0.1] : [1, 1, 1], true);
        lineLayers.push(lt);
    }
    MS.applyMotion(c4, lineLayers, { kind: "Pop", bounceKind: "Pop", frames: 16, intensity: 70, stagger: 5, startTime: 0.2 });
    return c4.name;
};

// ---------------- 8. PARALLASSE ----------------
MS.PARALLAX_MODES = ["Push In", "Pull Out", "Pan", "Float", "Orbit"];
MS.applyParallax = function (comp, layers, opts) {
    opts = opts || {};
    var mode = opts.mode || "Push In";
    var intensity = (opts.intensity == null) ? 50 : opts.intensity;
    var seconds = opts.seconds || 4;
    var t0 = (opts.startTime != null) ? opts.startTime : comp.time;
    var cx = comp.width / 2, cy = comp.height / 2;
    var used3D = false;
    var cam = null;
    if (mode !== "Float") {
        try {
            cam = comp.layers.addCamera("MS_Camera_Parallasse", [cx, cy]);
            used3D = true;
        } catch (e) { cam = null; }
    }
    for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        var depth = (opts.depths && opts.depths[i] != null) ? opts.depths[i] : (i + 1) / Math.max(1, layers.length);
        // bordi protetti: scala extra proporzionale a profondita' e intensita'
        var protect = 100 + intensity * 0.45 * (1 - depth * 0.5);
        var scl = msScale(layer);
        var base = scl.value;
        if (used3D) {
            try {
                layer.threeDLayer = true;
                // scala a 3 componenti: con 2, EffectCraft azzera la Z e il layer sparisce
                if (!scl.numKeys) scl.setValue([base[0] * protect / 100, base[1] * protect / 100, 100]);
                var p = msPos(layer).value;
                msPos(layer).setValue([p[0], p[1], depth * intensity * 14]); // +Z = piu' lontano dalla camera
            } catch (e2) {}
        } else {
            if (!scl.numKeys) scl.setValue([base[0] * protect / 100, base[1] * protect / 100]);
            // 2.5D onesto: scala/posizione differenziate per piano
            var pos = msPos(layer);
            var bp = pos.value;
            var amp = intensity * (1.1 - depth);
            if (mode === "Float") {
                for (var s = 0; s <= 8; s++) {
                    var f = s / 8;
                    msKey(pos, t0 + seconds * f,
                        [bp[0] + Math.sin(f * Math.PI * 2 + i) * amp * 0.7,
                         bp[1] + Math.cos(f * Math.PI * 2 + i * 1.3) * amp * 0.45]);
                }
            } else {
                msKey(pos, t0, bp);
                msKey(pos, t0 + seconds, [bp[0] + amp * 1.6, bp[1]]);
            }
            var sc2 = msScale(layer);
            var bs2 = sc2.value;
            msKey(sc2, t0, bs2);
            msKey(sc2, t0 + seconds, [bs2[0] * (1 + intensity / 420 * (1 - depth * 0.6)),
                                      bs2[1] * (1 + intensity / 420 * (1 - depth * 0.6))]);
        }
    }
    if (used3D && cam) {
        var cp = msPos(cam);
        var zBase = -1550;
        if (mode === "Push In") { msKey(cp, t0, [cx, cy, zBase]); msKey(cp, t0 + seconds, [cx, cy, zBase + intensity * 9]); }
        else if (mode === "Pull Out") { msKey(cp, t0, [cx, cy, zBase + intensity * 9]); msKey(cp, t0 + seconds, [cx, cy, zBase]); }
        else if (mode === "Pan") { msKey(cp, t0, [cx - intensity * 4, cy, zBase]); msKey(cp, t0 + seconds, [cx + intensity * 4, cy, zBase]); }
        else if (mode === "Orbit") {
            for (var s2 = 0; s2 <= 8; s2++) {
                var a = (s2 / 8 - 0.5) * intensity / 55;
                msKey(cp, t0 + seconds * s2 / 8,
                    [cx + Math.sin(a) * 1500, cy, zBase + (1 - Math.cos(a)) * 1500]);
            }
        }
        try {
            var poi = safeProp(msTr(cam), ["ADBE Point of Interest", "Point of Interest"]);
            if (poi) poi.setValue([cx, cy, 0]);
        } catch (e3) {}
    }
    return { mode: mode, method: used3D ? "camera 3D" : "2.5D scala/posizione", layers: layers.length };
};


// ---------------- 9. SUONI ----------------
MS.SFX_LIBRARY = [
    { name: "whoosh", file: "whoosh.wav", use: "transizioni, slide" },
    { name: "pop", file: "pop.wav", use: "pop, box, titoli" },
    { name: "click", file: "click.wav", use: "click, UI" },
    { name: "ding", file: "ding.wav", use: "successo, rating" },
    { name: "thump", file: "thump.wav", use: "impatto, bounce" },
    { name: "shimmer", file: "shimmer.wav", use: "glow, reveal" }
];
MS.proposeSfx = function (comp) {
    var out = [];
    function suggest(kind) {
        if (kind === "marker") return "ding";
        if (kind === "Posizione") return "whoosh";
        if (kind === "Scala") return "pop";
        if (kind === "Rotazione") return "whoosh";
        return "click";
    }
    try {
        var cm = comp.markerProperty;
        if (cm) for (var i = 1; i <= cm.numKeys; i++)
            out.push({ time: cm.keyTime(i), layer: "(comp)", type: "marker", sfx: suggest("marker") });
    } catch (e) {}
    for (var li = 1; li <= comp.numLayers; li++) {
        var layer = comp.layer(li);
        try {
            var mk = layer.property("Marker");
            if (mk) for (var m = 1; m <= mk.numKeys; m++)
                out.push({ time: mk.keyTime(m), layer: layer.name, type: "marker", sfx: suggest("marker") });
        } catch (e2) {}
        var props = msVelocityProps(layer, null);
        for (var pi = 0; pi < props.length; pi++) {
            var prop = props[pi][1];
            if (prop.numKeys >= 1) {
                out.push({ time: prop.keyTime(1), layer: layer.name, type: props[pi][0], sfx: suggest(props[pi][0]) });
            }
        }
    }
    out.sort(function (a, b) { return a.time - b.time; });
    // dedup stesso tempo+layer
    var dedup = [];
    for (var d = 0; d < out.length; d++) {
        var prev = dedup[dedup.length - 1];
        if (!prev || Math.abs(prev.time - out[d].time) > 0.02 || prev.layer !== out[d].layer)
            dedup.push(out[d]);
    }
    return dedup;
};
MS.insertSfx = function (comp, sfxName, time) {
    var entry = null;
    for (var i = 0; i < MS.SFX_LIBRARY.length; i++)
        if (MS.SFX_LIBRARY[i].name === sfxName) entry = MS.SFX_LIBRARY[i];
    if (!entry) entry = MS.SFX_LIBRARY[0];
    var path = defaultAssetPath("sfx/" + entry.file);
    var item = app.project.importFile(new ImportOptions(new File(path)));
    var layer = comp.layers.add(item);
    layer.name = "SFX_" + entry.name;
    layer.startTime = (time != null) ? time : comp.time;
    return { layer: layer.name, time: layer.startTime, file: entry.file };
};

// ---------------- 10. EDIT KIT ----------------
MS.LABEL_COLORS = ["Rosso", "Giallo", "Aqua", "Rosa", "Lavanda", "Pesca", "Verde"];
MS.editCreate = function (comp, kind, opts) {
    opts = opts || {};
    var cx = comp.width / 2, cy = comp.height / 2;
    var layer = null;
    if (kind === "Testo") layer = msText(comp, opts.text || "Nuovo testo", cx, cy, 90, [1, 1, 1], true);
    else if (kind === "Solido") layer = comp.layers.addSolid(opts.color || [0.04, 0.52, 1], "Solido_MS", comp.width, comp.height, 1.0);
    else if (kind === "Adjustment") {
        layer = comp.layers.addSolid([1, 1, 1], "Adjustment_MS", comp.width, comp.height, 1.0);
        try { layer.adjustmentLayer = true; } catch (e) {}
    } else if (kind === "Null Parent") {
        var sel = msSel(comp, false);
        layer = comp.layers.addNull();
        layer.name = "Null_Parent_MS";
        safeSet(msTr(layer), ["ADBE Position", "Position"], [cx, cy]);
        for (var i = 0; i < sel.length; i++) {
            if (sel[i] !== layer) { try { sel[i].parent = layer; } catch (e2) {} }
        }
    } else if (kind === "Forma Rettangolo") layer = msRect(comp, "Forma_Rettangolo", cx, cy, 520, 320, 36, [0.04, 0.52, 1, 1], null, 0);
    else if (kind === "Forma Cerchio") layer = msEllipse(comp, "Forma_Cerchio", cx, cy, 380, 380, [0.19, 0.82, 0.35, 1], null, 0);
    else if (kind === "Forma Stella") layer = msIcon(comp, "stella", cx, cy, 380, [1.0, 0.8, 0.1, 1]);
    if (layer && opts.label) { try { layer.label = opts.label; } catch (e3) {} }
    return layer;
};
MS.setLabel = function (layers, labelIdx) {
    var n = 0;
    for (var i = 0; i < layers.length; i++) {
        try { layers[i].label = labelIdx; n++; } catch (e) {}
    }
    return n;
};
MS.precomposeSelected = function (comp, name) {
    var sel = msSel(comp, false);
    if (sel.length === 0) return null;
    var indices = [];
    for (var i = 0; i < sel.length; i++) indices.push(sel[i].index);
    var pre = comp.layers.precompose(indices, name || "Precomp_MS", true);
    return pre ? pre.name : null;
};
MS.sequenceLayers = function (comp, layers, gapFrames, overlap) {
    var fps = comp.frameRate || 30;
    var gap = (gapFrames || 0) / fps;
    var sorted = layers.slice(0);
    sorted.sort(function (a, b) { return a.inPoint - b.inPoint; });
    var cursor = sorted.length ? sorted[0].inPoint : 0;
    for (var i = 0; i < sorted.length; i++) {
        var layer = sorted[i];
        var dur = layer.outPoint - layer.inPoint;
        var delta = cursor - layer.inPoint;
        layer.startTime += delta;
        cursor = layer.inPoint + dur + (overlap ? -Math.abs(gap) : gap);
    }
    return sorted.length;
};
MS.fitFill = function (comp, layers, mode) {
    // Fit: intero dentro la comp. Fill: copre la comp (ritaglio).
    var n = 0;
    for (var i = 0; i < layers.length; i++) {
        try {
            var rect = layers[i].sourceRectAtTime(0, false);
            var sx = comp.width / rect.width, sy = comp.height / rect.height;
            var s = (mode === "Fill") ? Math.max(sx, sy) : Math.min(sx, sy);
            msScale(layers[i]).setValue([s * 100, s * 100]);
            msPos(layers[i]).setValue([comp.width / 2, comp.height / 2]);
            n++;
        } catch (e) {}
    }
    return n;
};
MS.reverseOrder = function (comp, layers) {
    var sorted = layers.slice(0);
    sorted.sort(function (a, b) { return a.index - b.index; });
    for (var i = 0; i < sorted.length; i++) {
        try { sorted[i].moveToEnd(); } catch (e) {}
    }
    return sorted.length;
};
MS.smartRename = function (layers, prefix) {
    for (var i = 0; i < layers.length; i++) {
        var num = (i + 1 < 10 ? "0" : "") + (i + 1);
        try { layers[i].name = (prefix || "Layer") + "_" + num; } catch (e) {}
    }
    return layers.length;
};
var msCopiedStyle = null;
MS.copyStyle = function (layer) {
    var style = { label: 0, opacity: 100, effects: [], text: null };
    try { style.label = layer.label; } catch (e) {}
    try { style.opacity = msOp(layer).value; } catch (e2) {}
    try {
        var fx = layer.property("ADBE Effect Parade");
        if (fx) for (var i = 1; i <= fx.numProperties; i++) style.effects.push(fx.property(i).matchName);
    } catch (e3) {}
    try {
        var doc = msTextDoc(layer).value;
        style.text = { fontSize: doc.fontSize, fillColor: doc.fillColor, font: doc.font };
    } catch (e4) {}
    msCopiedStyle = style;
    return style;
};
MS.pasteStyle = function (layers) {
    if (!msCopiedStyle) return 0;
    var n = 0;
    for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        try { layer.label = msCopiedStyle.label; } catch (e) {}
        try { if (!msOp(layer).numKeys) msOp(layer).setValue(msCopiedStyle.opacity); } catch (e2) {}
        for (var f = 0; f < msCopiedStyle.effects.length; f++) {
            try { layer.property("ADBE Effect Parade").addProperty(msCopiedStyle.effects[f]); } catch (e3) {}
        }
        if (msCopiedStyle.text) {
            try {
                var doc = msTextDoc(layer).value;
                doc.fontSize = msCopiedStyle.text.fontSize;
                doc.fillColor = msCopiedStyle.text.fillColor;
                try { doc.font = msCopiedStyle.text.font; } catch (e4) {}
                msTextDoc(layer).setValue(doc);
            } catch (e5) {}
        }
        n++;
    }
    return n;
};

// ---------------- 11. BEAT MARKER ----------------
MS.markerTimes = function (comp) {
    var times = [];
    try {
        var cm = comp.markerProperty;
        if (cm) for (var i = 1; i <= cm.numKeys; i++) times.push(cm.keyTime(i));
    } catch (e) {}
    if (times.length === 0) {
        for (var li = 1; li <= comp.numLayers; li++) {
            try {
                var mk = comp.layer(li).property("Marker");
                if (mk) for (var m = 1; m <= mk.numKeys; m++) times.push(mk.keyTime(m));
            } catch (e2) {}
        }
    }
    times.sort(function (a, b) { return a - b; });
    return times;
};
MS.addBeatMarkers = function (comp, bpm, count) {
    var step = 60 / (bpm || 120);
    var n = count || 8;
    for (var i = 0; i < n; i++) {
        try { comp.markerProperty.setValueAtTime(i * step, new MarkerValue("Beat " + (i + 1))); } catch (e) {}
    }
    return MS.markerTimes(comp).length;
};
MS.snapToMarkers = function (comp, layers) {
    var times = MS.markerTimes(comp);
    if (times.length === 0) return 0;
    var n = 0;
    for (var i = 0; i < layers.length; i++) {
        var best = times[0], bestD = 1e9;
        for (var j = 0; j < times.length; j++) {
            var d = Math.abs(times[j] - layers[i].inPoint);
            if (d < bestD) { bestD = d; best = times[j]; }
        }
        layers[i].startTime += best - layers[i].inPoint;
        n++;
    }
    return n;
};
MS.sequenceOnMarkers = function (comp, layers) {
    var times = MS.markerTimes(comp);
    var sorted = layers.slice(0);
    sorted.sort(function (a, b) { return a.inPoint - b.inPoint; });
    var n = 0;
    for (var i = 0; i < sorted.length && i < times.length; i++) {
        sorted[i].startTime += times[i] - sorted[i].inPoint;
        n++;
    }
    return n;
};
MS.cutAtMarkers = function (comp, layers) {
    var times = MS.markerTimes(comp);
    var cuts = 0;
    for (var li = 0; li < layers.length; li++) {
        var layer = layers[li];
        var inside = [];
        for (var j = 0; j < times.length; j++)
            if (times[j] > layer.inPoint + 0.01 && times[j] < layer.outPoint - 0.01) inside.push(times[j]);
        var current = layer;
        for (var c = 0; c < inside.length; c++) {
            try {
                var dup = current.duplicate();
                dup.name = layer.name + "_taglio" + (c + 1);
                current.outPoint = inside[c];
                dup.inPoint = inside[c];
                current = dup;
                cuts++;
            } catch (e) {}
        }
    }
    return cuts;
};

// ---------------- 12. PRESET ----------------
function msStringify(obj) {
    if (typeof JSON !== "undefined" && JSON.stringify) return JSON.stringify(obj);
    return "" + obj;
}
function msParse(str) {
    if (typeof JSON !== "undefined" && JSON.parse) return JSON.parse(str);
    return null;
}
MS.presetStore = {};
MS.savePreset = function (name, layer) {
    var style = MS.copyStyle(layer);
    var preset = { name: name, style: style };
    MS.presetStore[name] = preset;
    try {
        var names = [];
        for (var k in MS.presetStore) names.push(k);
        app.settings.saveSetting("MotionStudio", "presetNames", names.join("|"));
        app.settings.saveSetting("MotionStudio", "preset_" + name, msStringify(preset));
    } catch (e) {}
    return preset;
};
MS.loadPreset = function (name) {
    if (MS.presetStore[name]) return MS.presetStore[name];
    try {
        var raw = app.settings.getSetting("MotionStudio", "preset_" + name);
        if (raw) { MS.presetStore[name] = msParse(raw); return MS.presetStore[name]; }
    } catch (e) {}
    return null;
};
MS.presetNames = function () {
    var names = [];
    for (var k in MS.presetStore) names.push(k);
    try {
        var raw = app.settings.getSetting("MotionStudio", "presetNames");
        if (raw) {
            var parts = raw.split("|");
            for (var i = 0; i < parts.length; i++)
                if (parts[i] && names.join("|").indexOf(parts[i]) < 0) names.push(parts[i]);
        }
    } catch (e) {}
    return names;
};
MS.applyPreset = function (name, layers) {
    var preset = MS.loadPreset(name);
    if (!preset) return 0;
    msCopiedStyle = preset.style;
    return MS.pasteStyle(layers);
};
MS.exportPresetsJSON = function () { return msStringify(MS.presetStore); };
MS.importPresetsJSON = function (str) {
    var obj = msParse(str);
    if (!obj) return 0;
    var n = 0;
    for (var k in obj) { MS.presetStore[k] = obj[k]; n++; }
    return n;
};
MS.presetThumbnail = function (comp, layers, outPath) {
    // Isola i layer selezionati (solo), salva un fotogramma, ripristina.
    var prev = [];
    for (var i = 1; i <= comp.numLayers; i++) {
        var l = comp.layer(i);
        prev.push(l.solo);
        var isSel = false;
        for (var j = 0; j < layers.length; j++) if (layers[j] === l) isSel = true;
        try { l.solo = isSel; } catch (e) {}
    }
    var ok = false, err = null;
    try {
        comp.saveFrameToPng(comp.time, new File(outPath));
        ok = true;
    } catch (e2) { err = e2.toString(); }
    for (var r = 1; r <= comp.numLayers; r++) {
        try { comp.layer(r).solo = prev[r - 1]; } catch (e3) {}
    }
    return { ok: ok, error: err, path: outPath };
};

// ---------------- 13. UTILS ----------------
MS.organizeProject = function () {
    var folders = {};
    var names = ["Comps_MS", "Solidi_MS", "Immagini_MS", "Audio_MS", "Precomp_MS"];
    for (var i = 0; i < names.length; i++) {
        var found = null;
        for (var j = 1; j <= app.project.numItems; j++) {
            var it = app.project.item(j);
            if (it && it.name === names[i] && it instanceof FolderItem) found = it;
        }
        folders[names[i]] = found || app.project.items.addFolder(names[i]);
    }
    var moved = 0;
    for (var k = 1; k <= app.project.numItems; k++) {
        var item = app.project.item(k);
        if (!item || item instanceof FolderItem) continue;
        var target = null;
        try {
            if (item instanceof CompItem) target = folders["Comps_MS"];
            else if (item.hasAudio && !item.hasVideo) target = folders["Audio_MS"];
            else if (item.mainSource && item.mainSource instanceof SolidSource) target = folders["Solidi_MS"];
            else if (item.hasVideo) target = folders["Immagini_MS"];
        } catch (e) {}
        if (target) {
            try { item.parentFolder = target; moved++; } catch (e2) {}
        }
    }
    return { folders: names.length, moved: moved };
};
MS.exportFrames = function (comp, folderPath, fps) {
    // Sequenza PNG via saveFrameToPng: poi ffmpeg -> MP4/GIF (nota nel pannello).
    // Richiede "Allow Scripts to Write Files" attivo.
    var folder = new Folder(folderPath);
    if (!folder.exists) folder.create();
    var step = 1 / (fps || 30);
    var n = 0;
    for (var t = 0; t < comp.duration; t += step) {
        var num = n < 10 ? "000" + n : (n < 100 ? "00" + n : (n < 1000 ? "0" + n : "" + n));
        comp.saveFrameToPng(t, new File(folderPath + "/frame_" + num + ".png"));
        n++;
    }
    return { frames: n, folder: folderPath,
        note: "ffmpeg -framerate 30 -i frame_%04d.png -c:v libx264 out.mp4 (o palettegen per GIF)" };
};
MS.RENDER_NOTE = "Render MP4/GIF: esporta la sequenza PNG (saveFrameToPng) e converti con ffmpeg. " +
    "In EffectCraft puoi anche usare Render Queue / CLI render --format h264|gif.";

function MSFX_LIB() {
    var PI = Math.PI;
    function cl(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    function o3(t) { return 1 - Math.pow(1 - t, 3); }
    function o4(t) { return 1 - Math.pow(1 - t, 4); }
    function o5(t) { return 1 - Math.pow(1 - t, 5); }
    function ex(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }
    function i3(t) { return t * t * t; }
    function io(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function back(t, s) { if (s == null) s = 1.70158; var u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; }
    function elas(t) {
        if (t <= 0) return 0; if (t >= 1) return 1;
        return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * PI) / 3) + 1;
    }
    function bnc(t) {
        var n = 7.5625, d = 2.75;
        if (t < 1 / d) return n * t * t;
        if (t < 2 / d) { t -= 1.5 / d; return n * t * t + 0.75; }
        if (t < 2.5 / d) { t -= 2.25 / d; return n * t * t + 0.9375; }
        t -= 2.625 / d; return n * t * t + 0.984375;
    }
    /* pseudo-casuale deterministico (stesso risultato in browser e in EffectCraft) */
    function rnd(a, b) {
        var s = Math.abs(Math.floor(a * 7919 + b * 104729 + 13)) % 233280;
        s = (s * 9301 + 49297) % 233280; s = (s * 9301 + 49297) % 233280;
        return s / 233280;
    }
    /* curve di easing per nome (preset o scelta utente) */
    function ease(name, t) {
        if (!name || name === "lin") return t;
        if (name.substring(0, 5) === "back:") return back(t, parseFloat(name.substring(5)));
        if (name === "back") return back(t, 1.70158);
        if (name === "o3") return o3(t); if (name === "o4") return o4(t); if (name === "o5") return o5(t);
        if (name === "ex") return ex(t); if (name === "io") return io(t); if (name === "i3") return i3(t);
        if (name === "elas") return elas(t); if (name === "bnc") return bnc(t);
        return o3(t);
    }
    var NEON = [1.0, 0.18, 0.58], ACC = [0.04, 0.52, 1.0], YEL = [1.0, 0.84, 0.04];

    /* u: c=caratteri, w=parole, l=righe. st: ritardo tra unita' (s).
       ord: seq | rev | center | rand. d: moltiplicatore durata.
       loop: periodo (s) per i preset ciclici. k: preset a testo sorgente.
       fx: effetti di livello (glow, turb, mask). col: colore di arrivo.
       src: video della playlist da cui deriva (numero), 0 = preset originale. */
    var P = [
    /* ---------- 28 preset originali (corretti) ---------- */
    { n: "Fade Lettere", u: "c", src: 0, ea: "o3", f: function (c, o) { o.o = 100 * c.e; } },
    { n: "Fade Parole", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { o.o = 100 * c.e; } },
    { n: "Fade Linee", u: "l", st: 0.15, src: 0, ea: "o3", f: function (c, o) { o.o = 100 * c.e; } },
    { n: "Sale Lettere", u: "c", src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.y = (1 - e) * 0.75; o.o = 100 * e; } },
    { n: "Scende Lettere", u: "c", src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.y = -(1 - e) * 0.75; o.o = 100 * e; } },
    { n: "Slide Sinistra Parole", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.x = -(1 - e) * 1.8; o.o = 100 * e; } },
    { n: "Slide Destra Parole", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.x = (1 - e) * 1.8; o.o = 100 * e; } },
    { n: "Zoom Lettere", u: "c", src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.s = 100 * e; o.o = 100 * e; } },
    { n: "Zoom Parole", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.s = lerp(30, 100, e); o.o = 100 * e; } },
    { n: "Zoom Blur", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.s = lerp(160, 100, e); o.b = (1 - e) * 0.24; o.o = 100 * e; } },
    { n: "Blur In", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.b = (1 - e) * 0.3; o.o = 100 * e; } },
    { n: "Blur Lettere", u: "c", src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.b = (1 - e) * 0.18; o.o = 100 * e; } },
    { n: "Tracking Largo", u: "c", st: 0, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.x = c.cx * (1 - e) * 0.42; o.o = 100 * e; } },
    { n: "Tracking Stretto", u: "c", st: 0, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.x = -c.cx * (1 - e) * 0.3; o.o = 100 * e; } },
    { n: "Rotazione Lettere", u: "c", src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.r = (1 - e) * 65; o.y = (1 - e) * 0.5; o.o = 100 * e; } },
    { n: "Capovolta Parole", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.r = -(1 - e) * 32; o.y = (1 - e) * 0.58; o.sy = 100 * Math.max(0.05, Math.cos((1 - e) * PI / 2)); o.o = 100 * e; } },
    { n: "Skew Dinamico", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.k = (1 - e) * 38; o.x = -(1 - e) * 1.33; o.o = 100 * e; } },
    { n: "Colore Accento", u: "w", st: 0.15, col: ACC, src: 0, ea: "io", f: function (c, o) { o.c = c.e; } },
    { n: "Evidenzia Giallo", u: "w", st: 0.15, col: YEL, src: 0, ea: "io", f: function (c, o) { var e = c.e; o.c = e; o.s = 100 + 18 * back(e, 2.4) * (e > 0 ? 1 : 0); } },
    { n: "Rimbalzo Lettere", u: "c", src: 0, d: 1.6, ea: "bnc", f: function (c, o) { o.y = -(1 - c.e) * 1.2; o.o = 100 * cl(c.lt * 5, 0, 1); } },
    { n: "Elastico Parole", u: "w", st: 0.12, d: 1.8, src: 0, ea: "elas", f: function (c, o) { o.s = 100 * c.e; o.o = 100 * cl(c.lt * 6, 0, 1); } },
    { n: "Scramble", u: "c", k: "scr", src: 0 },
    { n: "Macchina da Scrivere", u: "c", k: "type", src: 0 },
    { n: "Caduta Lettere", u: "c", src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.y = -(1 - e) * 2.2; o.r = (1 - e) * 18; o.o = 100 * e; } },
    { n: "Onda Lettere", u: "c", st: 0.05, d: 1.4, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.y = (1 - e) * 0.46 - Math.sin(c.lt * PI) * 0.22; o.o = 100 * cl(c.lt * 3, 0, 1); } },
    { n: "Pop Parole", u: "w", st: 0.12, src: 0, ea: "back:2.6", f: function (c, o) { o.s = 100 * cl(c.e, 0, 2); o.o = 100 * cl(c.lt * 4, 0, 1); } },
    { n: "Sfuma Alto", u: "l", st: 0.15, src: 0, ea: "o3", f: function (c, o) { var e = c.e; o.y = (1 - e) * 0.58; o.b = (1 - e) * 0.12; o.o = 100 * e; } },
    { n: "Doppia Direzione", u: "w", st: 0.12, src: 0, ea: "o3", f: function (c, o) { var e = c.e, s = (c.i % 2) ? -1 : 1; o.x = s * (1 - e) * 1.5; o.y = -s * (1 - e) * 0.75; o.o = 100 * e; } },

    /* ---------- dalla playlist (numero = video della playlist) ---------- */
    { n: "Fluido Lettere", u: "c", st: 0.05, src: 1, ea: "ex", f: function (c, o) { var e = c.e; o.y = (1 - e) * 0.35; o.b = (1 - e) * 0.14; o.o = 100 * o3(c.lt); } },
    { n: "Flicker", u: "c", st: 0.06, ord: "rand", d: 1.4, src: 3, fx: { glow: 0.3 }, f: function (c, o) {
        if (c.lt <= 0) { o.o = 0; return; } if (c.lt >= 1) { o.o = 100; return; }
        var step = Math.floor(c.lt * 9); o.o = rnd(step, c.i + 3) > 0.45 + 0.4 * (1 - c.lt) ? 100 : 12; } },
    { n: "Reveal Fluido", u: "c", st: 0.04, src: 4, ea: "o5", f: function (c, o) { var e = c.e; o.x = -(1 - e) * 0.9; o.sx = 100 + (1 - e) * 70; o.b = (1 - e) * 0.2; o.o = 100 * o3(c.lt); } },
    { n: "Rimbalzo Overshoot", u: "c", st: 0.05, d: 1.3, src: 5, ea: "back:2.6", f: function (c, o) { o.y = (1 - c.e) * 0.9; o.o = 100 * cl(c.lt * 3, 0, 1); } },
    { n: "Parole Glow", u: "w", st: 0.16, src: 6, fx: { glow: 0.5 }, ea: "o4", f: function (c, o) { var e = c.e; o.y = (1 - e) * 0.3; o.b = (1 - e) * 0.25; o.o = 100 * e; } },
    { n: "Scala dal Basso", u: "c", st: 0.05, src: 7, ea: "back:2.2", f: function (c, o) { o.s = 100 * cl(c.e, 0, 2); o.o = 100 * cl(c.lt * 4, 0, 1); } },
    { n: "Rimbalzo Caduta", u: "c", st: 0.06, d: 1.6, src: 8, ea: "bnc", f: function (c, o) { o.y = -(1 - c.e) * 0.9; o.b = (1 - cl(c.lt * 2, 0, 1)) * 0.1; o.o = 100 * cl(c.lt * 4, 0, 1); } },
    { n: "Liquido (gocce)", u: "c", st: 0.05, d: 1.6, src: 9, approx: 1, ea: "elas", f: function (c, o) { var e = c.e; o.sy = 100 + (1 - e) * 180; o.y = -(1 - o3(c.lt)) * 0.4; o.o = 100 * cl(c.lt * 4, 0, 1); } },
    { n: "Fade In e Out", u: "c", st: 0.04, inout: 0.8, src: 10, ea: "o3", f: function (c, o) { o.o = 100 * c.e * (1 - i3(c.lt2)); o.y = (1 - o3(c.lt)) * 0.2 - i3(c.lt2) * 0.2; } },
    { n: "Cinematico Blur", u: "c", st: 0.07, ord: "rand", d: 1.8, src: 11, ea: "o3", f: function (c, o) { var e = c.e; o.b = (1 - e) * 0.3; o.o = 100 * e; o.x = c.cx * (1 - e) * 0.08; } },
    { n: "Rolling", u: "c", st: 0.04, src: 12, fx: { mask: "box" }, ea: "ex", f: function (c, o) { var e = c.e; o.y = (1 - e) * 1.1; } },
    { n: "Conto alla Rovescia", u: "c", k: "count", src: 13 },
    { n: "Su Tracciato", u: "c", st: 0.03, d: 2.2, src: 14, ea: "io", f: function (c, o) {
        var e = c.e, dx = -(1 - e) * 4, px = c.cx * 0.6 + dx;
        o.x = dx; o.y = Math.sin(px * 0.9) * 0.6 * (1 - e); o.r = Math.atan(Math.cos(px * 0.9) * 0.54) * 180 / PI * (1 - e); o.o = 100 * cl(c.lt * 3, 0, 1); } },
    { n: "Scrittura (approssimata)", u: "c", st: 0.07, d: 0.6, src: 15, approx: 1, ea: "o3", f: function (c, o) { var e = c.e; o.sx = 100 * Math.max(0.05, e); o.x = -(1 - e) * 0.25; o.o = 100 * cl(c.lt * 2, 0, 1); } },
    { n: "Pop Up Blur", u: "w", st: 0.14, src: 20, ea: "back:2", f: function (c, o) { o.s = 100 * cl(c.e, 0, 2); o.b = (1 - o3(c.lt)) * 0.25; o.o = 100 * cl(c.lt * 3, 0, 1); } },
    { n: "Reveal da Linea", u: "l", st: 0, d: 1.4, src: 21, fx: { mask: "left" }, ea: "o5", f: function (c, o) { o.x = -(1 - c.e) * 6; } },
    { n: "Onda Continua", u: "c", loop: 2, src: 22, f: function (c, o) { o.y = Math.sin(2 * PI * c.t / 2 + c.i * 0.55) * 0.16; } },
    { n: "Neon", u: "c", st: 0.06, ord: "rand", d: 1.3, col: NEON, src: 23, fx: { glow: 0.9 }, f: function (c, o) {
        o.c = 1; if (c.lt <= 0) { o.o = 0; return; } if (c.lt >= 1) { o.o = 100; return; }
        var step = Math.floor(c.lt * 8); o.o = rnd(step + 11, c.i) > 0.5 * (1 - c.lt) + 0.25 ? 100 : 20; } },
    { n: "Volo Attraverso (2D)", u: "l", st: 0, d: 1.8, src: 24, approx: 1, ea: "o4", f: function (c, o) { var e = c.e; o.s = lerp(900, 100, e); o.b = (1 - e) * 0.3; o.o = 100 * cl(c.lt * 2.5, 0, 1); } },
    { n: "Reveal dal Basso", u: "w", st: 0.1, src: 25, fx: { mask: "box" }, ea: "o4", f: function (c, o) { o.y = (1 - c.e) * 1.15; } },
    { n: "Slide Lettere Blur", u: "c", st: 0.04, src: 27, ea: "ex", f: function (c, o) { var e = c.e; o.x = (1 - e) * 1.2; o.b = (1 - e) * 0.16; o.o = 100 * o3(c.lt); } },
    { n: "Fluttua", u: "c", loop: 3, src: 28, f: function (c, o) { o.y = Math.sin(2 * PI * c.t / 3 + c.i * 0.8) * 0.07; o.r = Math.sin(2 * PI * c.t / 1.5 + c.i * 1.3) * 3; } },
    { n: "Trema", u: "c", loop: 1, src: 28, f: function (c, o) { var s = Math.floor(c.t * 12) % 12; o.x = (rnd(s, c.i) - 0.5) * 0.06; o.y = (rnd(s + 40, c.i) - 0.5) * 0.06; o.r = (rnd(s + 80, c.i) - 0.5) * 6; } },
    { n: "Titolo Inclinato", u: "w", st: 0.14, src: 30, ea: "o4", f: function (c, o) { var e = c.e; o.x = -(1 - e) * 1.5; o.r = -(1 - e) * 14; o.k = (1 - e) * 22; o.o = 100 * o3(c.lt); } },
    { n: "Rimbalzo Overshoot Scala", u: "c", st: 0.05, d: 1.3, src: 31, ea: "back:3", f: function (c, o) { var e = c.e; o.sy = 100 * cl(e, 0, 2); o.sx = 100 * cl(lerp(1.4, 1, o3(c.lt)), 0, 2); o.o = 100 * cl(c.lt * 4, 0, 1); } },
    { n: "Espandi", u: "c", st: 0, d: 1.8, src: 40, ea: "o5", f: function (c, o) { var e = c.e; o.x = -c.cx * (1 - e) * 0.45; o.b = (1 - e) * 0.08; o.o = 100 * o3(c.lt); } },
    { n: "Mosso", u: "c", st: 0.03, src: 41, f: function (c, o) { var d = 1 - c.lt; o.x = Math.sin(c.lt * 40 + c.i) * d * 0.14; o.b = d * 0.12; o.o = 100 * cl(c.lt * 5, 0, 1); } },
    { n: "Capovolgi Lettere", u: "c", st: 0.05, src: 42, ea: "o3", f: function (c, o) { var e = c.e; o.sx = 100 * Math.max(0.03, Math.sin(e * PI / 2)); o.o = 100 * cl(c.lt * 2, 0, 1); } },
    { n: "Salto Dinamico", u: "c", st: 0.06, d: 1.6, src: 44, f: function (c, o) {
        var t = c.lt, j = cl(t / 0.75, 0, 1); o.y = -Math.sin(j * PI) * 0.55;
        var sq = t > 0.75 ? Math.sin((t - 0.75) / 0.25 * PI) * 0.25 : 0; o.sy = 100 * (1 + Math.sin(j * PI) * 0.18 - sq); o.sx = 100 * (1 + sq * 0.8);
        o.o = 100 * cl(t * 5, 0, 1); } },
    { n: "Pop Lettere", u: "c", st: 0.05, src: 45, ea: "back:3", f: function (c, o) { o.s = 100 * cl(c.e, 0, 2); o.o = 100 * cl(c.lt * 4, 0, 1); } },
    { n: "Scatto Rapido", u: "c", st: 0.03, d: 0.55, src: 49, ea: "ex", f: function (c, o) { var e = c.e; o.x = (1 - e) * 0.6; o.sx = 100 + (1 - e) * 80; o.b = (1 - e) * 0.15; o.o = 100 * cl(c.lt * 3, 0, 1); } },
    { n: "Glow Fluido", u: "c", st: 0.06, src: 50, fx: { glow: 0.5 }, ea: "o4", f: function (c, o) { var e = c.e; o.y = (1 - e) * 0.25; o.s = lerp(120, 100, e); o.b = (1 - e) * 0.22; o.o = 100 * e; } },
    { n: "Stretch Verticale", u: "c", st: 0.05, d: 1.6, src: 53, ea: "elas", f: function (c, o) { o.sy = Math.max(10, 100 + 260 * (1 - c.e)); o.o = 100 * cl(c.lt * 4, 0, 1); } },
    { n: "Promo Snappy", u: "w", st: 0.18, d: 0.8, src: 55, ea: "ex", f: function (c, o) { var e = c.e; o.s = lerp(420, 100, e); o.b = (1 - e) * 0.2; o.o = c.lt > 0 ? 100 : 0; } },
    { n: "Stretch Pop", u: "w", st: 0.12, src: 56, ea: "o5", f: function (c, o) { var e = c.e; o.sx = 100 + (1 - e) * 220; o.sy = 100 - (1 - e) * 50; o.b = (1 - e) * 0.2; o.o = 100 * o3(c.lt); } },
    { n: "Casuale Fluido", u: "c", st: 0.04, ord: "rand", d: 1.5, src: 59, ea: "o4", f: function (c, o) { var e = c.e; o.x = (c.r1 - 0.5) * 3 * (1 - e); o.y = (c.r2 - 0.5) * 1.6 * (1 - e); o.b = (1 - e) * 0.1; o.o = 100 * e; } },
    { n: "Fade Casuale", u: "c", st: 0.05, ord: "rand", src: 60, ea: "io", f: function (c, o) { o.o = 100 * c.e; } },
    { n: "Turbolento", u: "c", st: 0.03, src: 61, fx: { turb: 1 }, ea: "o3", f: function (c, o) { o.o = 100 * c.e; } },
    { n: "Rimbalzo Infinito", u: "c", loop: 1.2, src: 62, f: function (c, o) { o.y = -Math.abs(Math.sin(PI * c.t / 1.2 + c.i * 0.35)) * 0.32; } },
    { n: "Cinematico 3D (2D)", u: "c", st: 0.07, ord: "rand", d: 1.8, src: 48, approx: 1, ea: "o4", f: function (c, o) { var e = c.e; o.r = (c.r1 - 0.5) * 70 * (1 - e); o.sx = 100 * Math.max(0.05, Math.cos((1 - e) * PI * 0.45)); o.s = lerp(170, 100, e); o.b = (1 - e) * 0.18; o.o = 100 * e; } },
    { n: "Trailer Cinematico", u: "c", st: 0.03, ord: "center", d: 2.6, src: 58, fx: { glow: 0.4 }, ea: "o3", f: function (c, o) { var e = c.e; o.x = c.cx * (1 - e) * 0.18; o.b = (1 - e) * 0.2; o.o = 100 * io(c.lt); } }
    ];

    function find(name) { for (var i = 0; i < P.length; i++) if (P[i].n === name) return P[i]; return P[0]; }
    function trim(s) { return String(s).replace(/^\s+|\s+$/g, ""); }
    /* Unita' come le conta il selettore di EffectCraft: caratteri (spazi inclusi),
       parole separate da spazi, righe separate da a-capo. */
    function units(p, text) {
        var out = [], i, parts;
        if (p.u === "w") { parts = trim(text).split(/\s+/); for (i = 0; i < parts.length; i++) if (parts[i] !== "") out.push(parts[i]); }
        else if (p.u === "l") { parts = String(text).split(/\r\n|\r|\n/); for (i = 0; i < parts.length; i++) out.push(parts[i]); }
        else { for (i = 0; i < String(text).length; i++) out.push(String(text).charAt(i)); }
        if (!out.length) out.push(String(text));
        return out;
    }
    /* ordine di partenza delle unita': seq (inizio), rev (fine), center (dal centro),
       edges (dai lati), rand (casuale, con seme) */
    function order(p, n, op) {
        var ord = [], i, mode = (op && op.order && op.order !== "preset") ? op.order : (p.ord || "seq");
        var seed = (op && op.seed) ? op.seed : 0;
        for (i = 0; i < n; i++) ord.push(i);
        if (mode === "rev") { for (i = 0; i < n; i++) ord[i] = n - 1 - i; }
        else if (mode === "center") { for (i = 0; i < n; i++) ord[i] = Math.abs(i - (n - 1) / 2); }
        else if (mode === "edges") { for (i = 0; i < n; i++) ord[i] = (n - 1) / 2 - Math.abs(i - (n - 1) / 2); }
        else if (mode === "rand") {
            var perm = []; for (i = 0; i < n; i++) perm.push(i);
            for (i = n - 1; i > 0; i--) { var j = Math.floor(rnd(i + seed * 101, n) * (i + 1)); var tmp = perm[i]; perm[i] = perm[j]; perm[j] = tmp; }
            for (i = 0; i < n; i++) ord[perm[i]] = i;
        }
        return ord;
    }
    function maxOf(a) { var m = 0; for (var i = 0; i < a.length; i++) if (a[i] > m) m = a[i]; return m; }
    function stg(p, op) { if (op && op.stagger != null && op.stagger >= 0) return op.stagger; return p.st != null ? p.st : 0.07; }
    /* modalita': in (entrata), out (uscita), inout (entrata + pausa + uscita).
       I preset a loop, a testo sorgente e "Fade In e Out" hanno la loro. */
    function modeOf(p, op) { if (p.loop || p.k || p.inout) return "in"; return (op && op.mode) ? op.mode : "in"; }
    function holdOf(op) { return (op && op.hold != null) ? op.hold : 1; }
    function unitDur(p, frames, fps) { return (frames / fps) * (p.d || 1); }
    /* durata totale dell'animazione (s) */
    function total(p, text, frames, fps, op) {
        if (p.loop) return p.loop;
        if (p.k === "count") return countN(text) + 1;
        if (p.k) return textTime(p, text, frames, fps);
        var n = units(p, text).length, D = unitDur(p, frames, fps), sp = maxOf(order(p, n, op)) * stg(p, op);
        if (p.inout) return sp + D + p.inout + sp + D;
        var m = modeOf(p, op);
        return m === "inout" ? 2 * (sp + D) + holdOf(op) : sp + D;
    }
    /* direzione "naturale" del preset: verso da cui arriva l'unita' (gradi) o null */
    function natural(p) {
        if (!p.f || p.loop) return null;
        var o = blank(), c = { i: 0, n: 3, t: 0, cx: 0, r1: 0.5, r2: 0.5, D: 1, lt: 0, lt2: 0, e: 0 };
        p.f(c, o);
        if (Math.abs(o.x) + Math.abs(o.y) < 0.02) return null;
        return Math.atan2(o.y, o.x) * 180 / PI;
    }
    var DIRS = { left: 180, right: 0, up: -90, down: 90 };
    function blank() { return { x: 0, y: 0, s: 100, sx: 100, sy: 100, r: 0, o: 100, b: 0, k: 0, c: 0 }; }
    /* stato di ogni unita' al tempo t (s) */
    /* op (tutte facoltative): intensity (1 = 100%), dir (left/right/up/down),
       order, seed, stagger (s), ease, mode, hold (s) */
    function states(p, text, t, frames, fps, op) {
        op = op || {};
        var u = units(p, text), n = u.length, ord = order(p, n, op), D = unitDur(p, frames, fps), st = stg(p, op);
        var sp = maxOf(ord) * st, out = [], m = modeOf(p, op), I = op.intensity != null ? op.intensity : 1;
        var en = (op.ease && op.ease !== "preset") ? op.ease : p.ea;
        var rot = 0, nat = (op.dir && op.dir !== "preset" && DIRS[op.dir] != null) ? natural(p) : null;
        if (nat !== null) rot = (DIRS[op.dir] - nat) * PI / 180;
        var cr = Math.cos(rot), sr = Math.sin(rot), outStart = m === "inout" ? sp + D + holdOf(op) : 0;
        for (var i = 0; i < n; i++) {
            var o = blank();
            if (p.f) {
                var lt = p.loop ? 1 : cl((t - ord[i] * st) / D, 0, 1);
                if (m === "out") lt = 1 - cl((t - ord[i] * st) / D, 0, 1);
                else if (m === "inout") lt = Math.min(lt, 1 - cl((t - outStart - ord[i] * st) / D, 0, 1));
                var c = { i: i, n: n, t: t, cx: i - (n - 1) / 2, r1: rnd(i, 7), r2: rnd(i, 19), D: D, lt: lt, lt2: 0, e: ease(en, lt) };
                if (p.inout) c.lt2 = cl((t - sp - D - p.inout - ord[i] * st) / D, 0, 1);
                p.f(c, o);
                if (rot) { var nx = o.x * cr - o.y * sr, ny = o.x * sr + o.y * cr; o.x = nx; o.y = ny; }
                if (I !== 1) {
                    o.x *= I; o.y *= I; o.r *= I; o.b *= I; o.k *= I;
                    o.s = Math.max(0, 100 + (o.s - 100) * I); o.sx = Math.max(0, 100 + (o.sx - 100) * I); o.sy = Math.max(0, 100 + (o.sy - 100) * I);
                }
            }
            out.push(o);
        }
        return out;
    }
    /* preset a testo sorgente: scramble, macchina da scrivere, conto alla rovescia */
    var SYMS = ["*", "%", "#", "!", "7", "$", "^", "("];
    function countN(text) { var v = parseInt(text, 10); return (v > 0 && v < 6000) ? v : 10; }
    function pad(v) { return v < 10 ? "0" + v : "" + v; }
    function textTime(p, text, frames, fps) {
        var L = String(text).length, D = frames / fps;
        return p.k === "type" ? L * 0.06 + D * 0.3 : D + L * 0.03;
    }
    function textAt(p, text, t, frames, fps) {
        text = String(text);
        if (p.k === "count") { var N = countN(text), v = Math.max(0, N - Math.floor(t)); return pad(Math.floor(v / 60)) + ":" + pad(v % 60); }
        var T = textTime(p, text, frames, fps), f = cl(t / T, 0, 1), L = text.length;
        if (p.k === "type") { var k = Math.round(L * f); return text.substring(0, k) + (f < 1 ? "|" : ""); }
        var reveal = Math.round(L * f), step = Math.floor(t * fps / 2), s = "";
        for (var j = 0; j < L; j++) { var ch = text.charAt(j); s += (j < reveal || ch === " ") ? ch : SYMS[(j + step * 3) % SYMS.length]; }
        return s;
    }
    return { list: P, find: find, units: units, order: order, total: total, states: states, textAt: textAt, blank: blank,
        natural: natural, modeOf: modeOf, stagger: stg };
}
function MSFX_APPLY(comp, layer, name, opts) {
    var L = MSFX_LIB(), p = L.find(name);
    opts = opts || {};
    var fps = comp.frameRate || 30, frames = opts.frames || 24;
    var t0 = (opts.startTime != null) ? opts.startTime : comp.time;
    var tp = layer.property("ADBE Text Properties");
    var srcP = tp.property("ADBE Text Document");
    var doc = srcP.value, text = String(doc.text), fs = doc.fontSize || 120;
    var base = [1, 1, 1];
    try { if (doc.fillColor) base = [doc.fillColor[0], doc.fillColor[1], doc.fillColor[2]]; } catch (eC) {}
    /* colore testo scelto dall'utente: applicato al layer */
    if (opts.color) {
        try { doc.fillColor = opts.color; srcP.setValue(doc); doc = srcP.value; } catch (eCol) {}
        base = [opts.color[0], opts.color[1], opts.color[2]];
    }
    var accent = (opts.accent && p.col) ? opts.accent : p.col;
    var T = L.total(p, text, frames, fps, opts), F = Math.max(1, Math.ceil(T * fps)), f, i, k;
    if (p.k) {
        var stepF = p.k === "count" ? fps : 2;
        for (f = 0; f <= F; f += stepF) {
            var d = srcP.value; d.text = L.textAt(p, text, f / fps, frames, fps);
            try { srcP.setValueAtTime(t0 + f / fps, d); } catch (eT) {}
        }
        if (p.k !== "count") { var d2 = srcP.value; d2.text = text; try { srcP.setValueAtTime(t0 + (F + 1) / fps, d2); } catch (eT2) {} }
        return { preset: p.n, method: "sourceText", keys: Math.ceil(F / stepF) + 1 };
    }
    var units = L.units(p, text), n = units.length;
    /* campiona tutti i fotogrammi */
    var frs = [];
    for (f = 0; f <= F; f++) frs.push(L.states(p, text, f / fps, frames, fps, opts));
    var KEYS = ["x", "y", "s", "sx", "sy", "r", "o", "b", "k", "c"], B = L.blank();
    var basedOn = p.u === "w" ? 3 : (p.u === "l" ? 4 : 1);
    var animators = tp.property("ADBE Text Animators"), made = 0, nk = 0;
    /* ancoraggio per parola/riga: scala e rotazione agiscono sull'unita' intera,
       come nella preview (per i caratteri resta il default: base del carattere) */
    if (basedOn !== 1) {
        try { msAnchorGroupingProp(tp).setValue(basedOn === 3 ? 2 : 3); } catch (eG0) {}
    }
    function changes(ui, key) { for (var q = 0; q <= F; q++) if (Math.abs(frs[q][ui][key] - B[key]) > 1e-4) return true; return false; }
    function val(st, key) {
        if (key === "pos") return [st.x * fs, st.y * fs, 0];
        if (key === "scl") return [st.s * st.sx / 100, st.s * st.sy / 100, 100];
        if (key === "blur") return [st.b * fs, st.b * fs];
        if (key === "fill") { var cc = accent || base; return [base[0] + (cc[0] - base[0]) * st.c, base[1] + (cc[1] - base[1]) * st.c, base[2] + (cc[2] - base[2]) * st.c]; }
        if (key === "rot") return st.r; if (key === "op") return st.o; if (key === "skew") return st.k;
        return 0;
    }
    function same(a, b) {
        if (a instanceof Array) { for (var z = 0; z < a.length; z++) if (Math.abs(a[z] - b[z]) > 1e-3) return false; return true; }
        return Math.abs(a - b) <= 1e-3;
    }
    var TOL = { pos: 0.25, scl: 0.1, rot: 0.05, op: 0.25, blur: 0.1, skew: 0.05, fill: 0.002 };
    var GROUPS = [
        ["pos", "ADBE Text Position 3D", ["x", "y"]], ["scl", "ADBE Text Scale 3D", ["s", "sx", "sy"]],
        ["rot", "ADBE Text Rotation", ["r"]], ["op", "ADBE Text Opacity", ["o"]], ["blur", "ADBE Text Blur", ["b"]],
        ["skew", "ADBE Text Skew", ["k"]], ["fill", "ADBE Text Fill Color", ["c"]]];
    for (i = 0; i < n; i++) {
        if (p.u === "c" && (units[i] === " " || units[i] === "\r" || units[i] === "\n")) continue;
        var used = [];
        for (k = 0; k < GROUPS.length; k++) {
            var any = false; for (var g = 0; g < GROUPS[k][2].length; g++) if (changes(i, GROUPS[k][2][g])) any = true;
            if (any) used.push(GROUPS[k]);
        }
        if (!used.length) continue;
        var anim = animators.addProperty("ADBE Text Animator");
        try { anim.name = "MS_" + p.n + "_" + (i + 1); } catch (eN) {}
        var props = anim.property("ADBE Text Animator Properties");
        var range = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        try {
            var adv = range.property("advanced");
            adv.property("basedOn").setValue(basedOn);
            try { adv.property("shape").setValue(1); } catch (eS) {}
            adv.property("smoothness").setValue(0);
        } catch (eA) {}
        try { range.property("ADBE Text Percent Start").setValue(i / n * 100); } catch (e1) {}
        try { range.property("ADBE Text Percent End").setValue((i + 1) / n * 100); } catch (e2) {}
        for (k = 0; k < used.length; k++) {
            var pr = null;
            try { pr = props.addProperty(used[k][1]); } catch (eP) { pr = null; }
            if (!pr) continue;
            /* keyframe ridotti: interpolazione lineare entro una tolleranza invisibile a ogni fotogramma */
            var vs = [];
            for (f = 0; f <= F; f++) vs.push(val(frs[f][i], used[k][0]));
            var keep = msKeepKeys(vs, TOL[used[k][0]]);
            for (f = 0; f <= F; f++) if (keep[f]) { try { pr.setValueAtTime(t0 + f / fps, vs[f]); nk++; } catch (eK) {} }
            try { for (var kk = 1; kk <= pr.numKeys; kk++) pr.setInterpolationTypeAtKey(kk, KeyframeInterpolationType.LINEAR); } catch (eI) {}
            if (p.loop) { try { pr.expression = "loopOut('cycle')"; } catch (eL) {} }
        }
        made++;
    }
    /* effetti di livello */
    var fx = p.fx || {};
    if (fx.glow) { try { addDeepGlow(layer, Math.round(fs * fx.glow), 0.35 + fx.glow * 0.4, 10); } catch (eG) {} }
    if (fx.turb) {
        var tb = safeAddEffect(layer, ["Turbulent Displace", "ADBE Turbulent Displace"]);
        if (tb) {
            safeSet(tb, ["Amount", 2], 35); safeSet(tb, ["Size", 3], Math.round(fs * 0.5));
            var evo = safeProp(tb, ["Evolution", 6]);
            if (evo) { try { evo.expression = "time * 180"; } catch (eE) {} }
        }
    }
    if (fx.mask) {
        try {
            var r = layer.sourceRectAtTime(t0 + T, false), pad = fs * 0.12;
            var left = r.left - pad, top = r.top - pad, right = r.left + r.width + pad, bottom = r.top + r.height + pad;
            if (fx.mask === "left") { top -= fs; bottom += fs; right += fs * 8; }
            var sh = new Shape();
            sh.vertices = [[left, top], [right, top], [right, bottom], [left, bottom]];
            sh.closed = true;
            var m = layer.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            m.property("ADBE Mask Shape").setValue(sh);
        } catch (eM) {}
    }
    return { preset: p.n, method: "per-unit", animators: made, keys: nk };
}
function msAnchorGroupingProp(tp) {   // AE: matchName; EffectCraft: "More Options" > "Anchor Point Grouping" (anchorGrouping)
    function find(g, mns, nms) {
        if (!g) return null;
        var i, p, n = 0;
        for (i = 0; i < mns.length; i++) { try { p = g.property(mns[i]); if (p) return p; } catch (e) {} }
        for (i = 0; i < nms.length; i++) { try { p = g.property(nms[i]); if (p) return p; } catch (e1) {} }
        try { n = g.numProperties; } catch (e2) { n = 0; }
        for (i = 1; i <= n; i++) {
            try { p = g.property(i); var j; for (j = 0; j < mns.length; j++) if (p.matchName === mns[j]) return p;
                  for (j = 0; j < nms.length; j++) if (p.name === nms[j]) return p; } catch (e3) {}
        }
        return null;
    }
    var mo = find(tp, ["ADBE Text More Options"], ["More Options"]);
    return find(mo, ["ADBE Text Anchor Point Option", "anchorGrouping"], ["Anchor Point Grouping"]);
}
function msKeepKeys(vals, tol) {
    var n = vals.length, keep = [], st = [0, n - 1], i, a, b, k, e, w, worst, wi;
    for (i = 0; i < n; i++) keep.push(i === 0 || i === n - 1);
    if (!(tol > 0)) { for (i = 0; i < n; i++) keep[i] = true; return keep; }
    while (st.length) {
        b = st.pop(); a = st.pop(); worst = 0; wi = -1;
        for (i = a + 1; i < b; i++) {
            w = (i - a) / (b - a);
            if (typeof vals[i] === "number") e = Math.abs(vals[a] + (vals[b] - vals[a]) * w - vals[i]);
            else { e = 0; for (k = 0; k < vals[i].length; k++) e = Math.max(e, Math.abs(vals[a][k] + (vals[b][k] - vals[a][k]) * w - vals[i][k])); }
            if (e > worst) { worst = e; wi = i; }
        }
        if (wi > 0 && worst > tol) { keep[wi] = true; st.push(a, wi, wi, b); }
    }
    return keep;
}

function MSCAM_LIB() {
    var PI = Math.PI;
    function cl(v, a, b) { return v < a ? a : (v > b ? b : v); }
    function lerp(a, b, t) { return a + (b - a) * t; }
    /* ---- curve di velocita' (speed graph) ---- */
    function snap(t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }          // esponenziale in uscita: parte di scatto
    function picco(t) { return t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2; } // picco al centro (whip)
    function morbida(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function back(t) { var s = 1.4, u = t - 1; return 1 + (s + 1) * u * u * u + s * u * u; }
    function elastica(t) {
        if (t <= 0) return 0; if (t >= 1) return 1;
        return Math.pow(2, -9 * t) * Math.sin((t * 8 - 0.75) * (2 * PI) / 3) + 1;
    }
    var CURVES = [
        { id: "snap", n: "Snap", d: "Parte di scatto e si posa: reveal, hook" },
        { id: "picco", n: "Picco", d: "Velocità massima al centro: whip, transizioni" },
        { id: "morbida", n: "Morbida", d: "Ease in-out classico: movimenti narrativi" },
        { id: "lin", n: "Lineare", d: "Costante: drift, fly-through lunghi" },
        { id: "back", n: "Back", d: "Supera il punto e torna: punch" },
        { id: "elastica", n: "Elastica", d: "Rimbalza sul punto: energia, gaming" }];
    function curve(id, t) {
        t = cl(t, 0, 1);
        if (id === "snap") return snap(t);
        if (id === "picco") return picco(t);
        if (id === "morbida") return morbida(t);
        if (id === "back") return back(t);
        if (id === "elastica") return elastica(t);
        return t;
    }
    /* rumore liscio in loop perfetto (somma di seni a frequenze intere) */
    function loopNoise(t, period, seed) {
        var a = 2 * PI * t / period, s = seed * 1.7;
        return (Math.sin(a + s) * 0.55 + Math.sin(2 * a + s * 2.3) * 0.3 + Math.sin(3 * a + s * 3.1) * 0.15);
    }
    var SCENE_GAP = 900;   // distanza Z tra i piani nel fly-through
    /* ---- catalogo ----
       f(u, c): u = avanzamento gia' curvato (0..1), c = contesto
       { s: segno direzione, I: intensita' (1 = 100%), D: distanza camera,
         W,H: comp, t: secondi, dur: durata, n: numero piani/parole } */
    var M = [
        { id: "dolly_lento", n: "Dolly In lento", cat: "Dolly & Push", dur: 4, cv: "morbida",
          dirs: ["Avanti", "Indietro"], scene: "base",
          d: "Avvicinamento quasi impercettibile (≈7% della distanza): dà tensione senza farsi notare.",
          use: "Talking head, citazioni, momenti di attesa",
          f: function (u, c) { return { pz: c.s * 0.07 * c.D * c.I * u }; } },
        { id: "dolly_reveal", n: "Dolly In Reveal", cat: "Dolly & Push", dur: 1.5, cv: "snap",
          dirs: ["Avanti", "Indietro"], scene: "base",
          d: "Spinta decisa verso il soggetto con partenza a scatto: il titolo 'arriva' in faccia.",
          use: "Hook nei primi 2 secondi, rivelazione del titolo",
          f: function (u, c) { return { pz: c.s * 0.25 * c.D * c.I * u }; } },
        { id: "dolly_out", n: "Dolly Out", cat: "Dolly & Push", dur: 3, cv: "morbida",
          dirs: ["Indietro", "Avanti"], scene: "base",
          d: "La camera arretra e allarga il contesto: chiude un concetto o mostra l'insieme.",
          use: "Finale, 'big picture', chiusura con CTA",
          f: function (u, c) { return { pz: -c.s * 0.2 * c.D * c.I * u }; } },
        { id: "push_roll", n: "Push-in + Roll", cat: "Dolly & Push", dur: 2, cv: "morbida",
          dirs: ["Orario", "Antiorario"], scene: "base",
          d: "Avvicinamento con leggera rotazione sull'asse ottico: dinamico ma leggibile.",
          use: "Cambio di tono, enfasi su una frase chiave",
          f: function (u, c) { return { pz: 0.15 * c.D * c.I * u, rz: c.s * 6 * c.I * u }; } },
        { id: "hook_punch", n: "Hook Punch", cat: "Dolly & Push", dur: 0.5, cv: "back",
          dirs: ["Orario", "Antiorario"], scene: "base",
          d: "Colpo rapido in avanti con overshoot e 2° di roll: lo 'schiaffo' visivo d'apertura.",
          use: "Primo fotogramma del video, sync su kick/drop",
          f: function (u, c) { return { pz: 0.12 * c.D * c.I * u, rz: c.s * 2 * c.I * u }; } },

        { id: "truck", n: "Truck laterale", cat: "Laterali & Verticali", dur: 3, cv: "morbida",
          dirs: ["Destra", "Sinistra"], scene: "base",
          d: "La camera scorre di lato: i piani vicini corrono più dei lontani (parallasse vera).",
          use: "Seguire un elenco, passare da un elemento all'altro",
          f: function (u, c) { return { px: c.s * 100 * c.I * u }; } },   // 9:16: il soggetto resta intero (300 px lo tagliava)
        { id: "pedestal", n: "Pedestal", cat: "Laterali & Verticali", dur: 3, cv: "morbida",
          dirs: ["Su", "Giù"], scene: "base",
          d: "Movimento verticale puro, nativo del 9:16: scopre il contenuto sopra o sotto.",
          use: "Scorrere una lista verticale, rivelare un prezzo o un titolo",
          f: function (u, c) { return { py: -c.s * 600 * c.I * u }; } },
        { id: "parallax_drift", n: "Parallax Drift", cat: "Laterali & Verticali", dur: 5, cv: "lin",
          dirs: ["Destra", "Sinistra"], scene: "base",
          d: "Deriva lenta laterale + leggero avanzamento: profondità continua sotto il voice-over.",
          use: "B-roll, sfondi di sottotitoli, foto 2.5D",
          f: function (u, c) { return { px: c.s * 120 * c.I * u, pz: 0.05 * c.D * c.I * u }; } },

        { id: "orbit", n: "Orbit 30°", cat: "Orbit & Crane", dur: 2.5, cv: "morbida",
          dirs: ["Destra", "Sinistra"], scene: "base",
          d: "Gira attorno al soggetto restando puntata su di lui (15–45° nel 9:16).",
          use: "Prodotto, logo, titolo 3D 'eroe'",
          f: function (u, c) { return { ry: c.s * Math.min(45, 30 * c.I) * u }; } },   // max 45°: oltre, lo sfondo si vede di taglio
        { id: "orbit_hero", n: "Orbit lento 15°", cat: "Orbit & Crane", dur: 6, cv: "lin",
          dirs: ["Destra", "Sinistra"], scene: "base",
          d: "Orbita lenta e costante: il soggetto sembra un oggetto fisico nello spazio.",
          use: "Packshot, sfondo di una spiegazione lunga",
          f: function (u, c) { return { ry: c.s * (-7.5 + 15 * u) * c.I }; } },
        { id: "crane", n: "Crane", cat: "Orbit & Crane", dur: 3, cv: "morbida",
          dirs: ["Su", "Giù"], scene: "base",
          d: "La camera sale (o scende) su un arco restando puntata sul soggetto.",
          use: "Apertura epica, passaggio da dettaglio a panoramica",
          f: function (u, c) { return { rx: -c.s * 18 * c.I * u, pz: 0.04 * c.D * c.I * u }; } },

        { id: "tilt", n: "Tilt", cat: "Pan & Tilt", dur: 2.5, cv: "morbida",
          dirs: ["Su", "Giù"], scene: "base",
          d: "La camera resta ferma e ruota in verticale: lo sguardo sale o scende.",
          use: "Rivelare dall'alto in basso, 'guardare' un edificio o un grafico",
          f: function (u, c) { return { crx: c.s * 12 * c.I * u }; } },
        { id: "pan", n: "Pan", cat: "Pan & Tilt", dur: 2.5, cv: "morbida",
          dirs: ["Destra", "Sinistra"], scene: "base",
          d: "Rotazione orizzontale della camera sul posto: diverso dal truck, la prospettiva ruota.",
          use: "Seguire un movimento, passare tra due elementi affiancati",
          f: function (u, c) { return { cry: c.s * 5 * c.I * u }; } },   // 9:16: 12° tagliava il titolo

        { id: "whip_tilt", n: "Whip Tilt", cat: "Whip & Impatto", dur: 0.33, cv: "picco",
          dirs: ["Su", "Giù"], scene: "base",
          d: "Frustata verticale fuori campo in un terzo di secondo: con motion blur è una transizione.",
          use: "Transizione tra due scene in 9:16, cambio argomento",
          f: function (u, c) { return { py: -c.s * c.H * 1.15 * c.I * u }; } },
        { id: "whip_pan", n: "Whip Pan", cat: "Whip & Impatto", dur: 0.33, cv: "picco",
          dirs: ["Destra", "Sinistra"], scene: "base",
          d: "Frustata orizzontale fuori campo: la transizione 'swish' classica.",
          use: "Transizione, prima/dopo, lista di esempi",
          f: function (u, c) { return { px: c.s * c.W * 1.15 * c.I * u }; } },
        { id: "crash_zoom", n: "Crash Zoom", cat: "Whip & Impatto", dur: 0.4, cv: "snap",
          dirs: ["Dentro", "Fuori"], scene: "base", needs: "zoom",
          d: "Zoom ottico secco (×1.2 al 100%, il titolo resta intero nel 9:16; oltre il 100% taglia i bordi): niente parallasse. Senza zoom → dolly.",
          use: "Reazione, punchline, meme",
          f: function (u, c) { return { zm: c.s > 0 ? 1 + 0.2 * c.I * u : 1 / (1 + 0.2 * c.I * u) }; } },
        { id: "roll", n: "Camera Roll", cat: "Whip & Impatto", dur: 0.8, cv: "snap",
          dirs: ["Orario", "Antiorario"], scene: "base",
          d: "Rotazione sull'asse ottico che si posa inclinata: energia, squilibrio voluto.",
          use: "Drop musicale, errore/ironia, gaming",
          f: function (u, c) { return { rz: c.s * 20 * c.I * u }; } },

        { id: "fly_through", n: "Fly-Through", cat: "Fly-Through", dur: 3, cv: "morbida",
          dirs: ["Avanti", "Indietro"], scene: "tunnel",
          d: "Volo attraverso piani distanziati in Z: ogni piano passa accanto alla camera.",
          use: "Sequenza di schermate, step 1-2-3, intro",
          f: function (u, c) { var L = SCENE_GAP * Math.max(1, c.n - 1) * c.I; return { pz: c.s > 0 ? L * u : L * (1 - u) }; } },
        { id: "fly_words", n: "Fly-Through sulle parole", cat: "Fly-Through", dur: 3.5, cv: "lin",
          dirs: ["Avanti", "Indietro"], scene: "parole",
          d: "Una parola per piano: la camera le attraversa una dopo l'altra, al ritmo del parlato.",
          use: "Frase chiave, slogan, lyric video",
          f: function (u, c) { var L = SCENE_GAP * Math.max(1, c.n - 1) * c.I; return { pz: c.s > 0 ? L * u : L * (1 - u) }; } },

        { id: "floating", n: "Floating", cat: "Atmosfera & Ottica", dur: 6, cv: "lin", loop: true,
          dirs: ["Lieve", "Marcato"], scene: "base",
          d: "Deriva organica tipo camera a mano su gimbal, in loop perfetto (rumore cotto, niente wiggle).",
          use: "Sotto il parlato, sfondi, 'vita' su scene statiche",
          f: function (u, c) {
              var k = c.I * (c.s > 0 ? 1 : 2.2), P = c.dur;
              return { px: loopNoise(c.t, P, 1) * 22 * k, py: loopNoise(c.t, P, 2) * 18 * k,
                       rz: loopNoise(c.t, P, 3) * 0.7 * k, rx: loopNoise(c.t, P, 4) * 0.8 * k,
                       ry: loopNoise(c.t, P, 5) * 0.9 * k };
          } },
        { id: "rack_focus", n: "Rack Focus", cat: "Atmosfera & Ottica", dur: 2, cv: "morbida",
          dirs: ["Verso il soggetto", "Verso il primo piano"], scene: "base", needs: "dof",
          d: "Il fuoco passa dal primo piano al soggetto (o viceversa) con un minimo push.",
          use: "Spostare l'attenzione, rivelare il titolo dietro un oggetto",
          f: function (u, c) { var a = -350, b = 0; if (c.s < 0) { a = 0; b = -350; }
              return { fo: lerp(a, b, u), pz: 0.03 * c.D * c.I * u }; } },
        { id: "dolly_zoom", n: "Dolly Zoom (Vertigo)", cat: "Atmosfera & Ottica", dur: 3, cv: "morbida",
          dirs: ["Allontana", "Avvicina"], scene: "base", needs: "zoom",
          d: "La camera arretra mentre lo zoom compensa: il soggetto resta uguale, lo sfondo si deforma.",
          use: "Realizzazione, shock, momento drammatico",
          f: function (u, c) { var pz = -c.s * 0.35 * c.D * c.I * u; return { pz: pz, zm: (c.D - pz) / c.D }; } }];

    function find(id) { for (var i = 0; i < M.length; i++) if (M[i].id === id) return M[i]; return M[0]; }
    function blank() { return { px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0, crx: 0, cry: 0, zm: 1, fo: 0 }; }
    /* distanza camera = zoom in pixel: focale / 36 mm * larghezza comp */
    function dist(focal, W) { return (focal || 35) / 36 * W; }
    /* stato del rig al tempo t (secondi dall'inizio del movimento)
       op: { dur, intensity, curve, dir(0|1), focal, W, H, n } */
    function state(id, t, op) {
        var m = find(id), o = op || {}, dur = o.dur || m.dur;
        var W = o.W || 1080, H = o.H || 1920;
        var u = m.loop ? t / dur : curve(o.curve || m.cv, t / dur);
        var c = { s: o.dir ? -1 : 1, I: (o.intensity == null ? 1 : o.intensity), D: dist(o.focal, W),
                  W: W, H: H, t: t, dur: dur, n: o.n || 4 };
        var r = m.f(u, c), s = blank();
        for (var k in r) if (r.hasOwnProperty(k)) s[k] = r[k];
        return s;
    }
    /* ---- scene demo 9:16 (identiche in preview e in EffectCraft) ----
       Ogni elemento e' progettato a misura di schermo (sx,sy,w,h) e poi
       spinto alla profondita' z con compensazione (D+z)/D: a camera ferma
       appare identico, in movimento ogni piano ha la sua parallasse. */
    function place(e, D, W, H) {
        var k = (D + e.z) / D;
        e.x = W / 2 + (e.sx - W / 2) * k; e.y = H / 2 + (e.sy - H / 2) * k; e.k = k;
        return e;
    }
    function words(text) {
        var out = [], p = String(text || "").split(" ");
        for (var i = 0; i < p.length; i++) if (p[i] !== "") out.push(p[i]);
        if (!out.length) out.push("MOTION");
        return out;
    }
    function scene(kind, D, W, H, text, accent) {
        var A = accent || [0, 0.443, 0.89], L = [], i, sp = SCENE_GAP;
        var white = [1, 1, 1], dark = [0.04, 0.05, 0.09];
        function add(e) { L.push(place(e, D, W, H)); }
        if (kind === "tunnel" || kind === "parole") {
            var lab = kind === "parole" ? words(text) : ["UNO", "DUE", "TRE", "QUATTRO"];
            var n = lab.length;
            add({ t: "rect", nm: "MS_Sfondo", sx: W / 2, sy: H / 2, w: W, h: H, z: 0, col: dark, r: 0, plane: "BG", flat: true });
            for (i = 0; i < n; i++) {
                if (kind === "tunnel") {
                    add({ t: "rect", nm: "MS_Piano_" + (i + 1), sx: W / 2, sy: H / 2, w: W * 0.72, h: W * 0.72 * 1.25, z: i * sp,
                          col: i % 2 ? [0.11, 0.11, 0.13] : A, r: 48, plane: "MG" });
                    add({ t: "text", nm: "MS_Testo_" + (i + 1), sx: W / 2, sy: H / 2 + 40, z: i * sp - 1, txt: lab[i], size: 120, col: white, plane: "MG" });
                } else {
                    add({ t: "text", nm: "MS_Parola_" + (i + 1), sx: W / 2, sy: H / 2 + 50, z: i * sp, txt: lab[i].toUpperCase(),
                          size: Math.min(240, Math.round(W * 1.1 / Math.max(3, lab[i].length))), col: i % 2 ? A : white, plane: "MG" });
                }
            }
            return { layers: L, n: n };
        }
        /* scena base: sfondo, piani intermedi, soggetto, primo piano */
        add({ t: "rect", nm: "MS_Sfondo", sx: W / 2, sy: H / 2, w: W, h: H, z: 0, col: dark, r: 0, plane: "BG", flat: true });   // 2D a tutto schermo: mai scoperto, leggero (un piano 3D enorme mandava EffectCraft in crash)
        add({ t: "ellipse", nm: "MS_Bagliore", sx: W * 0.5, sy: H * 0.36, w: W * 1.1, h: W * 1.1, z: 1200, col: A, o: 45, bl: 160, plane: "BG" });
        add({ t: "rect", nm: "MS_Griglia_1", sx: W * 0.22, sy: H * 0.24, w: W * 0.34, h: W * 0.34, z: 600, col: [0.16, 0.17, 0.22], r: 40, plane: "BG" });
        add({ t: "rect", nm: "MS_Griglia_2", sx: W * 0.8, sy: H * 0.72, w: W * 0.4, h: W * 0.52, z: 600, col: [0.16, 0.17, 0.22], r: 40, plane: "BG" });
        add({ t: "rect", nm: "MS_Card", sx: W / 2, sy: H * 0.5, w: W * 0.78, h: W * 0.62, z: 220, col: [0.11, 0.11, 0.13], r: 44, plane: "MG" });
        add({ t: "text", nm: "MS_Titolo", sx: W / 2, sy: H * 0.5 - 10, z: 0, txt: (text || "MOTION").toUpperCase(), size: Math.min(150, Math.round(W * 1.1 / Math.max(5, String(text || "MOTION").length))), col: white, plane: "SOGGETTO" });
        add({ t: "text", nm: "MS_Sottotitolo", sx: W / 2, sy: H * 0.5 + 110, z: 0, txt: "camera 3D · 9:16", size: 48, col: A, plane: "SOGGETTO" });
        add({ t: "ellipse", nm: "MS_PrimoPiano_1", sx: W * 0.1, sy: H * 0.14, w: 170, h: 170, z: -350, col: A, o: 80, bl: 12, plane: "FG" });
        add({ t: "ellipse", nm: "MS_PrimoPiano_2", sx: W * 0.92, sy: H * 0.34, w: 110, h: 110, z: -350, col: white, o: 55, bl: 12, plane: "FG" });
        add({ t: "ellipse", nm: "MS_PrimoPiano_3", sx: W * 0.16, sy: H * 0.86, w: 130, h: 130, z: -350, col: white, o: 45, bl: 12, plane: "FG" });
        add({ t: "ellipse", nm: "MS_PrimoPiano_4", sx: W * 0.86, sy: H * 0.9, w: 210, h: 210, z: -350, col: A, o: 70, bl: 12, plane: "FG" });
        return { layers: L, n: 4 };
    }
    var CATS = [];
    for (var i = 0; i < M.length; i++) {
        var seen = false;
        for (var j = 0; j < CATS.length; j++) if (CATS[j] === M[i].cat) seen = true;
        if (!seen) CATS.push(M[i].cat);
    }
    /* ---- sequenze: piu' movimenti sullo stesso rig ----
       step: { id, dur, intensity, curve, dir, when("dopo"|"insieme"), start }
       Il primo passo e' assoluto (identico a un movimento singolo); i successivi
       si sommano come DIFFERENZA dal loro stato iniziale, quindi ogni movimento
       riparte da dove si trova la camera. Prima dell'inizio non contribuiscono,
       dopo la fine restano fermi sul valore finale. zm si moltiplica. */
    var KEYS = ["px", "py", "pz", "rx", "ry", "rz", "crx", "cry", "fo"];
    function seqStarts(steps) {
        var out = [], i, prevS = 0, prevE = 0, st, d;
        for (i = 0; i < steps.length; i++) {
            d = steps[i].dur || find(steps[i].id).dur;
            if (steps[i].start != null && !isNaN(steps[i].start)) st = +steps[i].start;
            else if (i === 0) st = 0;
            else st = steps[i].when === "insieme" ? prevS : prevE;
            out.push(st); prevS = st; prevE = st + d;
        }
        return out;
    }
    function seqDur(steps) {
        var st = seqStarts(steps), e = 0, i;
        for (i = 0; i < steps.length; i++) e = Math.max(e, st[i] + (steps[i].dur || find(steps[i].id).dur));
        return e;
    }
    function stepOp(st, op) {
        var o = op || {}, r = {}, k;
        for (k in o) if (o.hasOwnProperty(k)) r[k] = o[k];
        r.dur = st.dur || find(st.id).dur;
        if (st.intensity != null) r.intensity = st.intensity;
        if (st.curve != null) r.curve = st.curve;
        if (st.dir != null) r.dir = st.dir;
        return r;
    }
    function seq(steps, t, op, base, starts) {
        var st = starts || seqStarts(steps), s = blank(), i, k, a, z, so, lt;
        if (base) { for (k = 0; k < KEYS.length; k++) s[KEYS[k]] = base[KEYS[k]] || 0; s.zm = base.zm || 1; }
        for (i = 0; i < steps.length; i++) {
            so = stepOp(steps[i], op);
            lt = cl(t - st[i], 0, so.dur);
            a = state(steps[i].id, lt, so);
            if (i === 0 && !base) { for (k = 0; k < KEYS.length; k++) s[KEYS[k]] += a[KEYS[k]]; s.zm *= a.zm; continue; }
            z = state(steps[i].id, 0, so);
            for (k = 0; k < KEYS.length; k++) s[KEYS[k]] += a[KEYS[k]] - z[KEYS[k]];
            s.zm *= a.zm / (z.zm || 1);
        }
        return s;
    }
    return { list: M, cats: CATS, curves: CURVES, find: find, state: state, curve: curve, dist: dist,
             scene: scene, words: words, gap: SCENE_GAP, blank: blank,
             seq: seq, seqStarts: seqStarts, seqDur: seqDur, stepOp: stepOp, keys: KEYS };
}
function MSCAM_PROBE() {
    var R = [], comp = null;
    function put(k, v) { R.push(k + "=" + v); }
    function tp(layer, names) { try { return safeProp(layer.property("ADBE Transform Group"), names); } catch (e) { return null; } }
    function near(a, b) { return Math.abs(a - b) < 0.01; }
    function test(k, fn) { var v = 0; try { v = fn(); if (v === true) v = 1; if (!v) v = 0; } catch (e) { v = 0; } put(k, v); return v; }
    try { put("ver", String(app.version || "?").replace(/[;=\s]/g, "")); } catch (e0) { put("ver", "?"); }
    try { comp = app.project.items.addComp("MS_Sonda3D_temp", 1080, 1920, 1.0, 2, 30); } catch (e1) { comp = null; }
    if (!comp) { put("comp", 0); return "MS3D:" + R.join(";"); }
    put("comp", 1);
    var n1 = null, n2 = null, cam = null;
    test("null", function () { n1 = comp.layers.addNull(); n2 = comp.layers.addNull(); return !!n1; });
    test("n3d", function () { n1.threeDLayer = true; n2.threeDLayer = true;
        var p = tp(n1, ["ADBE Position", "Position"]); p.setValue([10, 20, 30]); return near(p.value[2], 30); });
    test("rotx", function () { var p = tp(n1, ["ADBE Rotate X", "X Rotation"]); p.setValue(15); return near(p.value, 15); });
    test("roty", function () { var p = tp(n1, ["ADBE Rotate Y", "Y Rotation"]); p.setValue(-20); return near(p.value, -20); });
    test("rotz", function () { var p = tp(n1, ["ADBE Rotate Z", "Rotation", "Z Rotation"]); p.setValue(5); return near(p.value, 5); });
    test("orient", function () { var p = tp(n1, ["ADBE Orientation", "Orientation"]); p.setValue([10, 0, 0]); return near(p.value[0], 10); });
    test("parent", function () { n2.parent = n1; return n2.parent != null; });
    test("keys", function () { var p = tp(n2, ["ADBE Position", "Position"]);
        p.setValueAtTime(0, [0, 0, 0]); p.setValueAtTime(1, [100, 0, 50]); return p.numKeys >= 2; });
    test("cam", function () { cam = comp.layers.addCamera("MS_Sonda_Cam", [540, 960]); return !!cam; });
    test("onenode", function () { cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT; return cam.autoOrient === AutoOrientType.NO_AUTO_ORIENT; });
    test("poi", function () { return !!tp(cam, ["ADBE Point of Interest", "Point of Interest"]); });
    test("camrot", function () { var p = tp(cam, ["ADBE Rotate X", "X Rotation"]); p.setValue(7); return near(p.value, 7); });
    test("camparent", function () { cam.parent = n1; return cam.parent != null; });
    var co = null;
    try { co = cam.property("ADBE Camera Options Group") || cam.property("Camera Options"); } catch (e2) { co = null; }
    var zdef = 0;
    try { zdef = Math.round(safeProp(co, ["ADBE Camera Zoom", "Zoom"]).value); } catch (e3) { zdef = 0; }
    put("zoomdef", zdef);
    test("zoom", function () { var p = safeProp(co, ["ADBE Camera Zoom", "Zoom"]); p.setValue(1234); return near(p.value, 1234); });
    test("dof", function () { var p = safeProp(co, ["ADBE Camera Depth of Field", "Depth of Field"]); p.setValue(1); return p.value == 1; });
    test("focus", function () { var p = safeProp(co, ["ADBE Camera Focus Distance", "Focus Distance"]); p.setValue(900); return near(p.value, 900); });
    test("aperture", function () { var p = safeProp(co, ["ADBE Camera Aperture", "Aperture"]); p.setValue(60); return near(p.value, 60); });
    test("mblayer", function () { n2.motionBlur = true; return n2.motionBlur === true; });
    test("mbcomp", function () { comp.motionBlur = true; return comp.motionBlur === true; });
    test("shutter", function () { comp.shutterAngle = 270; return near(comp.shutterAngle, 270); });
    test("expr", function () { var p = tp(n1, ["ADBE Rotate Z", "Rotation", "Z Rotation"]); p.expression = "value + 10";
        var v = p.valueAtTime(0.5, false); p.expression = ""; return near(v, 15); });
    test("wiggle", function () { var p = tp(n1, ["ADBE Rotate Z", "Rotation", "Z Rotation"]); p.expression = "wiggle(3,40)";
        var a = p.valueAtTime(0.3, false), b = p.valueAtTime(0.9, false); p.expression = ""; return !near(a, b); });
    test("text3d", function () { var t = comp.layers.addText("3D"); t.threeDLayer = true; return t.threeDLayer === true; });
    test("shape3d", function () { var s = comp.layers.addShape(); s.threeDLayer = true; return s.threeDLayer === true; });
    try { comp.remove(); put("clean", 1); } catch (e4) { put("clean", 0); }
    return "MS3D:" + R.join(";");
}
function MSCAM_APPLY(comp, opts) {
    var C = MSCAM_LIB(), o = opts || {}, rep = [], i, k;
    /* passi: lista di movimenti (sequenza) o il singolo movimento di sempre */
    var steps = [], rawSteps = (o.steps && o.steps.length) ? o.steps :
        [{ id: o.id, dur: o.dur, intensity: o.intensity, curve: o.curve, dir: o.dir }], skipped = 0;
    for (i = 0; i < rawSteps.length; i++) {
        var stp = rawSteps[i], sm = C.find(stp.id);
        if (i > 0 && sm.scene !== "base") { skipped++; continue; }   // i fly-through dispongono i layer: solo come primo passo
        steps.push({ id: sm.id, dur: stp.dur || sm.dur, intensity: stp.intensity, curve: stp.curve, dir: stp.dir,
                     when: stp.when, start: stp.start });
    }
    var m = C.find(steps[0].id), starts = C.seqStarts(steps);
    var demo = o.scene !== "sel";
    var fps = o.fps || 30, dur = C.seqDur(steps);
    var needDof = false, whip = false;
    for (i = 0; i < steps.length; i++) { var mi = C.find(steps[i].id); if (mi.needs === "dof") needDof = true; if (mi.cv === "picco") whip = true; }
    function tp(layer, names) { try { return safeProp(layer.property("ADBE Transform Group"), names); } catch (e) { return null; } }
    function setP(layer, names, v) { var p = tp(layer, names); if (p) { try { p.setValue(v); return p; } catch (e) {} } return null; }
    function is3dCapable(l) {
        try { if (l instanceof CameraLayer) return false; } catch (e) {}
        try { if (l instanceof LightLayer) return false; } catch (e2) {}
        return true;
    }
    if (demo) {
        try { comp = app.project.items.addComp("MS_Camera_" + (steps.length > 1 ? "Sequenza" : m.n).replace(/[^A-Za-z0-9]+/g, "_"), 1080, 1920, 1.0,
                  Math.max(5, Math.ceil(dur + 1.5)), fps); } catch (e0) {}
        try { comp.openInViewer(); } catch (e1) {}
    }
    if (!comp) return "nessuna composizione";
    try { fps = Math.round(1 / comp.frameDuration) || fps; } catch (eF) {}
    var W = comp.width, H = comp.height, cx = W / 2, cy = H / 2;
    var t0 = 0;
    if (!demo) { try { t0 = comp.time; } catch (eT) { t0 = 0; } }
    /* camera: prima di tutto, cosi' leggiamo lo zoom reale (= distanza D) */
    var D = C.dist(o.focal, W), zoomOK = false, cam = null, co = null, zprop = null;
    /* riapplicazione sulla stessa comp: sostituisce la camera Motion Studio precedente
       e lascia i layer alla profondita' gia' assegnata (niente doppia compensazione) */
    var hadRig = false, cont = false, base = null;
    /* Continua dall'indicatore: riusa il rig a un nodo esistente e prosegue dal suo stato a t0 */
    if (!demo && o.existing === "continue") {
        var oc = null, opn = null, orn = null;
        for (var ci = 1; ci <= comp.numLayers; ci++) {
            var cl2 = null; try { cl2 = comp.layer(ci); } catch (eCl) { cl2 = null; }
            if (!cl2) continue;
            if (cl2.name === "MS_Camera") oc = cl2; else if (cl2.name === "MS_Cam_Posizione") opn = cl2; else if (cl2.name === "MS_Cam_Rotazione") orn = cl2;
        }
        var okRig = false;
        try { okRig = !!(oc && opn && orn && oc.parent === orn && oc.autoOrient === AutoOrientType.NO_AUTO_ORIENT); } catch (eOk) { okRig = false; }
        if (okRig) {
            try {
                var cpv = tp(oc, ["ADBE Position", "Position"]).value, Dc = -(cpv.length > 2 ? cpv[2] : 0);
                var ocOpt = null; try { ocOpt = oc.property("ADBE Camera Options Group") || oc.property("Camera Options"); } catch (eCo) {}
                var at = function (pr, def) { try { return pr ? pr.valueAtTime(t0, false) : def; } catch (eA) { return def; } };
                var pv0 = at(tp(opn, ["ADBE Position", "Position"]), [cx, cy, 0]);
                var zp0 = safeProp(ocOpt, ["ADBE Camera Zoom", "Zoom"]), fp0 = safeProp(ocOpt, ["ADBE Camera Focus Distance", "Focus Distance"]);
                base = { px: pv0[0] - cx, py: pv0[1] - cy, pz: pv0.length > 2 ? pv0[2] : 0,
                         rx: at(tp(orn, ["ADBE Rotate X", "X Rotation"]), 0), ry: at(tp(orn, ["ADBE Rotate Y", "Y Rotation"]), 0),
                         rz: at(tp(orn, ["ADBE Rotate Z", "Rotation", "Z Rotation"]), 0),
                         crx: at(tp(oc, ["ADBE Rotate X", "X Rotation"]), 0), cry: at(tp(oc, ["ADBE Rotate Y", "Y Rotation"]), 0),
                         zm: Dc > 0 ? at(zp0, Dc) / Dc : 1, fo: 0 };
                if (fp0 && Dc > 0) { var fv = at(fp0, 0); if (fv > 0) base.fo = fv - Dc + base.pz; }
                if (Dc > 0) {
                    /* togli le chiavi del rig da t0 in poi: il nuovo movimento le sostituisce */
                    var rigProps = [tp(opn, ["ADBE Position", "Position"]), tp(orn, ["ADBE Rotate X", "X Rotation"]),
                        tp(orn, ["ADBE Rotate Y", "Y Rotation"]), tp(orn, ["ADBE Rotate Z", "Rotation", "Z Rotation"]),
                        tp(oc, ["ADBE Rotate X", "X Rotation"]), tp(oc, ["ADBE Rotate Y", "Y Rotation"]), zp0, fp0];
                    var eps = 0.5 / fps;
                    for (var rp = 0; rp < rigProps.length; rp++) {
                        var pr = rigProps[rp]; if (!pr) continue;
                        for (var kk = pr.numKeys; kk >= 1; kk--) if (pr.keyTime(kk) >= t0 - eps) pr.removeKey(kk);
                    }
                    cont = true; cam = oc; D = Dc;
                }
            } catch (eCont) { cont = false; base = null; }
        }
        rep.push(cont ? "camera proseguita da " + (Math.round(t0 * 100) / 100) + " s" :
                 (okRig ? "la camera esistente non si puo' proseguire qui: sostituita" : "nessuna camera da proseguire: ne creo una nuova"));
    }
    if (!demo && !cont) {
        for (var ri = comp.numLayers; ri >= 1; ri--) {
            var rl = null; try { rl = comp.layer(ri); } catch (eRl) { rl = null; }
            if (rl && (rl.name === "MS_Camera" || rl.name === "MS_Cam_Posizione" || rl.name === "MS_Cam_Rotazione")) {
                try { rl.remove(); hadRig = true; } catch (eRm) {}
            }
        }
        if (hadRig) rep.push("camera precedente sostituita");
    }
    if (!cont) cam = comp.layers.addCamera("MS_Camera", [cx, cy]);
    try { co = cam.property("ADBE Camera Options Group") || cam.property("Camera Options"); } catch (e2) {}
    zprop = safeProp(co, ["ADBE Camera Zoom", "Zoom"]);
    if (cont) zoomOK = !!zprop;
    else if (zprop) { try { zprop.setValue(D); zoomOK = Math.abs(zprop.value - D) < 0.5; } catch (e3) {} }
    if (!zoomOK && !cont) { try { if (zprop && zprop.value > 1) D = zprop.value; } catch (e4) {} }
    rep.push("zoom " + Math.round(D) + (zoomOK ? "" : " (non modificabile)"));
    /* layer della scena */
    var layers = [], sc = null;
    if (demo) {
        sc = C.scene(m.scene, D, W, H, o.text, o.accent);
        for (i = 0; i < sc.layers.length; i++) {   // dallo sfondo al primo piano: ogni nuovo layer va sopra
            var e = sc.layers[i], L = null;
            if (e.t === "text") L = msText(comp, e.txt, 0, 0, e.size, e.col, true);
            else if (e.t === "ellipse") L = msEllipse(comp, e.nm, 0, 0, e.w, e.h, e.col, null, 0);
            else L = msRect(comp, e.nm, 0, 0, e.w, e.h, e.r || 0, e.col, null, 0);
            try { L.name = e.nm; } catch (eN) {}
            if (e.flat) { setP(L, ["ADBE Position", "Position"], [W / 2, H / 2]); layers.push(L); continue; }   // sfondo 2D: fuori dal rig
            L.threeDLayer = true;
            var yoff = e.t === "text" ? e.size * 0.35 : 0;
            setP(L, ["ADBE Position", "Position"], [e.x, e.y + yoff * e.k, e.z]);
            setP(L, ["ADBE Scale", "Scale"], [100 * e.k, 100 * e.k, 100]);
            if (e.o != null) setP(L, ["ADBE Opacity", "Opacity"], e.o);
            if (e.bl) { try { var bf = safeAddEffect(L, ["Gaussian Blur", "ADBE Gaussian Blur 2"]); safeSet(bf, ["Blurriness", 1], e.bl); } catch (eG) {} }
            layers.push(L);
        }
        try { cam.moveToBeginning(); } catch (eM) {}
    } else {
        var sel = msSel(comp, false);
        for (i = 0; i < sel.length; i++) if (sel[i] !== cam && is3dCapable(sel[i]) && String(sel[i].name).indexOf("MS_Cam") !== 0) layers.push(sel[i]);
        if (!layers.length) for (i = 1; i <= comp.numLayers; i++) { var ly = comp.layer(i); if (ly !== cam && is3dCapable(ly) && String(ly.name).indexOf("MS_Cam") !== 0) layers.push(ly); }
        /* profondita' automatica: in alto nella pila = vicino. Compensazione (D+z)/D. */
        var nL = layers.length, spread = (m.scene === "base") ? 1550 : C.gap * Math.max(1, nL - 1);
        for (i = 0; i < nL; i++) {
            var lay = layers[i], was3D = false;
            try { was3D = lay.threeDLayer; } catch (e5) {}
            if (was3D && (!o.autoDepth || hadRig || cont)) continue;   // gia' sistemato da un'applicazione precedente
            try { lay.threeDLayer = true; } catch (e6) { continue; }
            var z = 0;
            if (o.autoDepth && nL > 1) {
                if (m.scene === "base") z = -350 + spread * i / (nL - 1);
                else z = C.gap * i;
            }
            var kz = (D + z) / D, pp = tp(lay, ["ADBE Position", "Position"]), ss = tp(lay, ["ADBE Scale", "Scale"]);
            try { var pv = pp.value; if (!pp.numKeys) pp.setValue([cx + (pv[0] - cx) * kz, cy + (pv[1] - cy) * kz, z]); } catch (e7) {}
            try { var sv = ss.value; if (!ss.numKeys) ss.setValue([sv[0] * kz, sv[1] * kz, (sv.length > 2 ? sv[2] : 100)]); } catch (e8) {}
        }
        rep.push(layers.length + " layer 3D");
    }
    /* stato per fotogramma */
    var nFr = Math.max(1, Math.round(dur * fps)), S = [];
    var op = { focal: o.focal, W: W, H: H, n: sc ? sc.n : Math.max(2, layers.length) };
    if (cont) op.focal = D / W * 36;   // stessa distanza della camera esistente
    for (k = 0; k <= nFr; k++) {
        var s = C.seq(steps, k / fps, op, base, starts);
        s.pz0 = s.pz;
        if (!zoomOK && s.zm !== 1) { s.pz += D * (1 - 1 / s.zm); s.zm = 1; }  // niente zoom: dolly equivalente sul soggetto
        S.push(s);
    }
    function varies(key) { if (cont) return true;   // proseguendo, ogni proprieta' del rig riparte da t0
        for (var q = 1; q < S.length; q++) if (Math.abs(S[q][key] - S[0][key]) > 1e-4) return true; return false; }
    /* rig a due null + camera a un nodo */
    var rig = false, pos = null, rot = null;
    if (cont) { pos = opn; rot = orn; rig = true; }
    else try {
        pos = comp.layers.addNull(); pos.name = "MS_Cam_Posizione"; pos.threeDLayer = true;
        rot = comp.layers.addNull(); rot.name = "MS_Cam_Rotazione"; rot.threeDLayer = true;
        setP(pos, ["ADBE Position", "Position"], [cx, cy, 0]);
        rot.parent = pos;
        var an = tp(pos, ["ADBE Anchor Point", "Anchor Point"]).value;
        setP(rot, ["ADBE Position", "Position"], [an[0], an[1], an.length > 2 ? an[2] : 0]);
        cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
        cam.parent = rot;
        var an2 = tp(rot, ["ADBE Anchor Point", "Anchor Point"]).value;
        setP(cam, ["ADBE Position", "Position"], [an2[0], an2[1], (an2.length > 2 ? an2[2] : 0) - D]);
        rig = cam.parent != null && cam.autoOrient === AutoOrientType.NO_AUTO_ORIENT;
    } catch (e9) { rig = false; }
    var props = [];
    /* riduzione keyframe: tiene solo le chiavi necessarie perche' l'interpolazione lineare
       resti entro "tol" dal valore calcolato a OGNI fotogramma (Douglas-Peucker) */
    function msKeepKeys(vals, tol) {
        var n = vals.length, keep = [], st = [0, n - 1], i, a, b, k, e, w, worst, wi;
        for (i = 0; i < n; i++) keep.push(i === 0 || i === n - 1);
        if (!(tol > 0)) { for (i = 0; i < n; i++) keep[i] = true; return keep; }
        while (st.length) {
            b = st.pop(); a = st.pop(); worst = 0; wi = -1;
            for (i = a + 1; i < b; i++) {
                w = (i - a) / (b - a);
                if (typeof vals[i] === "number") e = Math.abs(vals[a] + (vals[b] - vals[a]) * w - vals[i]);
                else { e = 0; for (k = 0; k < vals[i].length; k++) e = Math.max(e, Math.abs(vals[a][k] + (vals[b][k] - vals[a][k]) * w - vals[i][k])); }
                if (e > worst) { worst = e; wi = i; }
            }
            if (wi > 0 && worst > tol) { keep[wi] = true; st.push(a, wi, wi, b); }
        }
        return keep;
    }
    var keysAll = 0, keysSet = 0;
    function setKeys(prop, vals, tol) {
        var keep = msKeepKeys(vals, tol);
        for (var q = 0; q < vals.length; q++) {
            keysAll++;
            if (!keep[q]) continue;
            try { prop.setValueAtTime(t0 + q / fps, vals[q]); keysSet++; } catch (eB) { return false; }
        }
        props.push(prop); return true;
    }
    function bake(prop, fn, tol) {
        if (!prop) return false;
        var vals = [];
        for (var q = 0; q < S.length; q++) vals.push(fn(S[q]));
        return setKeys(prop, vals, tol == null ? 0.25 : tol);
    }
    if (rig) {
        rep.push(cont ? "rig esistente" : "rig 2 null + camera 1 nodo");
        if (varies("px") || varies("py") || varies("pz"))
            bake(tp(pos, ["ADBE Position", "Position"]), function (s) { return [cx + s.px, cy + s.py, s.pz]; });
        if (varies("rx")) bake(tp(rot, ["ADBE Rotate X", "X Rotation"]), function (s) { return s.rx; }, 0.02);
        if (varies("ry")) bake(tp(rot, ["ADBE Rotate Y", "Y Rotation"]), function (s) { return s.ry; }, 0.02);
        if (varies("rz")) bake(tp(rot, ["ADBE Rotate Z", "Rotation", "Z Rotation"]), function (s) { return s.rz; }, 0.02);
        if (varies("crx")) bake(tp(cam, ["ADBE Rotate X", "X Rotation"]), function (s) { return s.crx; }, 0.02);
        if (varies("cry")) bake(tp(cam, ["ADBE Rotate Y", "Y Rotation"]), function (s) { return s.cry; }, 0.02);
    } else {
        /* fallback: camera a due nodi, posizione e punto di interesse cotti in coordinate mondo */
        rep.push("fallback camera 2 nodi");
        try { if (pos) pos.remove(); if (rot) rot.remove(); } catch (eR) {}
        try { cam.parent = null; } catch (eP) {}
        try { cam.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST; } catch (eO) {}   // il punto di interesse torna attivo
        var d2r = Math.PI / 180;
        var rotv = function (v, ax, ay, az) {   // X poi Y poi Z
            var x = v[0], y = v[1], z = v[2], c, s, t;
            c = Math.cos(ax * d2r); s = Math.sin(ax * d2r); t = y * c - z * s; z = y * s + z * c; y = t;
            c = Math.cos(ay * d2r); s = Math.sin(ay * d2r); t = x * c + z * s; z = -x * s + z * c; x = t;
            c = Math.cos(az * d2r); s = Math.sin(az * d2r); t = x * c - y * s; y = x * s + y * c; x = t;
            return [x, y, z];
        };
        var world = function (s, local) {
            var v = rotv(local, s.rx, s.ry, s.rz);
            return [cx + s.px + v[0], cy + s.py + v[1], s.pz + v[2]];
        };
        bake(tp(cam, ["ADBE Position", "Position"]), function (s) { return world(s, [0, 0, -D]); });
        bake(tp(cam, ["ADBE Point of Interest", "Point of Interest"]), function (s) {
            var f = rotv([0, 0, D], s.crx, s.cry, 0);       // direzione di sguardo con tilt/pan camera
            return world(s, [f[0], f[1], f[2] - D]); });
        if (varies("rz")) bake(tp(cam, ["ADBE Rotate Z", "Rotation", "Z Rotation"]), function (s) { return s.rz; }, 0.02);
    }
    if (zoomOK && varies("zm")) bake(zprop, function (s) { return D * s.zm; });
    /* profondita' di campo */
    if (o.dof || needDof) {
        var dofOK = false;
        try {
            safeSet(co, ["ADBE Camera Depth of Field", "Depth of Field"], 1);
            safeSet(co, ["ADBE Camera Aperture", "Aperture"], Math.round(D * 0.08));
            safeSet(co, ["ADBE Camera Blur Level", "Blur Level"], 100);
            var fprop = safeProp(co, ["ADBE Camera Focus Distance", "Focus Distance"]);
            dofOK = bake(fprop, function (s) { return Math.max(1, D - s.pz + s.fo); });
        } catch (eD) {}
        rep.push(dofOK ? "profondità di campo" : "profondità di campo non disponibile");
    }
    /* sfocatura di movimento */
    if (o.mb) {
        var mbOK = false;
        try { comp.motionBlur = true; mbOK = true; } catch (eC) {}
        try { comp.shutterAngle = whip ? 270 : 180; } catch (eS) {}
        for (i = 0; i < layers.length; i++) { try { layers[i].motionBlur = true; } catch (eL) { mbOK = false; } }
        rep.push(mbOK ? "motion blur" : "motion blur non disponibile");
    }
    /* dissolvenza vicino alla camera, identica alla preview: opacita' = base * clamp((qz-40)/220) */
    var nearN = 0;
    (function () {
        var r = Math.PI / 180;
        function rz(v, a, b, c, inv) {   // X poi Y poi Z; inv: Z^-1, Y^-1, X^-1
            var x = v[0], y = v[1], z = v[2], k, cs, sn, t, ord = inv ? [2, 1, 0] : [0, 1, 2], ang = [a, b, c];
            for (k = 0; k < 3; k++) {
                var ax = ord[k], g = (inv ? -1 : 1) * ang[ax] * r; cs = Math.cos(g); sn = Math.sin(g);
                if (ax === 0) { t = y * cs - z * sn; z = y * sn + z * cs; y = t; }
                else if (ax === 1) { t = x * cs + z * sn; z = -x * sn + z * cs; x = t; }
                else { t = x * cs - y * sn; y = x * sn + y * cs; x = t; }
            }
            return [x, y, z];
        }
        function qz(s, P) {
            var c0 = rz([0, 0, -D], s.rx, s.ry, s.rz, false);
            var q = [P[0] - (cx + s.px + c0[0]), P[1] - (cy + s.py + c0[1]), P[2] - (s.pz + c0[2])];
            q = rz(q, s.rx, s.ry, s.rz, true); q = rz(q, s.crx, s.cry, 0, true);
            return q[2];
        }
        for (var li = 0; li < layers.length; li++) {
            var Ly = layers[li], P = null, base = 100, opP = null;
            try { opP = tp(Ly, ["ADBE Opacity", "Opacity"]); } catch (eO) { opP = null; }
            if (!opP) continue;
            try { if (opP.numKeys > 0) continue; base = opP.value; } catch (eV) { continue; }
            if (sc && sc.layers[li]) { var e = sc.layers[li]; if (e.flat) continue; P = [e.x, e.y, e.z]; }
            else { try { P = tp(Ly, ["ADBE Position", "Position"]).value; if (P.length < 3) P = [P[0], P[1], 0]; } catch (eP) { P = null; } }
            if (!P) continue;
            var vals = [], near = false;
            for (var q2 = 0; q2 < S.length; q2++) {
                var z = qz(S[q2], P), f = Math.max(0, Math.min(1, (z - 40) / 220));
                if (f < 1) near = true; vals.push(base * f);
            }
            if (!near) continue;
            if (setKeys(opP, vals, 0.5)) nearN++;
        }
    })();
    if (nearN) rep.push("dissolvenza vicino alla camera su " + nearN + " livelli");
    if (keysAll) rep.push("keyframe " + keysSet + " invece di " + keysAll);
    /* chiavi lineari tra fotogrammi cotti: nessun easing doppio */
    for (i = 0; i < props.length; i++) {
        try { for (k = 1; k <= props[i].numKeys; k++) props[i].setInterpolationTypeAtKey(k, KeyframeInterpolationType.LINEAR); } catch (eI) {}
    }
    if (o.out) { o.out.comp = comp; o.out.cam = cam; o.out.pos = pos; o.out.rot = rot; o.out.D = D; o.out.rig = rig;
                 o.out.zoomOK = zoomOK; o.out.layers = layers; o.out.t0 = t0; o.out.op = op;
                 o.out.steps = steps; o.out.starts = starts; o.out.base = base; o.out.cont = cont; o.out.dur = dur; }   // usato dal collaudo
    if (skipped) rep.push(skipped + " fly-through ignorati (solo come primo movimento)");
    var title = m.n;
    if (steps.length > 1) {
        var nm = []; for (i = 0; i < steps.length; i++) nm.push(C.find(steps[i].id).n);
        title = "Sequenza di " + steps.length + " movimenti (" + nm.join(" → ") + "), " + (Math.round(dur * 100) / 100) + " s";
    }
    return title + " — " + rep.join(", ") + ", " + (nFr + 1) + " fotogrammi";
}

function MSTEST_BATCH(kind, names, opts) {
    var o = opts || {}, R = [], okN = 0, koN = 0, warnN = 0, png = 0, pngErr = "";
    var dir = null, dirPath = "", t00 = new Date().getTime();
    function line(s) { R.push(s); }
    function isArr(v) { return v != null && typeof v === "object" && typeof v.length === "number"; }
    function f2(v) {
        if (v == null) return "null";
        if (isArr(v)) { var a = []; for (var i = 0; i < v.length; i++) a.push(Math.round(v[i] * 100) / 100); return "[" + a.join(",") + "]"; }
        if (typeof v === "number") return String(Math.round(v * 100) / 100);
        return String(v);
    }
    function diff(a, b) {
        if (a == null || b == null) return 1e9;
        if (isArr(b)) { var m = 0; for (var i = 0; i < b.length; i++) { var d = Math.abs((a[i] == null ? 1e9 : a[i]) - b[i]); if (d > m) m = d; } return m; }
        var d0 = Math.abs(a - b);
        return (d0 === d0) ? d0 : 1e9;   // NaN = valore illeggibile: conta come errore
    }
    function safeName(s) { return String(s).replace(/[^A-Za-z0-9]+/g, "_"); }
    /* cartella di output (rapporto + PNG) */
    function tryDir(p) {
        try {
            if (!p) return false;
            var f = new Folder(p); if (!f.exists) f.create();
            if (!f.exists) return false;
            var t = new File(p + "/_scrivibile.txt");
            if (!t.open("w")) return false; t.write("ok"); t.close(); try { t.remove(); } catch (eR) {}
            dir = f; dirPath = p; return true;
        } catch (e) { return false; }
    }
    var cands = [];
    if (o.folder) cands.push(o.folder);
    try { if (app.project.file) cands.push(app.project.file.parent.fsName + "/MotionStudio_Collaudo"); } catch (e0) {}
    try { cands.push(Folder.myDocuments.fsName + "/MotionStudio_Collaudo"); } catch (e1) {}
    try { cands.push(Folder.temp.fsName + "/MotionStudio_Collaudo"); } catch (e2) {}
    for (var ci = 0; ci < cands.length && !dir; ci++) tryDir(cands[ci]);
    function shot(comp, t, name) {
        if (o.frames === false || !dir) return;
        try { comp.saveFrameToPng(t, new File(dirPath + "/" + name + ".png")); png++; }
        catch (e) { if (!pngErr) pngErr = String(e); }
    }
    /* cartella di progetto per le comp di prova */
    var pf = null;
    try {
        for (var it = 1; it <= app.project.numItems; it++) {
            var x = app.project.item(it);
            if (x && x.name === "MS Collaudo" && !x.layers) { pf = x; break; }
        }
        if (!pf) pf = app.project.items.addFolder("MS Collaudo");
    } catch (eF) { pf = null; }
    function park(comp) {
        if (o.keep === false) { try { comp.remove(); } catch (e) {} return; }
        try { if (pf) comp.parentFolder = pf; } catch (e2) {}
    }
    function verdict(kindLbl, name, errs, warns, info) {
        if (errs.length) koN++; else okN++;
        warnN += warns.length;
        line((errs.length ? "KO " : "OK ") + kindLbl + " | " + name + " | " + info +
             (errs.length ? " | ERRORI: " + errs.join("; ") : "") + (warns.length ? " | AVVISI: " + warns.join("; ") : ""));
    }
    function tg(layer, names) { try { return safeProp(layer.property("ADBE Transform Group"), names); } catch (e) { return null; } }
    function vat(prop, t) { try { return prop.valueAtTime(t, false); } catch (e) { return null; } }

    /* ================= TESTO ================= */
    function testText(name) {
        var L = MSFX_LIB(), p = L.find(name), errs = [], warns = [], info = "";
        var op = o.textOpts || {};
        var sample = p.k === "count" ? "10" : (p.u === "l" ? "Motion\rStudio" : "Motion Studio");
        var fps = 30, frames = 24, T = 0, comp = null, layer = null, res = null;
        try {
            T = L.total(p, sample, frames, fps, op);
            comp = app.project.items.addComp("MST_Testo_" + safeName(p.n), 1080, 1920, 1.0, Math.max(1, T + 0.6), fps);
            try { msRect(comp, "Sfondo", 540, 960, 1080, 1920, 0, [0.04, 0.05, 0.09], null, 0); } catch (eB) {}
            layer = msText(comp, sample, 540, 1000, 120, [1, 1, 1], true);
            res = MSFX_APPLY(comp, layer, p.n, { frames: frames, startTime: 0, intensity: op.intensity, dir: op.dir, order: op.order,
                seed: op.seed, stagger: op.stagger, ease: op.ease, mode: op.mode, hold: op.hold, color: op.color, accent: op.accent });
        } catch (eA) { errs.push("eccezione in applicazione: " + eA); }
        if (!layer) { verdict("testo", p.n, errs.length ? errs : ["layer non creato"], warns, ""); if (comp) park(comp); return; }
        var tp = null, srcP = null, doc = null, fs = 120, base = [1, 1, 1];
        try { tp = layer.property("ADBE Text Properties"); srcP = tp.property("ADBE Text Document"); doc = srcP.value; fs = doc.fontSize || 120; } catch (eD) { errs.push("documento testo illeggibile: " + eD); }
        try { if (doc && doc.fillColor) base = [doc.fillColor[0], doc.fillColor[1], doc.fillColor[2]]; } catch (eC) {}
        if (op.color && diff(base, op.color) > 0.01) errs.push("colore testo letto " + f2(base) + " atteso " + f2(op.color));
        if (p.k) {
            /* testo sorgente: confronto del testo a ogni chiave */
            var stepF = p.k === "count" ? fps : 2, F = Math.max(1, Math.ceil(T * fps)), bad = 0, first = "";
            for (var f = 0; f <= F; f += stepF) {
                var got = null; try { got = srcP.valueAtTime(f / fps, false).text; } catch (eV) { got = null; }
                var exp = L.textAt(p, sample, f / fps, frames, fps);
                if (String(got).replace(/\r/g, "") !== exp.replace(/\r/g, "")) { bad++; if (!first) first = "t=" + f2(f / fps) + " letto «" + got + "» atteso «" + exp + "»"; }
            }
            if (bad) errs.push(bad + " fotogrammi di testo diversi (" + first + ")");
            info = "testo sorgente, " + (res ? res.keys : "?") + " chiavi";
            shot(comp, Math.min(T * 0.5, comp.duration - 0.04), "testo_" + safeName(p.n) + "_meta");
            shot(comp, Math.min(T + 0.2, comp.duration - 0.04), "testo_" + safeName(p.n) + "_fine");
            verdict("testo", p.n, errs, warns, info); park(comp); return;
        }
        /* per unita': animatori, selettori, valori calcolati da EffectCraft */
        var units = L.units(p, sample), n = units.length, F2 = Math.max(1, Math.ceil(T * fps));
        var basedOn = p.u === "w" ? 3 : (p.u === "l" ? 4 : 1);
        var accent = (op.accent && p.col) ? op.accent : p.col, B = L.blank();
        function val(st, mn) {
            if (mn === "ADBE Text Position 3D") return [st.x * fs, st.y * fs, 0];
            if (mn === "ADBE Text Scale 3D") return [st.s * st.sx / 100, st.s * st.sy / 100, 100];
            if (mn === "ADBE Text Blur") return [st.b * fs, st.b * fs];
            if (mn === "ADBE Text Fill Color") { var cc = accent || base; return [base[0] + (cc[0] - base[0]) * st.c, base[1] + (cc[1] - base[1]) * st.c, base[2] + (cc[2] - base[2]) * st.c]; }
            if (mn === "ADBE Text Rotation") return st.r; if (mn === "ADBE Text Opacity") return st.o; if (mn === "ADBE Text Skew") return st.k;
            return null;
        }
        function tol(mn) { return mn === "ADBE Text Fill Color" ? 0.02 : (mn === "ADBE Text Position 3D" ? 1.0 : 0.6); }
        var anims = null, na = 0;
        try { anims = tp.property("ADBE Text Animators"); na = anims.numProperties; } catch (eN) { errs.push("animatori illeggibili: " + eN); }
        if (res && na !== res.animators) errs.push("animatori letti " + na + ", creati " + res.animators);
        if (basedOn !== 1) {
            try { var ao = msAnchorGroupingProp(tp).value;
                if (ao !== (basedOn === 3 ? 2 : 3)) errs.push("raggruppamento ancoraggio letto " + ao + " atteso " + (basedOn === 3 ? 2 : 3));
            } catch (eG) { warns.push("raggruppamento ancoraggio non leggibile (scala/rotazione per parola potrebbero ruotare sul carattere)"); }
        }
        /* controllo a OGNI fotogramma: i keyframe sono ridotti, l'interpolazione deve restare fedele */
        var checkF = []; for (var cf = 0; cf <= F2; cf++) checkF.push(cf);
        var states = {}, maxErr = 0, worst = "", nChecked = 0, selBad = 0, selFirst = "", noKeys = 0;
        for (var c = 0; c < checkF.length; c++) states[checkF[c]] = L.states(p, sample, checkF[c] / fps, frames, fps, op);
        for (var a = 1; a <= na; a++) {
            var an = null, ui = -1;
            try { an = anims.property(a); var nm = String(an.name); ui = parseInt(nm.substring(nm.lastIndexOf("_") + 1), 10) - 1; } catch (eA2) {}
            if (!an) continue;
            if (!(ui >= 0 && ui < n)) { warns.push("animatore " + a + ": indice unita' non ricavabile dal nome"); continue; }
            /* selettore */
            try {
                var rg = an.property("ADBE Text Selectors").property(1);
                var s0 = rg.property("ADBE Text Percent Start").value, s1 = rg.property("ADBE Text Percent End").value;
                if (Math.abs(s0 - ui / n * 100) > 0.01 || Math.abs(s1 - (ui + 1) / n * 100) > 0.01) {
                    selBad++; if (!selFirst) selFirst = "unita' " + (ui + 1) + ": inizio " + f2(s0) + " fine " + f2(s1) + " attesi " + f2(ui / n * 100) + "/" + f2((ui + 1) / n * 100); }
                var adv = rg.property("advanced");
                var bo = adv.property("basedOn").value, sh = null, sm = adv.property("smoothness").value;
                try { sh = adv.property("shape").value; } catch (eSh) {}
                if (bo !== basedOn) { selBad++; if (!selFirst) selFirst = "basato su letto " + bo + " atteso " + basedOn; }
                if (sh != null && sh !== 1) { selBad++; if (!selFirst) selFirst = "forma letta " + sh + " attesa 1 (quadrata)"; }
                if (Math.abs(sm) > 0.01) { selBad++; if (!selFirst) selFirst = "morbidezza letta " + sm + " attesa 0"; }
            } catch (eS) { selBad++; if (!selFirst) selFirst = "selettore illeggibile: " + eS; }
            /* proprieta' animate */
            var props = null;
            try { props = an.property("ADBE Text Animator Properties"); } catch (eP) {}
            if (!props) continue;
            for (var q = 1; q <= props.numProperties; q++) {
                var pr = props.property(q), mn = "";
                try { mn = pr.matchName; } catch (eM) {}
                if (mn === "ADBE Text Skew Axis") continue;   // aggiunta da EffectCraft insieme a Skew, resta a 0
                if (val(B, mn) === null) { warns.push("proprieta' sconosciuta " + mn); continue; }
                var nk = 0; try { nk = pr.numKeys; } catch (eK) {}
                if (!nk) { noKeys++; continue; }
                for (var c2 = 0; c2 < checkF.length; c2++) {
                    var ff = checkF[c2], got2 = vat(pr, ff / fps), exp2 = val(states[ff][ui], mn), d = diff(got2, exp2);
                    nChecked++;
                    if (d > tol(mn) && d > maxErr) { maxErr = d; worst = mn.replace("ADBE Text ", "") + " unita' " + (ui + 1) + " t=" + f2(ff / fps) + " letto " + f2(got2) + " atteso " + f2(exp2); }
                }
                if (p.loop) {
                    var ex = ""; try { ex = pr.expression; } catch (eE) {}
                    if (String(ex).indexOf("loopOut") < 0) errs.push("loopOut non impostato");
                    else {
                        var k1 = pr.keyTime(1), kN = pr.keyTime(nk), per = kN - k1;
                        if (per > 0) { var va = vat(pr, k1 + per * 0.37), vb = vat(pr, k1 + per * 1.37);
                            if (diff(va, vb) > tol(mn)) errs.push("loopOut non ripete: " + f2(va) + " vs " + f2(vb)); }
                    }
                }
            }
        }
        if (selBad) errs.push(selBad + " selettori errati (" + selFirst + ")");
        if (noKeys) errs.push(noKeys + " proprieta' senza keyframe");
        if (maxErr > 0) errs.push("valore diverso dal motore: " + worst);
        /* effetti */
        var fx = p.fx || {};
        if (fx.glow || fx.turb) { var ne = 0; try { ne = layer.property("ADBE Effect Parade").numProperties; } catch (eX) {}
            if (!ne) errs.push("effetto " + (fx.glow ? "glow" : "turbulent displace") + " assente"); }
        if (fx.mask) { var nmk = 0; try { nmk = layer.property("ADBE Mask Parade").numProperties; } catch (eX2) {}
            if (nmk !== 1) errs.push("maschera attesa 1, trovate " + nmk + " (sourceRectAtTime?)"); }
        info = (res ? res.animators + " animatori, " + res.keys + " chiavi" : "") + ", " + nChecked + " valori confrontati";
        var mid = Math.min(T * 0.5, comp.duration - 0.04);
        shot(comp, Math.min(0.25, comp.duration - 0.04), "testo_" + safeName(p.n) + "_inizio");
        shot(comp, mid, "testo_" + safeName(p.n) + "_meta");
        shot(comp, Math.min(T + 0.2, comp.duration - 0.04), "testo_" + safeName(p.n) + "_fine");
        verdict("testo", p.n + (o.label ? " [" + o.label + "]" : ""), errs, warns, info);
        park(comp);
    }

    /* ================= CAMERA ================= */
    var d2r = Math.PI / 180;
    function rotv(v, ax, ay, az) {
        var x = v[0], y = v[1], z = v[2], c, s, t;
        c = Math.cos(ax * d2r); s = Math.sin(ax * d2r); t = y * c - z * s; z = y * s + z * c; y = t;
        c = Math.cos(ay * d2r); s = Math.sin(ay * d2r); t = x * c + z * s; z = -x * s + z * c; x = t;
        c = Math.cos(az * d2r); s = Math.sin(az * d2r); t = x * c - y * s; y = x * s + y * c; x = t;
        return [x, y, z];
    }
    function rotvT(v, ax, ay, az) {   // inversa: Z^-1, poi Y^-1, poi X^-1
        var x = v[0], y = v[1], z = v[2], c, s, t;
        c = Math.cos(-az * d2r); s = Math.sin(-az * d2r); t = x * c - y * s; y = x * s + y * c; x = t;
        c = Math.cos(-ay * d2r); s = Math.sin(-ay * d2r); t = x * c + z * s; z = -x * s + z * c; x = t;
        c = Math.cos(-ax * d2r); s = Math.sin(-ax * d2r); t = y * c - z * s; z = y * s + z * c; y = t;
        return [x, y, z];
    }
    /* proiezione attesa (stessa matematica della preview) */
    function project(s, D, W, H, P) {
        var cx = W / 2, cy = H / 2;
        var camW = rotv([0, 0, -D], s.rx, s.ry, s.rz);
        camW = [cx + s.px + camW[0], cy + s.py + camW[1], s.pz + camW[2]];
        var q = [P[0] - camW[0], P[1] - camW[1], P[2] - camW[2]];
        q = rotvT(q, s.rx, s.ry, s.rz);
        q = rotvT(q, s.crx, s.cry, 0);
        if (q[2] <= 1) return null;
        var Z = D * s.zm;
        return [cx + q[0] * Z / q[2], cy + q[1] * Z / q[2]];
    }
    /* spec: id di un movimento, oppure { n, steps:[...] } (sequenza) o
       { n, first:{id,...}, at: secondi, steps:[...] } (prosegue una camera esistente) */
    function testCam(spec) {
        var C = MSCAM_LIB(), isObj = typeof spec === "object" && spec, errs = [], warns = [], out = {}, res = "";
        var m = C.find(isObj ? (spec.first ? spec.first.id : spec.steps[0].id) : spec), label = isObj ? spec.n : m.n;
        var copt = o.camOpts || {}, comp0 = null, firstOut = {};
        var ao = { id: m.id, fps: 30, focal: copt.focal || 35, intensity: copt.intensity, dir: copt.dir, curve: copt.curve,
                   mb: copt.mb !== false, dof: !!copt.dof, scene: "demo", text: "MOTION STUDIO", accent: [0, 0.443, 0.89], out: out };
        if (isObj && spec.steps) ao.steps = spec.steps;
        if (isObj && spec.first) {
            /* comp con un testo, prima camera, poi si prosegue dall'indicatore */
            try {
                comp0 = app.project.items.addComp("MST_Continua", 1080, 1920, 1.0, 10, 30);
                var tl = msText(comp0, "CONTINUA", 0, 0, 160, [1, 1, 1], true);
                try { tl.name = "MS_Titolo"; } catch (eTn) {}
                tg(tl, ["ADBE Position", "Position"]).setValue([540, 960]);
                MSCAM_APPLY(comp0, { id: spec.first.id, dur: spec.first.dur, fps: 30, focal: 35, scene: "sel", autoDepth: true, out: firstOut });
                try { comp0.time = spec.at; } catch (eTm) { warns.push("indicatore del tempo non spostabile: prosegue da 0"); }
                ao.scene = "sel"; ao.existing = "continue"; ao.autoDepth = true; ao.mb = false;
                res = MSCAM_APPLY(comp0, ao);
            } catch (eC0) { errs.push("eccezione in applicazione: " + eC0); }
            if (!out.cont) errs.push("la camera non e' stata proseguita: " + res);
        } else {
            try { res = MSCAM_APPLY(null, ao); } catch (eA) { errs.push("eccezione in applicazione: " + eA); }
        }
        var comp = out.comp;
        if (!comp) { verdict("camera", label, errs.length ? errs : ["comp non creata: " + res], warns, ""); return; }
        try { comp.name = "MST_Camera_" + safeName(label); } catch (eNm) {}
        var W = comp.width, H = comp.height, cx = W / 2, cy = H / 2, D = out.D, dur = out.dur, T0 = out.t0 || 0;
        var cam = out.cam, pos = out.pos, rot = out.rot;
        if (out.rig) {
            try { if (cam.parent !== rot) errs.push("camera non figlia del null rotazione"); } catch (eP) { warns.push("parent camera non leggibile"); }
            try { if (cam.autoOrient !== AutoOrientType.NO_AUTO_ORIENT) errs.push("camera non a un nodo"); } catch (eO) {}
        }
        var co = null; try { co = cam.property("ADBE Camera Options Group") || cam.property("Camera Options"); } catch (eC) {}
        var zp = safeProp(co, ["ADBE Camera Zoom", "Zoom"]);
        /* proiezione di due layer tramite espressione toComp (cio' che EffectCraft mostra davvero) */
        var probes = [], targets = ["MS_Titolo", "MS_PrimoPiano_1", "MS_Testo_2", "MS_Parola_2"];
        for (var ti = 0; ti < targets.length; ti++) {
            var lay = null; try { lay = comp.layer(targets[ti]); } catch (eL) {}
            if (!lay) continue;
            try {
                var nl = comp.layers.addNull(); nl.name = "MST_Proiezione_" + targets[ti];
                var pp = tg(nl, ["ADBE Position", "Position"]), st0 = pp.value;
                pp.expression = "var p = thisComp.layer(\"" + targets[ti] + "\").toComp([0,0,0]); [p[0], p[1]]";
                var lp = tg(lay, ["ADBE Position", "Position"]).value;
                probes.push({ nm: targets[ti], prop: pp, P: [lp[0], lp[1], lp[2]], st: [st0[0], st0[1]] });
                try { nl.enabled = false; } catch (eEn) {}
            } catch (eX) { warns.push("espressione toComp non disponibile: " + eX); break; }
        }
        var exprDead = 0, tms = [], maxR = 0, worstR = "", maxP = 0, worstP = "", nP = 0, nFr = Math.round(dur * 30);
        var pf = {}; pf[0] = 1; pf[Math.round(nFr * 0.25)] = 1; pf[Math.round(nFr * 0.5)] = 1; pf[Math.round(nFr * 0.75)] = 1; pf[nFr] = 1;
        for (var fr = 0; fr <= nFr; fr++) tms.push(fr / 30);   // valori del rig a ogni fotogramma, proiezione in 5 punti
        /* proseguendo: prima dell'indicatore il rig deve restare quello della prima camera */
        if (out.cont && T0 > 0) {
            var nPre = Math.round(T0 * 30), fs = { dur: spec.first.dur || C.find(spec.first.id).dur, W: W, H: H, focal: 35 };
            for (var pk = 0; pk < nPre; pk++) {
                var tp0 = pk / 30, s0 = C.state(spec.first.id, tp0, fs);
                var dpre = diff(vat(tg(pos, ["ADBE Position", "Position"]), tp0), [cx + s0.px, cy + s0.py, s0.pz]);
                if (dpre > 0.6 && dpre > maxR) { maxR = dpre; worstR = "prima camera alterata t=" + f2(tp0); }
            }
        }
        for (var k = 0; k < tms.length; k++) {
            var t = Math.round(tms[k] * 30) / 30, s = C.seq(out.steps, t, out.op, out.base, out.starts);
            if (!out.zoomOK && s.zm !== 1) { s.pz += D * (1 - 1 / s.zm); s.zm = 1; }
            var chk = [];
            if (out.rig) {
                chk.push(["posizione rig", vat(tg(pos, ["ADBE Position", "Position"]), T0 + t), [cx + s.px, cy + s.py, s.pz], 0.6]);
                chk.push(["rotazione X rig", vat(tg(rot, ["ADBE Rotate X", "X Rotation"]), T0 + t), s.rx, 0.05]);
                chk.push(["rotazione Y rig", vat(tg(rot, ["ADBE Rotate Y", "Y Rotation"]), T0 + t), s.ry, 0.05]);
                chk.push(["rotazione Z rig", vat(tg(rot, ["ADBE Rotate Z", "Rotation", "Z Rotation"]), T0 + t), s.rz, 0.05]);
                chk.push(["tilt camera", vat(tg(cam, ["ADBE Rotate X", "X Rotation"]), T0 + t), s.crx, 0.05]);
                chk.push(["pan camera", vat(tg(cam, ["ADBE Rotate Y", "Y Rotation"]), T0 + t), s.cry, 0.05]);
            } else {
                var wv = rotv([0, 0, -D], s.rx, s.ry, s.rz);
                chk.push(["posizione camera", vat(tg(cam, ["ADBE Position", "Position"]), T0 + t), [cx + s.px + wv[0], cy + s.py + wv[1], s.pz + wv[2]], 0.6]);
            }
            if (zp && out.zoomOK) chk.push(["zoom", vat(zp, T0 + t), D * s.zm, 0.6]);
            for (var c = 0; c < chk.length; c++) {
                var dd = diff(chk[c][1], chk[c][2]);
                if (dd > chk[c][3] && dd > maxR) { maxR = dd; worstR = chk[c][0] + " t=" + f2(t) + " letto " + f2(chk[c][1]) + " atteso " + f2(chk[c][2]); }
            }
            for (var pi = 0; pi < probes.length && pf[k]; pi++) {
                var exp = project(s, D, W, H, probes[pi].P), got = vat(probes[pi].prop, T0 + t);
                if (!exp || !got) continue;
                if (diff(got, probes[pi].st) < 1e-6) { exprDead++; continue; }   // espressione non valutata: valore statico
                nP++;
                var dp = diff(got, exp);
                if (dp > maxP) { maxP = dp; worstP = probes[pi].nm + " t=" + f2(t) + " su schermo " + f2(got) + " preview " + f2(exp); }
            }
        }
        if (maxR > 0) errs.push("rig diverso dal motore: " + worstR);
        if (probes.length && !nP) warns.push("proiezione non verificabile: EffectCraft non ha valutato l'espressione toComp" + (exprDead ? "" : " (nessun valore)"));
        if (maxP > 3) errs.push("PREVIEW DIVERSA da EffectCraft di " + f2(maxP) + " px: " + worstP);
        if (ao.mb) { try { if (!comp.motionBlur) warns.push("motion blur comp non attivo"); } catch (eMb) {} }
        var anyDof = false; for (var sd = 0; sd < out.steps.length; sd++) if (C.find(out.steps[sd].id).needs === "dof") anyDof = true;
        if (anyDof || ao.dof) {
            var fp = safeProp(co, ["ADBE Camera Focus Distance", "Focus Distance"]);
            if (!fp) warns.push("distanza di fuoco non disponibile");
            else { var sEnd = C.seq(out.steps, dur, out.op, out.base, out.starts), fe = D - sEnd.pz + sEnd.fo, fg = vat(fp, T0 + dur);
                if (diff(fg, fe) > 1) errs.push("fuoco letto " + f2(fg) + " atteso " + f2(fe)); }
        }
        var info = (out.steps.length > 1 ? out.steps.length + " movimenti in " + f2(dur) + " s, " : "") + (out.cont ? "proseguita da " + f2(T0) + " s, " : "") +
                   (out.rig ? "rig 2 null + camera 1 nodo" : "fallback 2 nodi") + ", zoom " + Math.round(D) + (out.zoomOK ? "" : " (fisso)") +
                   (nP ? ", proiezione max " + f2(maxP) + " px su " + nP + " punti" : "") +
                   (/keyframe \d+ invece di \d+/.test(String(res)) ? ", " + String(res).match(/keyframe \d+ invece di \d+/)[0] : "") +
                   ", rig controllato su " + tms.length + " fotogrammi";
        var sn = safeName(isObj ? label : m.id);
        shot(comp, Math.min(T0 + 0.1, comp.duration - 0.04), "camera_" + sn + "_inizio");
        shot(comp, Math.min(T0 + dur * 0.5, comp.duration - 0.04), "camera_" + sn + "_meta");
        shot(comp, Math.min(T0 + dur, comp.duration - 0.04), "camera_" + sn + "_fine");
        verdict("camera", label, errs, warns, info);
        park(comp);
    }

    var undo = false;
    try { app.beginUndoGroup("Motion Studio collaudo"); undo = true; } catch (eU) {}
    for (var i = 0; i < names.length; i++) {
        try { if (kind === "testo") testText(names[i]); else testCam(names[i]); }
        catch (eT) { koN++; line("KO " + kind + " | " + (typeof names[i] === "object" ? names[i].n : names[i]) + " | eccezione nel collaudo: " + eT); }
    }
    try { if (undo) app.endUndoGroup(); } catch (eU2) {}
    var secs = Math.round((new Date().getTime() - t00) / 100) / 10;
    var head = "LOTTO " + kind + " ok=" + okN + " ko=" + koN + " avvisi=" + warnN + " png=" + png + " s=" + secs +
               " cartella=" + (dirPath || "(non scrivibile: attiva Preferenze > Scripting > Allow Scripts to Write Files)") +
               (pngErr ? " erroreSalvataggioPNG=" + pngErr : "");
    var body = head + "\n" + R.join("\n");
    if (dir) { try { var rf = new File(dirPath + "/rapporto.txt"); rf.open("a"); rf.write(body + "\n"); rf.close(); } catch (eW) {} }
    if (o.raw) return body;
    /* codifica compatibile con unescape() di JavaScript: EffectCraft non ha escape() */
    var enc = "", HX = "0123456789ABCDEF";
    for (var ch = 0; ch < body.length; ch++) {
        var cc = body.charCodeAt(ch), c1 = body.charAt(ch);
        if ((cc >= 48 && cc <= 57) || (cc >= 65 && cc <= 90) || (cc >= 97 && cc <= 122) || "@*_+-./".indexOf(c1) >= 0) enc += c1;
        else if (cc < 256) enc += "%" + HX.charAt(cc >> 4) + HX.charAt(cc & 15);
        else enc += "%u" + HX.charAt((cc >> 12) & 15) + HX.charAt((cc >> 8) & 15) + HX.charAt((cc >> 4) & 15) + HX.charAt(cc & 15);
    }
    return "MSTEST1|" + enc + "|END";
}
function MSTXT_PROBE(folder) {
    var R = [], dir = null, dirPath = "";
    function tryDir(pth) { try { var f = new Folder(pth); if (!f.exists) f.create(); var t = new File(pth + "/_w.txt"); if (t.open("w")) { t.write("x"); t.close(); t.remove(); dir = f; dirPath = pth; } } catch (e) {} }
    if (folder) tryDir(folder);
    try { if (!dir && app.project.file) tryDir(app.project.file.parent.fsName + "/MotionStudio_Collaudo"); } catch (e0) {}
    try { if (!dir) tryDir(Folder.myDocuments.fsName + "/MotionStudio_Collaudo"); } catch (e1) {}
    function list(grp, pre, depth) {
        if (!grp || depth > 2) return;
        var n = 0; try { n = grp.numProperties; } catch (e) { return; }
        for (var i = 1; i <= n; i++) {
            var p = grp.property(i), nm = "", mn = "", v = "";
            try { nm = p.name; } catch (e2) {} try { mn = p.matchName; } catch (e3) {}
            try { v = String(p.value); } catch (e4) { v = "-"; }
            if (mn === "ADBE Text Animators") { R.push(pre + nm + " [" + mn + "] (salto)"); continue; }
            R.push(pre + nm + " [" + mn + "] = " + v);
            try { if (p.numProperties) list(p, pre + "  ", depth + 1); } catch (e5) {}
        }
    }
    var comp = app.project.items.addComp("MST_SondaTesto", 1080, 1920, 1, 3, 30);
    var bg = msRect(comp, "BG", 540, 960, 1080, 1920, 0, [0.04, 0.04, 0.07], null, 0);
    function mk(tag, grpVal, how) {
        var L = msText(comp, "Motion Studio", 540, 960, 120, [1, 1, 1], true);
        L.name = "T_" + tag;
        var tp = L.property("ADBE Text Properties"), res = tag + ": ";
        if (tag === "nessuno") { R.push("--- proprieta' del testo ---"); list(tp, "  ", 0); }
        var anim = tp.property("ADBE Text Animators").addProperty("ADBE Text Animator");
        var sc = anim.property("ADBE Text Animator Properties").addProperty("ADBE Text Scale 3D");
        sc.setValue([40, 40, 100]);
        var rg = anim.property("ADBE Text Selectors").addProperty("ADBE Text Selector");
        try { rg.property("advanced").property("basedOn").setValue(3); } catch (eB) { res += "basedOn KO " + eB + "; "; }
        try { rg.property("ADBE Text Percent Start").setValue(0); rg.property("ADBE Text Percent End").setValue(50); } catch (eR) {}
        if (how) { try { res += how(tp, L) + "; "; } catch (eH) { res += "errore " + eH + "; "; } }
        try { var ro = tp.property("ADBE Text More Options").property("ADBE Text Anchor Point Option"); res += "letto=" + ro.value; } catch (eL) { res += "lettura KO: " + eL; }
        R.push(res);
        for (var j = 1; j <= comp.numLayers; j++) { var o = comp.layer(j); if (o !== L && o !== bg) o.enabled = false; }
        L.enabled = true;
        if (dir) { try { comp.saveFrameToPng(0, new File(dirPath + "/sonda_testo_" + tag + ".png")); R.push("  png ok"); } catch (eP) { R.push("  png KO " + eP); } }
        L.enabled = false;
    }
    mk("nessuno", 0, null);
    mk("matchname_parola", 2, function (tp) { tp.property("ADBE Text More Options").property("ADBE Text Anchor Point Option").setValue(2); return "set ADBE Text Anchor Point Option=2"; });
    mk("nome_parola", 2, function (tp) { var mo = tp.property("More Options") || tp.property("ADBE Text More Options"); mo.property("Anchor Point Grouping").setValue(2); return "set Anchor Point Grouping=2"; });
    mk("tutto", 4, function (tp) { tp.property("ADBE Text More Options").property("ADBE Text Anchor Point Option").setValue(4); return "set =4"; });
    /* metodo alternativo: textDocument / attributi del livello */
    try { var L2 = comp.layer("T_nessuno"); var td = L2.property("ADBE Text Properties").property("ADBE Text Document").value; var ks = []; for (var k in td) ks.push(k); R.push("TextDocument: " + ks.join(",")); } catch (eT) { R.push("TextDocument illeggibile " + eT); }
    try { var r0 = comp.layer("T_nessuno").sourceRectAtTime(0, false); R.push("sourceRectAtTime ok " + Math.round(r0.width) + "x" + Math.round(r0.height)); } catch (eS) { R.push("sourceRectAtTime KO " + eS); }
    var body = "SONDA TESTO cartella=" + dirPath + "\n" + R.join("\n");
    if (dir) { try { var rf = new File(dirPath + "/rapporto.txt"); rf.open("a"); rf.write(body + "\n"); rf.close(); } catch (eW) {} }
    return body;
}

var __builders={buildTemplate01:buildTemplate01,buildTemplate02:buildTemplate02,buildTemplate03:buildTemplate03,buildTemplate04:buildTemplate04,buildTemplate05:buildTemplate05};
var __r;
try{ __r=(function(){ return MSTEST_BATCH("camera",[{"n":"Sequenza Dolly Orbit Floating","steps":[{"id":"dolly_lento"},{"id":"orbit","when":"dopo"},{"id":"floating","when":"insieme","dur":2.5}]},{"n":"Sequenza Orbit Whip Rack Vertigo","steps":[{"id":"orbit_hero","dur":3},{"id":"whip_pan","when":"dopo"},{"id":"rack_focus","when":"insieme"},{"id":"dolly_zoom","when":"dopo"}]}],{"frames":true,"keep":true}); })();
}catch(err){ __r='ERRORE: '+err; try{alert('Motion Studio errore: '+err);}catch(e2){} }
return __r;
})();
