// Finder: search, filter, sort and render for the Black Friday Deal Finder.
// One job: take the deal list and the controls on the page, and paint the
// matching cards. The initial control state comes from the URL hash, so a
// link can open the finder with a filter already applied.

import { DEALS, CHECKED_DATE } from "./deals.js";
import { discountPct, savedDollars, money, verdictRank, dealIsSound } from "./verdict.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categorySel = document.getElementById("category");
const storeSel = document.getElementById("store");
const minSel = document.getElementById("min-discount");
const verdictSel = document.getElementById("verdict");
const sortSel = document.getElementById("sort");

const SOUND_DEALS = DEALS.filter(dealIsSound);

function readHash() {
  const out = {};
  for (const part of window.location.hash.slice(1).split("&")) {
    if (!part) continue;
    const [k, v] = part.split("=");
    if (k) out[k] = decodeURIComponent(v || "");
  }
  return out;
}

function writeHash(state) {
  const parts = [];
  for (const [k, v] of Object.entries(state)) {
    if (v) parts.push(k + "=" + encodeURIComponent(v));
  }
  const next = parts.length ? "#" + parts.join("&") : "";
  if (window.location.hash !== next) history.replaceState(null, "", next || window.location.pathname);
}

function currentState() {
  return {
    q: searchBox.value.trim().toLowerCase(),
    cat: categorySel.value,
    store: storeSel.value,
    min: minSel.value,
    verdict: verdictSel.value,
    sort: sortSel.value,
  };
}

function applyState(state) {
  const q = (state.q || "").toLowerCase();
  let list = SOUND_DEALS.filter((d) => {
    if (q && !(d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.cat && d.category !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.min && discountPct(d) < Number(state.min)) return false;
    if (state.verdict && d.verdict !== state.verdict) return false;
    return true;
  });
  if (state.sort === "saving") {
    list = [...list].sort((a, b) => savedDollars(b) - savedDollars(a));
  } else if (state.sort === "price-low") {
    list = [...list].sort((a, b) => a.sale - b.sale);
  } else if (state.sort === "price-high") {
    list = [...list].sort((a, b) => b.sale - a.sale);
  } else {
    // Best deals first: verdict rank, then biggest discount, then biggest saving.
    list = [...list].sort(
      (a, b) => verdictRank(a.verdict) - verdictRank(b.verdict) || discountPct(b) - discountPct(a) || savedDollars(b) - savedDollars(a),
    );
  }
  return list;
}

function verdictClass(verdict) {
  return "badge-" + verdict.toLowerCase().replace(/ /g, "-");
}

function cardHtml(d) {
  const pct = discountPct(d);
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="store">' + d.store + '</span>' +
    '<span class="verdict ' + verdictClass(d.verdict) + '">' + d.verdict + '</span></div>' +
    '<h3>' + d.name + '</h3>' +
    '<p class="cat">' + d.category + '</p>' +
    '<p class="price"><span class="sale">' + money(d.sale) + '</span> ' +
    '<span class="usual">' + money(d.usual) + '</span> ' +
    '<span class="pct">-' + pct + '%</span></p>' +
    '<p class="save">You save ' + money(savedDollars(d)) + '</p>' +
    '<p class="reason">' + d.reason + '</p>' +
    '<p class="source">Source: ' + d.source + ' &middot; Checked ' + CHECKED_DATE + '</p>' +
    '<a class="go" href="' + d.url + '" target="_blank" rel="noopener">View at ' + d.store + ' &nearr;</a>' +
    "</article>"
  );
}

function render() {
  const state = currentState();
  writeHash({ q: searchBox.value.trim(), cat: state.cat, store: state.store, min: state.min, verdict: state.verdict, sort: state.sort === "best" ? "" : state.sort });
  const list = applyState(state);
  grid.innerHTML = list.length
    ? list.map(cardHtml).join("")
    : '<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>';
  countLine.textContent =
    list.length + " of " + SOUND_DEALS.length + " deals · " +
    SOUND_DEALS.filter((d) => d.verdict === "NEW LOW").length + " new lows · checked " + CHECKED_DATE;
}

function initFromHash() {
  const h = readHash();
  if (h.q) searchBox.value = h.q;
  if (h.cat) categorySel.value = h.cat;
  if (h.store) storeSel.value = h.store;
  if (h.min) minSel.value = h.min;
  if (h.verdict) verdictSel.value = h.verdict;
  if (h.sort) sortSel.value = h.sort;
}

for (const el of [searchBox, categorySel, storeSel, minSel, verdictSel, sortSel]) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
}

initFromHash();
render();
