/* Mavex Lab Studio: shared behaviour for every page. No libraries.
   Everything here is an enhancement: each page reads correctly without it. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- The counter readout rolls once from zero to the value already in the HTML ---- */
  document.querySelectorAll('.readout[data-roll]').forEach(function (readout) {
    if (reduceMotion) return;
    var wheels = readout.querySelectorAll('.wheel span');
    var tape = readout.querySelector('.tape b');
    var targets = [];
    wheels.forEach(function (w, i) {
      targets.push(w.style.getPropertyValue('--d'));
      w.style.setProperty('--n', i);
      w.style.setProperty('--d', 0);
    });
    var fill = tape ? tape.style.getPropertyValue('--fill') : '';
    if (tape) tape.style.setProperty('--fill', '0%');
    readout.getBoundingClientRect(); // commit the zero state before animating
    requestAnimationFrame(function () {
      readout.classList.add('is-rolling');
      wheels.forEach(function (w, i) { w.style.setProperty('--d', targets[i]); });
      if (tape) tape.style.setProperty('--fill', fill);
    });
  });

  /* ---- Privacy policy contents: a list beside the text on wide screens, folded on phones ---- */
  var toc = document.querySelector('.doc-toc details');
  if (toc) {
    var wide = window.matchMedia('(min-width: 861px)');
    var sync = function () { toc.open = wide.matches; };
    sync();
    wide.addEventListener('change', sync);
  }

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
