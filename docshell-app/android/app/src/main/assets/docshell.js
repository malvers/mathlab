// DocShell glue: what Chrome gives the web apps and a bare WebView lacks, filled in by the native shell (window.DocShell,
// MainActivity.Bridge). MainActivity runs this after every page load; the pages themselves stay untouched.
(function () {
    if (window.__docshell) return;
    window.__docshell = true;
    var N = window.DocShell;
    if (!N) return;

    /* 1. The status and navigation bars take the page's theme colour - the pages set meta theme-color to their
          background whenever the colour scheme (Blau / Hell / Grau) changes. */
    function sendTheme() {
        var m = document.querySelector('meta[name=theme-color]');
        if (m && m.content) N.themeColor(m.content);
    }
    sendTheme();
    if (document.head) {
        new MutationObserver(sendTheme).observe(document.head,
            { subtree: true, childList: true, attributes: true, attributeFilter: ['content'] });
    }

    /* 2. Sharing (the guest link, "an WhatsApp ..."): WebView has no navigator.share - Android's share sheet instead. */
    if (!navigator.share) {
        navigator.share = function (d) {
            d = d || {};
            N.share(String(d.title || ''), String(d.text || ''), String(d.url || ''));
            return Promise.resolve();
        };
    }

    /* 3. Printing ("Woche drucken"): window.print does nothing in a WebView. Fire beforeprint like a browser (the page
          fills its print sheet there), then Android's print dialog; afterprint once that is closed. */
    window.print = function () {
        try { window.dispatchEvent(new Event('beforeprint')); } catch (e) { }
        setTimeout(function () { N.print(document.title || ''); }, 100);
    };
    window.__docshellAfterPrint = function () {
        try { window.dispatchEvent(new Event('afterprint')); } catch (e) { }
    };

    /* 4. Dictation: the Web Speech API is not dependable in a WebView, so SpeechRecognition is Android's own recogniser
          (Speech.java). One utterance per start(): js/solita-listen.js restarts on "end" until its silence timer runs
          out, exactly as with Chrome's continuous mode. Only "no-speech" is followed by "end" - after a real error
          (no network, no mic) an "end" would make solita-listen.js restart into the same error again and again. */
    if (N.speechAvailable()) {
        var current = null;   // the recogniser whose start() ran last - the native side has only one
        var SR = function () {
            this.lang = 'de-DE';
            this.continuous = false;
            this.interimResults = false;
            this.maxAlternatives = 1;
            this.onstart = this.onresult = this.onerror = this.onend = null;
            this._listeners = {};
        };
        SR.prototype.addEventListener = function (type, f) {
            (this._listeners[type] = this._listeners[type] || []).push(f);
        };
        SR.prototype.removeEventListener = function (type, f) {
            var a = this._listeners[type] || [], i = a.indexOf(f);
            if (i >= 0) a.splice(i, 1);
        };
        SR.prototype.start = function () { current = this; N.speechStart(String(this.lang || 'de-DE')); };
        SR.prototype.stop = function () { if (current === this) N.speechStop(); };
        SR.prototype.abort = function () { if (current === this) N.speechAbort(); };
        var list = function (items) { items.item = function (i) { return this[i]; }; return items; };
        window.__docshellSR = {
            emit: function (type, text, isFinal) {
                var r = current;
                if (!r) return;
                if (type === 'result' && !isFinal && !r.interimResults) return;
                var ev = { type: type, target: r };
                if (type === 'result') {
                    var res = list([{ transcript: text, confidence: isFinal ? 0.9 : 0 }]);
                    res.isFinal = !!isFinal;
                    ev.resultIndex = 0;
                    ev.results = list([res]);
                } else if (type === 'error') {
                    ev.error = text;
                    ev.message = text;
                }
                try { if (typeof r['on' + type] === 'function') r['on' + type](ev); } catch (e) { console.error(e); }
                (r._listeners[type] || []).slice().forEach(function (f) {
                    try { f.call(r, ev); } catch (e) { console.error(e); }
                });
            }
        };
        window.SpeechRecognition = window.webkitSpeechRecognition = SR;
    }

    /* 5. The back key first closes what Escape closes (editor, settings, search ...); true = something was closed.
          Not every Escape handler calls preventDefault, so a DOM change counts as closed too. */
    window.__docshellBack = function () {
        var mo = new MutationObserver(function () { });
        mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true });
        var ev = new KeyboardEvent('keydown',
            { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true });
        (document.activeElement || document.body).dispatchEvent(ev);
        var changed = mo.takeRecords().length > 0;
        mo.disconnect();
        return ev.defaultPrevented || changed;
    };
})();
