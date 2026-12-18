(function () {
  "use strict";

  var banner = document.querySelector(".festival-banner");
  if (!banner) return;

  var titleEl = banner.querySelector(".festival-banner-title");
  var copyEl = banner.querySelector(".festival-banner-copy");
  var countdownEl = banner.querySelector(".festival-banner-countdown");
  var closeBtn = banner.querySelector(".festival-banner-close");

  var STORAGE_KEY = "festival-banner-dismissed";

  var festivals = [
    {
      id: "christmas-2026",
      start: "2026-12-01T00:00:00+05:30",
      end: "2026-12-25T00:00:00+05:30",
      title: "Christmas Special",
      copy: "Special festive cakes and items hain — order karo!"
    },
    {
      id: "newyear-2027",
      start: "2026-12-25T00:00:00+05:30",
      end: "2027-01-01T23:59:59+05:30",
      title: "New Year Special",
      copy: "Naya saal, nayi mubarakhain — special cakes ke saath celebrate karo!"
    }
  ];

  function activeFestival(now) {
    var nowTime = now.getTime();
    for (var i = 0; i < festivals.length; i += 1) {
      var start = new Date(festivals[i].start).getTime();
      var end = new Date(festivals[i].end).getTime();
      if (nowTime >= start && nowTime < end) {
        return festivals[i];
      }
    }
    return null;
  }

  function pad(value) {
    return value < 10 ? "0" + value : String(value);
  }

  function updateCountdown(festival, now) {
    var diff = new Date(festival.end).getTime() - now.getTime();
    if (diff <= 0) {
      banner.hidden = true;
      return;
    }

    var totalMinutes = Math.floor(diff / 60000);
    var days = Math.floor(totalMinutes / 1440);
    var hours = Math.floor((totalMinutes % 1440) / 60);
    var minutes = totalMinutes % 60;

    countdownEl.innerHTML =
      "<strong>" + pad(days) + "</strong> din " +
      "<strong>" + pad(hours) + "</strong> ghante " +
      "<strong>" + pad(minutes) + "</strong> minute baaki";
  }

  function render() {
    var now = new Date();
    var festival = activeFestival(now);

    if (!festival) {
      banner.hidden = true;
      return;
    }

    var dismissed = false;
    try {
      dismissed = window.localStorage.getItem(STORAGE_KEY + ":" + festival.id) === "1";
    } catch (error) {
      dismissed = false;
    }

    if (dismissed) {
      banner.hidden = true;
      return;
    }

    titleEl.textContent = festival.title;
    copyEl.textContent = festival.copy;
    banner.hidden = false;
    updateCountdown(festival, now);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      var now = new Date();
      var festival = activeFestival(now);
      if (festival) {
        try {
          window.localStorage.setItem(STORAGE_KEY + ":" + festival.id, "1");
        } catch (error) {
          return;
        }
      }
      banner.hidden = true;
    });
  }

  render();
  window.setInterval(render, 30000);
})();