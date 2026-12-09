/* Live countdown. Set data-target="2027-01-31T18:00:00Z" on [data-countdown] for a fixed date;
   otherwise it counts down from the data-days/hours/minutes/seconds offset (3d 12h 45m 30s) starting at page load. */
(function () {
  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var attr = el.getAttribute('data-target');
    var target = attr ? new Date(attr).getTime() : NaN;
    if (isNaN(target)) {
      var n = function (k) { return parseInt(el.getAttribute('data-' + k), 10) || 0; };
      target = Date.now() + (((n('days') * 24 + n('hours')) * 60 + n('minutes')) * 60 + n('seconds')) * 1000;
    }
    var out = {};
    ['days', 'hours', 'minutes', 'seconds'].forEach(function (k) { out[k] = el.querySelector('[data-unit="' + k + '"]'); });
    var pad = function (v) { return v < 10 ? '0' + v : String(v); };
    var timer;
    function tick() {
      var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      var vals = { days: Math.floor(s / 86400), hours: Math.floor(s % 86400 / 3600), minutes: Math.floor(s % 3600 / 60), seconds: s % 60 };
      for (var k in vals) { if (out[k]) out[k].textContent = pad(vals[k]); }
      if (s === 0) clearInterval(timer);
    }
    tick();
    timer = setInterval(tick, 1000);
  });
})();
