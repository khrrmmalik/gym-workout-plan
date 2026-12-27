// app.js - draws the page from WORKOUTS (see workouts.js) and saves progress.
(function () {
  "use strict";

  // getDay(): 0 = Sunday ... 6 = Saturday. Map to our keys.
  var DAY_KEYS = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];
  var TAB_ORDER = ["monday","tuesday","wednesday","thursday","friday","saturday","sunday"]; // Mon first
  var TAB_LABELS = { monday:"Mon", tuesday:"Tue", wednesday:"Wed", thursday:"Thu", friday:"Fri", saturday:"Sat", sunday:"Sun" };
  var TOTAL_WEEKS = 12;
  var DAY_MS = 86400000;

  var todayKey = DAY_KEYS[new Date().getDay()];
  var selected = todayKey;

  // ---------- small helpers ----------
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  // Local date as YYYY-MM-DD (avoids timezone surprises of toISOString)
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  // Parse YYYY-MM-DD as a LOCAL date at midnight
  function parseYmd(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function save(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  // Monday of the current week (this is the "week key")
  function mondayOf(d) {
    var m = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    var back = (m.getDay() + 6) % 7; // Mon->0 ... Sun->6
    m.setDate(m.getDate() - back);
    return ymd(m);
  }

  // ---------- checked state, auto-reset each new week ----------
  var checked = {}; // { "monday-0": true, ... }
  function loadChecked() {
    var thisWeek = mondayOf(new Date());
    if (load("gym.weekKey") !== thisWeek) {      // new week: wipe everything
      checked = {};
      save("gym.weekKey", thisWeek);
      save("gym.checked", "{}");
      return;
    }
    try { checked = JSON.parse(load("gym.checked") || "{}") || {}; } catch (e) { checked = {}; }
  }
  function saveChecked() { save("gym.checked", JSON.stringify(checked)); }

  // ---------- Week X of 12 ----------
  function renderWeek() {
    var input = document.getElementById("startDate");
    var text = document.getElementById("weekText");
    var start = load("gym.startDate");
    input.value = start || "";
    if (!start) { text.textContent = "Set your start date below"; return; }
    var s = parseYmd(start);
    var t = new Date(); t = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    var days = Math.round((t - s) / DAY_MS);
    if (days < 0) { text.textContent = "Starts in " + (-days) + " day" + (days === -1 ? "" : "s"); return; }
    var week = Math.floor(days / 7) + 1;
    text.textContent = week > TOTAL_WEEKS ? "Plan complete 🎉" : "Week " + week + " of " + TOTAL_WEEKS;
  }

  // ---------- day tabs ----------
  function renderTabs() {
    var nav = document.getElementById("tabs");
    nav.innerHTML = "";
    TAB_ORDER.forEach(function (key) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = TAB_LABELS[key];
      b.setAttribute("data-day", key);
      if (key === todayKey) b.classList.add("today");
      if (key === selected) { b.classList.add("selected"); b.setAttribute("aria-current", "true"); }
      b.addEventListener("click", function () { selected = key; renderTabs(); renderDay(); });
      nav.appendChild(b);
    });
  }

  // YouTube link: direct "video" if set, otherwise a search from "query"
  function videoUrl(ex) {
    if (ex.video) return ex.video;
    return "https://www.youtube.com/results?search_query=" + encodeURIComponent(ex.query);
  }

  // ---------- one day ----------
  function renderDay() {
    var day = WORKOUTS[selected];
    var list = document.getElementById("list");
    var progress = document.getElementById("progressWrap");
    document.getElementById("dayTitle").textContent =
      TAB_LABELS[selected] + " – " + day.title + (selected === todayKey ? " (Today)" : "");
    list.innerHTML = "";

    if (day.recovery) {                       // Sunday: simple list only
      progress.hidden = true;
      var ul = document.createElement("ul");
      ul.className = "tips";
      day.tips.forEach(function (t) {
        var li = document.createElement("li");
        li.textContent = t;
        ul.appendChild(li);
      });
      list.appendChild(ul);
      return;
    }

    progress.hidden = false;
    day.exercises.forEach(function (ex, i) {
      var id = selected + "-" + i;            // unique per day + position
      var card = document.createElement("div");
      card.className = "card" + (checked[id] ? " done" : "");

      var row = document.createElement("div");
      row.className = "row";
      var label = document.createElement("label");
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!checked[id];
      cb.setAttribute("aria-label", "Done: " + ex.name);
      cb.addEventListener("change", function () {
        if (cb.checked) checked[id] = true; else delete checked[id];
        saveChecked();
        card.classList.toggle("done", cb.checked);
        renderProgress();
      });
      label.appendChild(cb);

      var info = document.createElement("div");
      var name = document.createElement("div");
      name.className = "name";
      name.textContent = ex.name;
      var meta = document.createElement("div");
      meta.className = "meta";
      meta.textContent = ex.name.indexOf("Cardio:") === 0
        ? ex.sets + " • " + ex.rest
        : ex.sets + " • Rest " + ex.rest;
      info.appendChild(name);
      info.appendChild(meta);
      row.appendChild(label);
      row.appendChild(info);

      var a = document.createElement("a");
      a.className = "watch";
      a.href = videoUrl(ex);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "▶ Watch Exercise";

      card.appendChild(row);
      card.appendChild(a);
      list.appendChild(card);
    });
    renderProgress();
  }

  function renderProgress() {
    var ex = WORKOUTS[selected].exercises;
    var done = 0;
    ex.forEach(function (_, i) { if (checked[selected + "-" + i]) done++; });
    document.getElementById("progressText").textContent = done + " of " + ex.length + " done";
    document.getElementById("progressFill").style.width = (100 * done / ex.length) + "%";
  }

  // ---------- start ----------
  document.getElementById("startDate").addEventListener("change", function (e) {
    if (e.target.value) save("gym.startDate", e.target.value);
    renderWeek();
  });
  loadChecked();
  renderWeek();
  renderTabs();
  renderDay();

  // Offline support
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
