// The demo office of /demo: loads office.js (built from site/demo) on request.
//
// Runs on load and on every `soli:load`; see CLAUDE.md in this directory.

(function () {
  var opened = null;    // the office of the page we are on

  function init() {
    var root = document.getElementById('office');
    if (opened && opened.root !== root) { opened.leave(); opened = null; }
    if (!root || root.hasAttribute('data-ready')) return;
    root.setAttribute('data-ready', '');

    var get = function (name) { return document.getElementById('office-' + name); };
    var button = get('open'), office = null, left = false;
    opened = { root: root, leave: function () { left = true; if (office) office.close(); } };

    button.addEventListener('click', function () {
      button.disabled = true;
      button.textContent = 'Opening…';
      import(new URL(root.dataset.src, location.href).href).then(function (module) {
        if (left) return null;
        return module.open({
          canvas: get('canvas'), say: get('say'), count: get('count'), requests: get('requests'),
          talk: get('talk'), places: get('places')
        }, {
          calm: matchMedia('(prefers-reduced-motion: reduce)').matches,
          dark: matchMedia('(prefers-color-scheme: dark)').matches
        });
      }).then(function (result) {
        if (!result) return;
        if (left) { result.close(); return; }
        office = result;
        get('cover').hidden = true;
        get('controls').hidden = false;
        get('talk').focus({ preventScroll: true });
      }).catch(function (error) {
        console.error(error);
        button.disabled = false;
        button.textContent = 'Try again';
        get('say').textContent = 'The office did not open. It needs WebGL 2, which this browser may have turned off.';
      });
    });
  }
  init();
  document.addEventListener('soli:load', init);
})();
