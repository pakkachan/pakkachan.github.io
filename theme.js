// Theme: system preference until the visitor picks one; the button names the mode it switches to.
(function () {
  var b = document.getElementById('theme'), root = document.documentElement;
  if (!b) return;
  function label() { b.setAttribute('aria-label', root.getAttribute('data-theme') === 'light' ? 'Switch to dark mode' : 'Switch to light mode'); }
  label();
  b.addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    var go = function () { root.setAttribute('data-theme', t); label(); };
    go();
    try { localStorage.setItem('theme', t); } catch (e) {}
  });
})();
