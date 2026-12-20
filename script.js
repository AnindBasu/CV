(function () {
  var tabs = document.querySelectorAll('.tabs [role="tab"]');
  var panels = document.querySelectorAll('[role="tabpanel"]');

  function show(name, updateHash) {
    var found = false;
    tabs.forEach(function (t) { if (t.dataset.tab === name) found = true; });
    if (!found) name = 'cv';
    tabs.forEach(function (t) {
      t.setAttribute('aria-selected', t.dataset.tab === name ? 'true' : 'false');
    });
    panels.forEach(function (p) { p.hidden = p.id !== name; });
    if (updateHash) history.replaceState(null, '', '#' + name);
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () { show(t.dataset.tab, true); });
  });

  window.addEventListener('hashchange', function () { show(location.hash.slice(1), false); });
  show(location.hash.slice(1) || 'cv', false);
})();
