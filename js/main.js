/* =========================================================
   The Weight of Half the Sky : interactions
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const img = id => `images/posters/${id}.jpg`;
  const byId = Object.fromEntries(POSTERS.map(p => [p.id, p]));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Hero mosaic ---------- */
  const mosaic = $("#mosaic");
  const mosaicIds = [...POSTERS, ...POSTERS].slice(0, 32).map(p => p.id);
  mosaic.innerHTML = mosaicIds.map(id => `<img src="${img(id)}" alt="" loading="lazy">`).join("");

  /* ---------- Nav: show after hero, progress, active room, mobile ---------- */
  const nav = $("#nav"), progress = $("#progress");
  const links = $$(".nav__links a");
  const onScroll = () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("is-visible", y > innerHeight * 0.6);
    progress.style.width = (y / h) * 100 + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => navObserver.observe(s));

  const toggle = $(".nav__toggle"), linkWrap = $(".nav__links");
  toggle.addEventListener("click", () => {
    const open = linkWrap.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.forEach(a => a.addEventListener("click", () => linkWrap.classList.remove("is-open")));

  /* ---------- Reveal on scroll ---------- */
  const revealer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealer.unobserve(e.target); } });
  }, { threshold: 0.15 });
  $$(".room__head, .cols, .lens, .cards, .points, .rq, .howto, .pull").forEach(el => { el.classList.add("reveal"); revealer.observe(el); });
  $$(".step").forEach((el, i) => { el.style.transitionDelay = (i % 5) * 0.08 + "s"; revealer.observe(el); });

  /* ---------- Thumbnails (Room I) ---------- */
  $$(".mini-grid").forEach(grid => {
    const ids = grid.dataset.ids.split(",");
    grid.innerHTML = ids.map(id => {
      const p = byId[id];
      return `<button class="thumb" data-open="${id}" aria-label="Open poster: ${esc(p.title)}">
        <img src="${img(id)}" alt="" loading="lazy"><span class="thumb__year">${p.year}</span></button>`;
    }).join("");
  });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox");
  let lbList = POSTERS.map(p => p.id), lbIndex = 0, lastFocus = null;
  function openLB(id, list) {
    if (list) lbList = list;
    lbIndex = Math.max(0, lbList.indexOf(id));
    lastFocus = document.activeElement;
    renderLB();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lbClose").focus();
  }
  function renderLB() {
    const p = byId[lbList[lbIndex]];
    $("#lbImg").src = img(p.id);
    $("#lbImg").alt = p.title;
    $("#lbDate").textContent = p.date;
    $("#lbTitle").textContent = p.title;
    $("#lbDesigner").textContent = (p.designer ? "Designer: " + p.designer + " · " : "") + "Collection no. " + p.id;
    $("#lbNote").textContent = p.note;
    $("#lbTags").innerHTML = p.tags.map(t => `<span>${TAGS[t]}</span>`).join("");
    $("#lbLink").href = POSTER_BASE + p.id;
  }
  function closeLB() {
    lb.hidden = true; document.body.style.overflow = "";
    lastFocus && lastFocus.focus();
  }
  const step = d => { lbIndex = (lbIndex + d + lbList.length) % lbList.length; renderLB(); };
  $("#lbClose").addEventListener("click", closeLB);
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open]");
    if (!t) return;
    const scope = t.closest("[data-ids]");
    const list = scope ? scope.dataset.ids.split(",") : currentGallery;
    openLB(t.dataset.open, list);
  });

  /* ---------- Lenses (Room III) ---------- */
  const lensColors = { state: "#b3261e", critique: "#3d4a5c", memory: "#9a6a2f", empowerment: "#d48a00" };
  const lensEl = $("#lens"), tabs = $("#lensTabs"), spotsEl = $("#lensSpots"), tip = $("#lensTip"), lensText = $("#lensText");
  tabs.innerHTML = Object.entries(LENSES).map(([k, L], i) =>
    `<button class="lens__tab" role="tab" data-lens="${k}" style="--c:${lensColors[k]}" aria-selected="${i === 0}">
       <span class="dot"></span>${L.label}</button>`).join("");

  function setLens(k) {
    const L = LENSES[k], c = lensColors[k];
    lensEl.dataset.lens = k;
    $$(".lens__tab", tabs).forEach(b => b.setAttribute("aria-selected", b.dataset.lens === k));
    lensText.style.setProperty("--c", c);
    lensText.innerHTML = `<span class="kicker">${L.kicker}</span><h3>${L.label}</h3>${L.body}
      <ol class="lens__spotlist">${L.spots.map(s => `<li><strong>${s.t}:</strong> ${s.d}</li>`).join("")}</ol>`;
    lensText.classList.remove("fade"); void lensText.offsetWidth; lensText.classList.add("fade");
    spotsEl.innerHTML = L.spots.map((s, i) =>
      `<button class="spot" style="left:${s.x}%;top:${s.y}%;--c:${c}" data-i="${i}" aria-label="${esc(s.t)}">${i + 1}</button>`).join("");
    tip.hidden = true;
  }
  tabs.addEventListener("click", e => { const b = e.target.closest(".lens__tab"); if (b) setLens(b.dataset.lens); });
  tabs.addEventListener("keydown", e => {
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const keys = Object.keys(LENSES), cur = keys.indexOf(lensEl.dataset.lens);
    const next = keys[(cur + (e.key === "ArrowRight" ? 1 : -1) + keys.length) % keys.length];
    setLens(next); $(`[data-lens="${next}"]`, tabs).focus();
  });

  function showTip(btn) {
    const L = LENSES[lensEl.dataset.lens], s = L.spots[btn.dataset.i];
    $$(".spot", spotsEl).forEach(b => b.classList.toggle("is-active", b === btn));
    tip.innerHTML = `<b>${s.t}</b>${s.d}`;
    tip.hidden = false;
    const wrap = $("#lensImg").getBoundingClientRect(), r = btn.getBoundingClientRect();
    let left = r.left - wrap.left + 24, top = r.top - wrap.top - 10;
    const tw = tip.offsetWidth;
    if (left + tw > wrap.width) left = r.left - wrap.left - tw - 8;
    if (left < 0) left = 8;
    tip.style.left = left + "px"; tip.style.top = top + "px";
  }
  spotsEl.addEventListener("mouseover", e => { const b = e.target.closest(".spot"); if (b) showTip(b); });
  spotsEl.addEventListener("focusin", e => { const b = e.target.closest(".spot"); if (b) showTip(b); });
  spotsEl.addEventListener("click", e => { const b = e.target.closest(".spot"); if (b) showTip(b); });
  $("#lensImg").addEventListener("mouseleave", () => { tip.hidden = true; $$(".spot", spotsEl).forEach(b => b.classList.remove("is-active")); });
  setLens("state");

  /* ---------- Compare slider (Room IV) ---------- */
  const compare = $("#compare"), range = $(".compare__range", compare);
  range.addEventListener("input", () => compare.style.setProperty("--pos", range.value + "%"));

  const TASKS = {
    counted: ["Field labor", "Terracing & irrigation works", "Tractor driving", "Road and bridge building", "Night shifts during campaigns", "Militia drills"],
    uncounted: ["Cooking for the household", "Fetching water", "Washing clothes", "Spinning & weaving", "Sewing clothes and cloth shoes", "Childcare", "Caring for in-laws", "Childbirth & recovery"]
  };
  const tasks = $("#tasks");
  function setShift(k) {
    $$("[data-shift]").forEach(b => b.classList.toggle("is-on", b.dataset.shift === k));
    tasks.classList.toggle("is-uncounted", k === "uncounted");
    tasks.innerHTML = TASKS[k].map((t, i) => `<li style="animation-delay:${i * 0.05}s">${t}</li>`).join("");
  }
  $$("[data-shift]").forEach(b => b.addEventListener("click", () => setShift(b.dataset.shift)));
  setShift("counted");

  const barObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$(".bar__fill", e.target).forEach(f => f.style.width = (+f.dataset.v / 10 * 100 || 2) + "%");
    barObs.disconnect();
  }), { threshold: 0.4 });
  barObs.observe($("#bars"));

  /* ---------- Flip cards (Room V) ---------- */
  $$(".card").forEach(c => c.addEventListener("click", () =>
    c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") !== "true")));

  /* ---------- Gallery timeline (Room VI) ---------- */
  const timeline = $("#timeline"), filters = $("#filters"), decades = $("#decades"), tlCount = $("#tlCount");
  let currentGallery = POSTERS.map(p => p.id);
  filters.innerHTML = Object.entries(TAGS).map(([k, v], i) =>
    `<button class="chip ${i === 0 ? "is-on" : ""}" data-tag="${k}">${v}</button>`).join("");

  const Y0 = 1950, Y1 = 1986, pct = y => ((y - Y0) / (Y1 - Y0)) * 100;
  function renderGallery(tag) {
    const list = POSTERS.filter(p => tag === "all" || p.tags.includes(tag));
    currentGallery = list.map(p => p.id);
    timeline.innerHTML = list.map((p, i) => `
      <button class="tl-card" data-open="${p.id}" style="animation-delay:${i * 0.03}s" aria-label="${esc(p.title)}, ${p.year}">
        <img src="${img(p.id)}" alt="" loading="lazy">
        <div class="tl-card__body"><div class="tl-card__year">${p.year}</div><div class="tl-card__title">${esc(p.title)}</div></div>
      </button>`).join("");
    decades.innerHTML = [1950, 1960, 1970, 1980].map(y => `<span style="left:${pct(y)}%">${y}s</span>`).join("") +
      list.map(p => `<i style="left:${pct(p.year)}%" title="${p.year}"></i>`).join("");
    tlCount.textContent = `${list.length} poster${list.length === 1 ? "" : "s"} · ${TAGS[tag]}`;
    timeline.scrollTo({ left: 0, behavior: "smooth" });
  }
  filters.addEventListener("click", e => {
    const b = e.target.closest("[data-tag]"); if (!b) return;
    $$(".chip", filters).forEach(c => c.classList.toggle("is-on", c === b));
    renderGallery(b.dataset.tag);
  });
  $$(".tl-btn").forEach(b => b.addEventListener("click", () =>
    timeline.scrollBy({ left: +b.dataset.dir * timeline.clientWidth * 0.8, behavior: "smooth" })));
  timeline.addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && timeline.scrollWidth > timeline.clientWidth) {
      const atStart = timeline.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = timeline.scrollLeft + timeline.clientWidth >= timeline.scrollWidth - 1 && e.deltaY > 0;
      if (!atStart && !atEnd) { e.preventDefault(); timeline.scrollLeft += e.deltaY; }
    }
  }, { passive: false });
  renderGallery("all");

  /* ---------- After Mao comparison (Room VII) ---------- */
  const baImg = $("#baImg"), baCap = $("#baCap");
  function setBA(id) {
    const p = byId[id];
    $$(".ba__item").forEach(b => b.classList.toggle("is-on", b.dataset.id === id));
    baImg.style.opacity = 0;
    setTimeout(() => { baImg.src = img(id); baImg.alt = p.title; baImg.style.opacity = 1; }, 150);
    baCap.innerHTML = `<strong>${p.date}:</strong> <em>${esc(p.title)}</em>. ${esc(p.note)}`;
  }
  $$(".ba__item").forEach(b => b.addEventListener("click", () => setBA(b.dataset.id)));
  baImg.addEventListener("click", () => openLB($(".ba__item.is-on").dataset.id, ["e16-108", "e18-136", "e13-276", "e13-257"]));
  baImg.style.cursor = "zoom-in";
  setBA("e16-108");

  /* ---------- Verdict ---------- */
  const vr = $("#verdictRange"), vo = $("#verdictOut");
  const saved = localStorage.getItem("halfsky-verdict");
  if (saved !== null) vr.value = saved;
  $("#verdictBtn").addEventListener("click", () => {
    const v = +vr.value, V = VERDICTS.find(x => v <= x.max);
    localStorage.setItem("halfsky-verdict", v);
    $("#verdictTitle").textContent = V.title;
    $("#verdictText").textContent = V.text;
    vo.hidden = false;
    vo.style.animation = "none"; void vo.offsetWidth; vo.style.animation = "";
  });
})();
