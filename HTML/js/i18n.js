/**
 * CYBER-LABOR GLOBAL i18n DICTIONARY — CORE
 * Languages: DE, EN, ES, FR, IT, PT, NL, TR, UK, PRS (Dari), AR, ZH (SW dictionaries kept, not offered since 20.12.2026 -
 * see WITHDRAWN_LANGS)
 * The bootstrap at the end of THIS file resolves the language (URL/localStorage,
 * no dictionaries needed) and then document.writes ONLY the active language's
 * dictionary (i18n-<lang>.js) — pages do NOT list dictionary <script> tags anymore.
 * Language switching always reloads the page (CyberUI.cycleCyberLabLang /
 * index.html setLanguage), so one language per page load is sufficient.
 * Index/tools card texts load the same way via the i18n-index.js loader.
 */

const CyberI18n = {
    current: 'de',

    translations: {},

    /** Languages offered to visitors (index flag row, mini-rail cycle in js/ui.js, ?lang=). */
    LANGS: ['de', 'en', 'es', 'fr', 'it', 'pt', 'nl', 'tr', 'uk', 'prs', 'ar', 'zh'],   // uk since 21.12.2026 (Doc: "Startseite ins Ukrainische übersetzen und Flagge rein"); prs, ar, zh since 02.01.2027 (Doc: "Ja, bitte Startseite übersetzen und in die Flaggenleiste aufnehmen")

    /**
     * The lang attribute of <html> per language code where it differs from the code: Dari has no two-letter code - the
     * site and the book folders use the ISO 639-3 code prs, the pages say fa-AF (Persian as written in Afghanistan: what
     * browsers, fonts, speech and screen readers understand), as the Dari books do; Chinese is the Mainland edition with
     * simplified characters, zh-CN picks the simplified glyphs and a Chinese voice, as the Chinese books do.
     */
    HTML_LANG: { prs: 'fa-AF', zh: 'zh-CN' },

    /** Languages written right to left. Only the hub (index.html) mirrors its page for them (see isRtl); the labs keep
     *  their left-to-right layout - their own texts are English for these languages so far. */
    RTL_LANGS: ['ar', 'prs'],

    /** True when the active language is written right to left. */
    isRtl: function () {
        return this.RTL_LANGS.indexOf(this.current) >= 0;
    },

    /** Languages whose books draw 0-9 in their own shapes (Arabic-Indic ٠–٩, Persian ۰–۹) → the stylesheet with those digits. */
    NATIVE_DIGITS: { ar: 'digits-ar.css', prs: 'digits-prs.css' },

    /**
     * The hub only, called from index.html's <head> right after this file: in Arabic and Dari the page's digits take the
     * shapes of the books (js/digits-ar.css, js/digits-prs.css). document.write like the dictionaries below, so the first
     * paint has them. The labs do not call it - their own texts are English for these languages so far.
     */
    writeNativeDigitFaces: function () {
        try {
            var file = this.NATIVE_DIGITS[this.current];
            if (!file) return;
            var me = document.querySelector('script[src*="i18n.js"]');
            var base = me ? me.src.replace(/i18n\.js.*$/, '') : 'js/';
            document.write('<link rel="stylesheet" id="native-digits-css" href="' + base + file + '">');
        } catch (e) {
            /* ignore */
        }
    },

    /**
     * Withdrawn languages → the language they fall back to. Their dictionaries stay in place, but a ?lang= or a stored
     * cyber-lab-lang of such a language opens the fallback instead. Swahili (sw) is not offered for now (Doc, 20.12.2026:
     * "Swahili lassen wir erstmal weg ... die kenianische Flagge oben raus, überall"); to offer it again move 'sw' back
     * into LANGS (and CyberUI.CYBER_LANG_ORDER / CYBER_LANG_FLAGS / CYBER_LANG_NAMES, the flag row of index.html, BOOK_LANGS there,
     * resolveIntroDramaturgieLang in intro.html).
     */
    WITHDRAWN_LANGS: { sw: 'en' },

    /**
     * Keep the document root lang attribute aligned with CyberI18n.current.
     * Only writes when the value changes — avoids redundant style/layout work during WebGL labs (orbitals, …).
     */
    applyHtmlLangAttribute: function () {
        try {
            const code = this.current || 'de';
            const langAttr = this.HTML_LANG[code] || code;
            const root = document.documentElement;
            if (root && root.getAttribute('lang') !== langAttr) {
                root.lang = langAttr;
            }
        } catch (e) {
            /* ignore */
        }
    },

    /** URL ?lang= → localStorage cyber-lab-lang → Standard de (keine Browser-Sprache, damit Erstbesuch konsistent DE). */
    resolveLanguageFromEnvironment: function () {
        const supported = this.LANGS;
        const withdrawn = this.WITHDRAWN_LANGS;
        const norm = function (s) {
            if (s == null || s === '') return '';
            const t = String(s).trim().replace(/_/g, '-').toLowerCase();
            // the primary subtag as it is when it is one of ours (prs has three letters, zh-CN → zh), else its first two letters
            const primary = t.split('-')[0];
            const two = supported.includes(primary) ? primary : (primary.length >= 2 ? primary.slice(0, 2) : '');
            return withdrawn[two] || two;   // e.g. ?lang=sw or a stored sw → en
        };
        try {
            const urlParams = new URLSearchParams(window.location.search);
            // a lab embedded in a deck (?widget) speaks the deck's language - ?lang= or German - whatever language is
            // stored, and stores nothing (Doc, 10.11.2026: the parabola lab in mathe11-pq-herleitung came up as
            // "Laboratorio de Parábolas"); the same rule as the colours in farbschema.js
            const widget = urlParams.has('widget');
            let pick = norm(urlParams.get('lang'));
            if (!supported.includes(pick) && !widget) {
                pick = norm(localStorage.getItem('cyber-lab-lang'));
            }
            if (!supported.includes(pick)) pick = 'de';
            this.current = pick;
            if (!widget) try {
                localStorage.setItem('cyber-lab-lang', pick);
            } catch (e) {}
            this.applyHtmlLangAttribute();
        } catch (e) {
            console.warn('Language resolve failed:', e);
        }
    },

    /**
     * Suppress Chrome/Edge “Translate this page?” — labs are already multilingual via CyberI18n;
     * otherwise the browser mixes in (e.g. when lang≠ detected page text).
     */
    suppressBrowserTranslatePrompt: function () {
        try {
            const html = document.documentElement;
            html.setAttribute('translate', 'no');
            html.classList.add('notranslate');
            if (!document.querySelector('meta[name="google"][content="notranslate"]')) {
                const meta = document.createElement('meta');
                meta.setAttribute('name', 'google');
                meta.setAttribute('content', 'notranslate');
                document.head.insertBefore(meta, document.head.firstChild);
            }
        } catch (e) {
            /* ignore */
        }
    },

    // Helper to get a translation
    get: function (key, replacements = {}) {
        const parts = key.split('.');
        let result = this.translations[this.current];

        for (let part of parts) {
            if (result && result[part]) {
                result = result[part];
            } else {
                return key; // Fallback to key name
            }
        }

        // Replace placeholders — every occurrence, not just the first
        // (step texts such as Langley's use the same angle twice in one sentence).
        if (typeof result === 'string') {
            Object.keys(replacements).forEach(placeholder => {
                result = result.split(`{${placeholder}}`).join(replacements[placeholder]);
            });
        }

        return result;
    },

    /** Like get(), but with a fallback that actually fires.
     *  get() returns the key itself when a translation is missing, and a
     *  non-empty key string is truthy — so `get(k) || fallback` silently
     *  renders the raw key instead of the fallback. Use this instead. */
    getOr: function (key, fallback, replacements = {}) {
        const value = this.get(key, replacements);
        return (value === key || value === undefined || value === null) ? fallback : value;
    },

    /** Floating canvas masthead (coach line): always German, independent of UI language */
    /** Brand masthead line — fixed German wording; not localized. */
    getBrandMastheadTitle: function () {
        return (typeof CyberBranding !== "undefined" && CyberBranding.BRAND_NAME)
            ? CyberBranding.BRAND_NAME
            : "Doc Alvers Mathe-Labore";
    },

    /** Internal lab/tool links: ensure ?lang= matches CyberI18n.current (same tab / new tab / BFCache-safe). */
    appendLangToRelativeHref: function (href) {
        if (!href || /^https?:\/\//i.test(href)) return href;
        const lang = this.current || 'de';
        const hashIdx = href.indexOf('#');
        const hash = hashIdx >= 0 ? href.slice(hashIdx) : '';
        const head = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
        const qIdx = head.indexOf('?');
        const path = qIdx >= 0 ? head.slice(0, qIdx) : head;
        const query = qIdx >= 0 ? head.slice(qIdx + 1) : '';
        const params = new URLSearchParams(query);
        params.set('lang', lang);
        const qs = params.toString();
        return path + (qs ? '?' + qs : '') + hash;
    }
};

// Language bootstrap: URL ?lang= → localStorage cyber-lab-lang → default DE (user choice persists on flag toggle).
// Lives here — not in a dictionary file — so every page gets it regardless of which dicts it loads;
// it reads only URL/localStorage, no dictionaries. (Moved from the tail of i18n-nl.js, 2026-08-29.)
(function () {
    try {
        CyberI18n.resolveLanguageFromEnvironment();
        CyberI18n.suppressBrowserTranslatePrompt();
    } catch (e) {
        console.warn("Language auto-detect failed:", e);
    }
    window.addEventListener(
        'pageshow',
        function (ev) {
            if (!ev.persisted) return;
            requestAnimationFrame(function () {
                try {
                    CyberI18n.resolveLanguageFromEnvironment();
                    CyberI18n.suppressBrowserTranslatePrompt();
                    if (typeof CyberUI !== 'undefined' && typeof CyberUI.syncCyberLangDisplayButtons === 'function') {
                        CyberUI.syncCyberLangDisplayButtons();
                    }
                } catch (e2) {
                    console.warn('Language re-sync after bfcache failed:', e2);
                }
            });
        },
        false
    );
})();

// Load ONLY the active language's dictionary. document.write on purpose: it blocks the
// parser like a static <script> tag, so inline scripts further down the page can rely on
// the dictionary being present (dynamic insertion would race with DOMContentLoaded).
(function () {
    try {
        // Derive the path prefix from this script's own src so subdirectory pages work too.
        var src = document.currentScript && document.currentScript.src;
        var base = src ? src.replace(/i18n\.js.*$/, '') : 'js/';
        var lang = CyberI18n.current || 'de';
        // i18n-nl.js, i18n-uk.js, i18n-prs.js, i18n-ar.js and i18n-zh.js build on a structuredClone of the EN dictionary
        // (see their headers) — for these the EN file must therefore load first.
        var onEn = ['nl', 'uk', 'prs', 'ar', 'zh'].indexOf(lang) >= 0;
        var files = onEn ? ['i18n-en.js', 'i18n-' + lang + '.js'] : ['i18n-' + lang + '.js'];
        for (var i = 0; i < files.length; i++) {
            document.write('<script src="' + base + files[i] + '"><\/script>');
        }
        // Orbitron has no Cyrillic: in Ukrainian every Orbitron heading takes those letters from Tektur (one central
        // stylesheet, see its header); the other languages never load it
        if (lang === 'uk') {
            document.write('<link rel="stylesheet" id="orbitron-cyrillic-css" href="' + base + 'orbitron-cyrillic.css">');
        }
        // Orbitron and Inter have no Arabic script: in Arabic and Dari their letters come from Vazirmatn, the face of the
        // Arabic and Dari books (one central stylesheet, see its header); the other languages never load it
        if (lang === 'ar' || lang === 'prs') {
            document.write('<link rel="stylesheet" id="arabic-script-css" href="' + base + 'arabic-script.css">');
        }
    } catch (e) {
        console.warn('i18n dictionary load failed:', e);
    }
})();
