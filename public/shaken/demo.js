// Tap-to-shake demo on the Shaken marketing page: the neon shaker shakes,
// then reveals a random game, like the app does. No storage, no network.
(function () {
  var GAMES = {
    en: ['Open Bar', 'Game of Chance', 'Fire', 'Tattoo', 'Wavelength', 'Objection!', 'Follow the Leader',
      'Direct Questions', 'Drink and Think', '21', 'Secret Questions', 'Vikings', 'Mirror',
      'Never Have I Ever', 'Waiter', 'Waterfall', 'Who Would', 'Once Upon a Wine', 'Simon Says',
      'Pass the Sips', 'Fingers', 'Medusa'],
    es: ['Todos toman', 'Pata Repata', 'Un limón, medio limón', 'Probabilidad', 'Fuego', 'Tatuaje',
      'Telepatía', 'Discrepo', 'Atento al Dedo', 'Preguntas directas', 'Piensa y Toma', '21',
      'Preguntas secretas', 'Vikingos', 'Espejo', 'Yo Nunca Nunca', 'Mesero', 'Cascada',
      'Quién sería capaz', 'Historia', 'Caricachupas', 'Regla', 'Reparte Sorbos', 'Dedos', 'Medusa']
  };
  var LABELS = {
    en: { idle: '⚡ TAP TO SHAKE', shaking: '◢◣ SHAKING ◤◥', shown: 'PLAY', again: '⚡ TAP TO SHAKE AGAIN', hint: 'Try it' },
    es: { idle: '⚡ TOCA PARA AGITAR', shaking: '◢◣ AGITANDO ◤◥', shown: 'JUEGA', again: '⚡ TOCA PARA AGITAR OTRA VEZ', hint: 'Pruébalo' }
  };

  var shaker = document.getElementById('shaker');
  var phase = document.getElementById('phase');
  var game = document.getElementById('game');
  if (!shaker || !phase || !game) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var busy = false;
  var last = -1;
  var againTimer = null;

  function lang() { return document.documentElement.lang === 'es' ? 'es' : 'en'; }

  // Replaces the bilingual spans with plain text in the current language.
  function setText(el, text) { el.textContent = text; }

  function pick() {
    var list = GAMES[lang()];
    var i;
    do { i = Math.floor(Math.random() * list.length); } while (i === last && list.length > 1);
    last = i;
    return list[i];
  }

  function reveal() {
    var l = LABELS[lang()];
    setText(phase, l.shown);
    setText(game, pick());
    game.classList.remove('pop');
    void game.offsetWidth; // restart the pop animation
    game.classList.add('pop');
    clearTimeout(againTimer);
    againTimer = setTimeout(function () { if (!busy) setText(phase, LABELS[lang()].again); }, 1800);
  }

  shaker.addEventListener('click', function () {
    if (busy) return;
    if (reduceMotion) { reveal(); return; }
    busy = true;
    setText(phase, LABELS[lang()].shaking);
    shaker.classList.add('shaking');
    if (navigator.vibrate) navigator.vibrate([40, 40, 40, 40, 60]);
    setTimeout(function () {
      shaker.classList.remove('shaking');
      busy = false;
      reveal();
    }, 1100);
  });

  // Switching language resets the demo to its starting text.
  document.addEventListener('langchange', function () {
    if (busy) return;
    clearTimeout(againTimer);
    var l = LABELS[lang()];
    setText(phase, l.idle);
    setText(game, l.hint);
    game.classList.remove('pop');
    last = -1;
  });
  setText(phase, LABELS[lang()].idle);
  setText(game, LABELS[lang()].hint);

  // "How it works" scrolls without touching the #en / #es language hash.
  document.querySelectorAll('a[data-scroll]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      // Fallback for browsers that don't animate the scroll: jump there instead.
      setTimeout(function () {
        if (Math.abs(target.getBoundingClientRect().top) > 40) target.scrollIntoView();
      }, 900);
    });
  });
})();
