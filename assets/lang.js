// Язык сайта: выбор в переключателе RU · ҚАЗ запоминается, и следующий заход
// на русскую страницу сразу ведёт на её казахскую пару (и наоборот).
(function () {
  var KEY = 'site-lang';
  var path = location.pathname;
  var file = path.slice(path.lastIndexOf('/') + 1) || 'index.html';
  var isKk = /-kk\.html$/.test(file);
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'kk' && !isKk) location.replace(file.replace(/\.html$/, '-kk.html') + location.hash);
  else if (saved === 'ru' && isKk) location.replace(file.replace(/-kk\.html$/, '.html') + location.hash);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-lang]');
    if (a) try { localStorage.setItem(KEY, a.dataset.lang); } catch (err) {}
  });
})();
