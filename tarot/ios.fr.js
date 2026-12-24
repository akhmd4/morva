(function () {
  window.MorvaDate = { date: date };
  function date(day, full) { var o = {}; new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).formatToParts(new Date(day + 'T12:00:00Z')).forEach(function (x) { o[x.type] = x.value; }); return new Intl.DateTimeFormat('fr-FR', full ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(day + 'T12:00:00Z')); }
})();
