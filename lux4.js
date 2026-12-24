/* مُروا · نشان‌های خطی، به جای ایموجی. هر عنصر با data-i="نام" پر می‌شود. */
var MorvaIcon = (function () {
  var P = {
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
    moon: '<path d="M19.5 14.6A8 8 0 1 1 10 4.2a6.4 6.4 0 0 0 9.5 10.4z"/><path d="M17 4.2v3M15.5 5.7h3"/>',
    feather: '<path d="M4 20.5C9 15 12 11 14.500 7.500M6.500 17.600C5 11.500 9.500 4.500 20 3.500c0 9-5.500 14.600-12.200 12.900M10.500 13.200l4.600.1M12.700 10.300l4.600-.2"/>',
    star: '<path d="M12 3l1.900 7.100L21 12l-7.100 1.900L12 21l-1.900-7.100L3 12l7.100-1.900z"/>',
    crown: '<path d="M4 18.500h16M4.500 15.500L3.500 7l5 4L12 5l3.500 6 5-4-1 8.500z"/>',
    swords: '<path d="M4.500 3.500l12 12M19.500 3.500l-12 12M14 18l4.500-4.500M10 18l-4.500-4.500M16.800 16.200l3.200 3.300M7.200 16.200L4 19.500"/>',
    book: '<path d="M12 6.500c-2.200-1.500-5.200-2-8.500-2v14c3.300 0 6.300.5 8.500 2 2.200-1.500 5.200-2 8.500-2v-14c-3.300 0-6.300.5-8.500 2zM12 6.500v14"/>',
    mix: '<path d="M3 7h3.500c5 0 6 10 11 10H21M3 17h3.500c1.800 0 3-1.300 4-3M13.500 10c1-1.700 2.200-3 4-3H21M18.500 4.500L21 7l-2.500 2.500M18.500 14.500L21 17l-2.500 2.500"/>',
    cut: '<path d="M6 3.500h12v6H6zM6 14.500h12v6H6zM3 12h1.500M7.500 12H9M12 12h1.500M16.500 12H18M20.500 12h.5"/>',
    back: '<path d="M4 12h16M14 6l6 6-6 6"/>', play: '<path d="M7 4.500v15l12.500-7.500z"/>', pause: '<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>'
  };
  function svg(n) { return '<svg class="lx" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || P.star) + '</svg>'; }
  function fill() { Array.prototype.forEach.call(document.querySelectorAll('[data-i]'), function (e) { e.innerHTML = svg(e.getAttribute('data-i')); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
  return svg;
})();
