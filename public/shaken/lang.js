// Shows the English or Spanish version of the page.
// Order: #en / #es in the URL, then ?lang=en / ?lang=es, then the browser language.
// Nothing is stored: no cookies, no localStorage.
(function () {
  var LANGS = ['en', 'es'];

  function pick() {
    var hash = location.hash.replace('#', '');
    if (LANGS.indexOf(hash) !== -1) return hash;
    var query = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(query) !== -1) return query;
    return (navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-set-lang') === lang));
    });
    // Links to the other pages keep the chosen language.
    document.querySelectorAll('a[data-keep-lang]').forEach(function (a) {
      a.setAttribute('href', a.getAttribute('href').split('#')[0] + '#' + lang);
    });
    var title = document.querySelector('meta[name="title-' + lang + '"]');
    if (title) document.title = title.content;
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-set-lang]');
    if (!btn) return;
    var lang = btn.getAttribute('data-set-lang');
    history.replaceState(null, '', location.pathname + location.search + '#' + lang);
    apply(lang);
  });

  // Only react to #en / #es, so in-page anchors don't change the language.
  window.addEventListener('hashchange', function () {
    var hash = location.hash.replace('#', '');
    if (LANGS.indexOf(hash) !== -1) apply(hash);
  });

  apply(pick());
})();
