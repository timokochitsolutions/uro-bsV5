/* Umschalter „Teamfoto unter dem Text / ganz oben“ – nur zur Abstimmung mit der Praxis.
   Vor dem Livegang in build.py FOTOWAHL = False setzen. */
(function () {
  'use strict';
  var root = document.documentElement, wahl = 'unten';
  try { wahl = sessionStorage.getItem('foto') || 'unten'; } catch (e) {}
  var box = document.createElement('div');
  box.className = 'farbwahl textwahl fotowahl';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', 'Position des Teamfotos');
  var label = document.createElement('span');
  label.textContent = 'Teamfoto';
  box.appendChild(label);
  function setze(name) {
    root.setAttribute('data-foto', name);
    try { sessionStorage.setItem('foto', name); } catch (e) {}
    box.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.foto === name ? 'true' : 'false'); });
  }
  [['unten', 'Unter dem Text'], ['oben', 'Ganz oben']].forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button'; b.dataset.foto = t[0]; b.textContent = t[1];
    b.addEventListener('click', function () { setze(t[0]); window.scrollTo(0, 0); });
    box.appendChild(b);
  });
  document.body.appendChild(box);
  setze(wahl);
})();
