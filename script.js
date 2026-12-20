/* ============================================================
   Ahmed Arafat · portfolio — the only JavaScript on the site.
   Two small behaviours, no library, no build step.
   ============================================================ */
(function () {
  /* 1. Give the nav a hairline once the page has moved. */
  var nav = document.querySelector('.nav');
  if (nav) {
    var mark = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    mark();
    window.addEventListener('scroll', mark, { passive: true });
  }

  /* 2. On the Projects page: a plate of artwork follows the cursor
        while you read the list. Skipped on touch screens. */
  var plate = document.getElementById('plate');
  if (!plate) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  var label = plate.querySelector('.plate-label');
  var items = document.querySelectorAll('.item');

  items.forEach(function (item) {
    item.addEventListener('mouseenter', function () {
      plate.setAttribute('data-art', item.dataset.art);
      label.textContent = item.dataset.title;
      plate.classList.add('on');
    });
    item.addEventListener('mouseleave', function () {
      plate.classList.remove('on');
    });
  });

  document.addEventListener('mousemove', function (e) {
    var w = 268, h = 186, pad = 16;
    var x = e.clientX + 34;
    var y = e.clientY - h + 34;
    if (x + w + pad > window.innerWidth) x = e.clientX - w - 34;
    if (y < pad) y = e.clientY + 26;
    plate.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
  }, { passive: true });
})();
