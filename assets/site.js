const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const waDigits = CONFIG.phone.replace(/\D/g, "");
const waUrl = msg => `https://wa.me/${waDigits}?text=${encodeURIComponent(msg)}`;

document.querySelectorAll("[data-maps]").forEach(e => Object.assign(e, { href: CONFIG.maps, target: "_blank", rel: "noopener" }));
if ($("address")) $("address").textContent = CONFIG.address;
if ($("map")) $("map").src = `https://www.google.com/maps?q=${CONFIG.lat},${CONFIG.lng}&z=17&output=embed`;
$("contact").innerHTML = [
  waDigits && `<a href="tel:+${waDigits}">${esc(CONFIG.phone)}</a>`,
  waDigits && `<a href="${esc(waUrl("Hi, I have a question for The Sacred Bean."))}" target="_blank" rel="noopener">WhatsApp</a>`,
  CONFIG.instagram && `<a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">Instagram</a>`,
  CONFIG.email && `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`,
  `<a href="${esc(CONFIG.maps)}" target="_blank" rel="noopener">Google Maps</a>`
].filter(Boolean).map(x => `<li>${x}</li>`).join("");

/* ---- All-pages menu ---- */
$("open-nav").addEventListener("click", () => $("nav").showModal());
$("close-nav").addEventListener("click", () => $("nav").close());

/* ---- Photo and video viewer ---- */
function openBox({ photo, video, label, alt = "" }) {
  $("stage").innerHTML = video ? `<video src="${esc(video)}" poster="${esc(photo)}" controls autoplay playsinline muted></video>` : `<img src="${esc(photo)}" alt="${esc(alt)}">`;
  $("cap").textContent = label;
  $("box").showModal();
  $("film-video")?.pause();
}
$("close").addEventListener("click", () => $("box").close());
$("box").addEventListener("click", e => { if (e.target === $("box")) $("box").close(); });
$("box").addEventListener("close", () => { $("stage").innerHTML = ""; });

const dishes = Object.values(CONFIG.menu).flat();

/* ---- Floating beans behind headings ---- */
if ($("beans")) $("beans").innerHTML = [[3,12,30,20],[38,6,24,70],[47,82,40,-30],[30,90,26,10],[56,10,34,140],[95,16,44,40],[92,62,28,-60],[1,74,38,100],[70,92,30,25]].map(([x, y, w, a]) =>
  `<svg class="bean" viewBox="0 0 40 28" style="left:${x}%;top:${y}%;--s:${w}px;--r:${a}deg"><path d="M2 17C1 7 12 0 24 1c7 .5 12 3 14 7-10-1-15 1-20 5S9 18 2 17z"/><path d="M38 11c1 10-10 17-22 16-7-.5-12-3-13-7 10 1 15-1 20-5s9-5 15-4z"/></svg>`).join("");

/* ---- Posters ---- */
const artHtml = (p, how = "lazy") => `<div class="art">${p.art.map(([src, x, y, w, round], i) => `<img${round ? ` class="round"` : ""} ${how === "hold" ? "data-src" : "src"}="assets/${esc(src)}"${how === "lazy" ? ' loading="lazy"' : ""} decoding="async" alt="" style="left:${x}%;bottom:${y}%;width:${w}%;--n:${i}">`).join("")}${p.art[0][0].includes("cappuccino") ? `<span class="steam"><i></i><i></i><i></i></span>` : ""}</div>`;
if ($("posters")) $("posters").innerHTML = CONFIG.posters.map(p => `<li><article class="poster" style="--c:${esc(p.color)};--ring:${esc(p.ring)}"><div class="ptop"><div class="pbrand"><img src="assets/logo.webp" alt="">The Sacred Bean</div><h3 class="big">${p.big.map(esc).join("<br>")}</h3><p class="side">${esc(p.side)}</p>${artHtml(p)}<div class="badge"><span>${esc(p.badge)}</span></div></div>
  <div class="pbot"><h4>${esc(p.offer || "Try this combo")}</h4><p class="combo"><span>${esc(p.combo[0])}</span><span><i>+</i>${esc(p.combo[1])}</span></p><a href="${esc(p.link)}">${esc(p.button)}</a></div></article></li>`).join("");

/* ---- Sliders: food on the front page, games below it. They turn by themselves unless paused, off screen, or the visitor prefers less motion ---- */
document.querySelectorAll(".slider").forEach(box => {
  const cafe = box.dataset.kind === "cafe", list = [...CONFIG.posters.filter(p => p.kind === box.dataset.kind), ...(cafe ? CONFIG.frontSlides : [])];
  const plates = cafe ? CONFIG.frontPlates.map(n => dishes.find(d => d[1] === n)).filter(d => d?.[0]) : [];
  box.innerHTML = `${cafe ? `<ul class="plates">${plates.map(([p, n], i) => `<li style="--k:${i}"><button aria-label="Enlarge photo: ${esc(n)}"><img src="assets/${esc(p)}" alt=""></button></li>`).join("")}</ul>` : ""}<div class="slides">${list.map((p, n) => `<div class="slide" style="--ring:${esc(p.ring)}"><p class="big">${p.big.map(l => `<span>${esc(l)}</span>`).join(" ")}</p>${artHtml(p, n ? "hold" : cafe ? "now" : "lazy")}<div class="words"><p class="sub">${esc(p.side)}</p><div class="row"><a class="btn go" href="${esc(p.link)}">${esc(p.button)}</a><a class="btn" href="${cafe ? "visit.html" : "games.html"}">${cafe ? "Find us" : "All games"}</a></div></div></div>`).join("")}</div>
  <div class="pick2"><span></span><button aria-label="Previous slide">&larr;</button><button></button><button aria-label="Next slide">&rarr;</button></div>`;
  const slides = [...box.querySelector(".slides").children], [count, prev, pause, next] = box.querySelector(".pick2").children;
  let at = 0, turning = !calm, turn;
  const go = i => {
    at = (i + slides.length) % slides.length;
    slides.forEach((x, n) => x.classList.toggle("on", n === at));
    // pictures for this slide and the next one only, so the page does not fetch all of them up front
    [slides[at], slides[(at + 1) % slides.length]].forEach(x => x.querySelectorAll("img[data-src]").forEach(img => { img.src = img.dataset.src; img.removeAttribute("data-src"); }));
    count.textContent = `${at + 1} / ${slides.length}`;
    box.parentNode.style.setProperty("--c", list[at].color);
    setTurning(turning);
  };
  const setTurning = on => {
    turning = on;
    pause.textContent = on ? "Pause" : "Play";
    clearInterval(turn);
    if (on) turn = setInterval(() => { const r = box.getBoundingClientRect(); if (!document.hidden && r.bottom > 0 && r.top < innerHeight) go(at + 1); }, 5000);
  };
  box.querySelectorAll(".plates button").forEach((b, i) => b.addEventListener("click", () => openBox({ photo: `assets/${plates[i][0]}`, label: plates[i][1], alt: plates[i][1] })));
  prev.addEventListener("click", () => go(at - 1));
  next.addEventListener("click", () => go(at + 1));
  pause.addEventListener("click", () => setTurning(!turning));
  // swipe left or right to change slide on a touch screen
  let sx = 0, sy = 0;
  box.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go(at + (dx < 0 ? 1 : -1)); }, { passive: true });
  go(0);
});

/* ---- Photo slides ---- */
if ($("reel")) (() => {
$("reel").innerHTML = CONFIG.reel.map((x, i) => `<li${x.big ? ' class="big"' : ""}><button class="shot" data-i="${i}" aria-label="${x.video ? "Play video" : "Enlarge photo"}: ${esc(x.label)}"><img src="${esc(x.photo)}" alt="${esc(x.alt)}"${i > 2 ? ' loading="lazy"' : ""}>${x.video ? "<b>Play video</b>" : ""}<span>${esc(x.label)}</span></button></li>`).join("");
$("reel").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openBox(CONFIG.reel[b.dataset.i]); });
const slide = dir => $("reel").scrollBy({ left: dir * $("reel").clientWidth * .7, behavior: calm ? "auto" : "smooth" });
$("reel-prev").addEventListener("click", () => slide(-1));
$("reel-next").addEventListener("click", () => slide(1));
})();

/* ---- Gallery page ---- */
if ($("wall")) {
  const all = [CONFIG.reel[0], ...CONFIG.galleryExtra, ...CONFIG.reel.slice(1)];
  $("wall").innerHTML = all.map((x, i) => `<li class="${x.big ? "big" : x.tall ? "tall" : ""}"><button class="shot" data-i="${i}" aria-label="${x.video ? "Play video" : "Enlarge photo"}: ${esc(x.label)}"><img src="${esc(x.photo)}" alt="${esc(x.alt)}"${i > 5 ? ' loading="lazy"' : ""}>${x.video ? "<b>Play video</b>" : ""}<span>${esc(x.label)}</span></button></li>`).join("");
  $("wall").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openBox(all[b.dataset.i]); });
}

/* ---- Food ---- */
const DIET = { veg: "Veg", egg: "Contains egg", nonveg: "Non-veg" };
const mark = d => DIET[d] ? `<span class="diet ${d}" role="img" aria-label="${DIET[d]}"></span>` : "";
if ($("food")) {
  $("food").innerHTML = CONFIG.homeDishes.map(n => dishes.find(d => d[1] === n)).filter(Boolean).map(([p, n, , , diet]) => {
    const cut = p.startsWith("products/") && !p.includes("photo");
    return `<li><button class="dish" aria-label="Enlarge photo: ${esc(n)}" data-p="assets/${esc(p)}" data-n="${esc(n)}"><figure${cut ? ` class="cut"` : ""}><img src="assets/${esc(p)}" alt="" loading="lazy"></figure><div>${mark(diet)}${esc(n)}</div></button></li>`;
  }).join("");
  $("food").addEventListener("click", e => { const b = e.target.closest("button"); if (b) openBox({ photo: b.dataset.p, label: b.dataset.n, alt: b.dataset.n }); });
}
if ($("menu-list")) {
  const show = group => {
    $("menu-list").classList.toggle("one", group !== "All");
    $("menu-list").innerHTML = Object.entries(CONFIG.menu).filter(([g]) => group === "All" || g === group).map(([g, list]) => {
      const [photo, color] = CONFIG.menuLook[g] || ["", "#6B321D"];
      return `<article class="board" style="--c:${esc(color)}"><header><h2>${esc(g)}</h2>${photo ? `<img src="assets/${esc(photo)}" alt="" width="190" height="190" loading="lazy" decoding="async">` : ""}</header><ul>${list.map(([, n, text, , diet]) =>
        `<li><div><h3>${esc(n)}</h3>${mark(diet)}</div><p>${esc(text)}</p></li>`).join("")}</ul></article>`;
    }).join("");
  };
  $("menu-filters").innerHTML = ["All", ...Object.keys(CONFIG.menu)].map((g, i) => `<button aria-pressed="${!i}">${esc(g)}</button>`).join("");
  $("menu-filters").addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;
    for (const b of $("menu-filters").children) b.setAttribute("aria-pressed", b === e.target);
    show(e.target.textContent);
  });
  $("menu-key").innerHTML = Object.entries(DIET).map(([d, t]) => `<li>${mark(d)}${t}</li>`).join("");
  show("All");
}

/* ---- Play ---- */
const bookUrl = k => waUrl(k ? `Hi, I would like to book ${k} at The Sacred Bean.` : "Hi, I would like to book at The Sacred Bean.");
if ($("zones")) $("zones").innerHTML = CONFIG.zones.map((z, i) => `<article><img src="${esc(z.photo)}" alt="${esc(z.alt)}"${i ? ' loading="lazy"' : ""} decoding="async"><div class="txt"><h3>${esc(z.title)}</h3><p>${esc(z.text)}</p><a class="btn go" href="${esc(bookUrl(z.book))}" target="_blank" rel="noopener">Book ${esc(z.title)}</a></div></article>`).join("");
if ($("games")) {
  const home = $("games").hasAttribute("data-teaser");
  const showGames = type => { $("games").innerHTML = CONFIG.games.filter(g => home ? g.home : !g.homeOnly && (type === "All" || g.type === type)).map(g => `<li><figure${g.cover ? ' class="box"' : ""}><img src="${esc(g.photo)}" alt="" loading="lazy" decoding="async"></figure><div class="t"><h3>${esc(g.name)}</h3><small>${esc(g.players)}</small><p>${esc(g.text)}</p><a href="${esc(bookUrl(g.book))}" target="_blank" rel="noopener" aria-label="Book ${esc(g.name)}">Book this</a></div></li>`).join(""); };
  showGames("All");
  if ($("game-filters")) {
    $("game-filters").innerHTML = ["All", ...new Set(CONFIG.games.map(g => g.type))].map((t, i) => `<button aria-pressed="${!i}">${esc(t)}</button>`).join("");
    $("game-filters").addEventListener("click", e => {
      if (e.target.tagName !== "BUTTON") return;
      for (const b of $("game-filters").children) b.setAttribute("aria-pressed", b === e.target);
      showGames(e.target.textContent);
    });
  }
}

/* ---- Hours, always in India time ---- */
const DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const mins = t => +t.slice(0, 2) * 60 + +t.slice(3);
const nice = t => { const h = +t.slice(0, 2), m = t.slice(3); return `${h % 12 || 12}${m === "00" ? "" : ":" + m} ${h % 24 < 12 ? "AM" : "PM"}`; };
const istNow = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "long", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { day: DAYS.indexOf(p.weekday), min: +p.hour * 60 + +p.minute, date: `${p.year}-${p.month}-${p.day}`, year: p.year };
};
function openState({ day, min }, hours) {
  const today = hours[DAYS[day]];
  if (today && min >= mins(today[0]) && min < mins(today[1])) return { open: true, text: `Open now, until ${nice(today[1])}` };
  for (let i = 0; i < 8; i++) {
    const d = DAYS[(day + i) % 7], h = hours[d];
    if (h && (i > 0 || min < mins(h[0]))) return { open: false, text: `Closed now, opens ${i === 0 ? "today" : i === 1 ? "tomorrow" : d} at ${nice(h[0])}` };
  }
  return { open: false, text: "Closed" };
}
function showHours() {
  const now = istNow(), s = openState(now, CONFIG.hours);
  if ($("status")) { $("status").className = "status" + (s.open ? " open" : ""); $("status").innerHTML = `<i></i>${s.text}`; }
  if ($("hours")) $("hours").innerHTML = Object.entries(CONFIG.hours).map(([d, h]) => `<div${d === DAYS[now.day] ? ' class="now"' : ""}><dt>${d}</dt><dd>${h ? `${nice(h[0])} to ${nice(h[1])}` : "Closed"}</dd></div>`).join("");
  $("year").textContent = now.year;
}
showHours(); setInterval(showHours, 60000);
if ($("hours-note")) $("hours-note").textContent = CONFIG.hoursConfirmed ? "" : "Hours can change. Check Google Maps before a late visit.";

/* ---- Booking ---- */
if ($("form")) (() => {
const F = $("form").elements;
$("kinds").innerHTML = CONFIG.bookingKinds.map((k, i) => `<label class="o"><input type="radio" name="kind" value="${esc(k)}"${i ? "" : " checked"}>${esc(k)}</label>`).join("");
function slotsFor(date) {
  const now = istNow(), h = CONFIG.hours[DAYS[new Date(date + "T00:00Z").getUTCDay()]], out = [];
  if (h) for (let m = Math.ceil(mins(h[0]) / 60) * 60; m < mins(h[1]); m += 60) if (date !== now.date || m > now.min) out.push(`${String(m / 60).padStart(2, "0")}:00`);
  return out;
}
const dayName = (iso, o) => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", ...o }).format(new Date(iso + "T00:00Z"));
(() => {
  const start = Date.parse(istNow().date + "T00:00Z"); let picked = false;
  $("days").innerHTML = Array.from({ length: 14 }, (_, i) => {
    const iso = new Date(start + i * 864e5).toISOString().slice(0, 10), free = slotsFor(iso).length > 0, on = free && !picked; picked ||= on;
    return `<label class="o"><input type="radio" name="date" value="${iso}"${on ? " checked" : ""}${free ? "" : " disabled"}><span>${i === 0 ? "Today" : i === 1 ? "Tomorrow" : dayName(iso, { weekday: "short" })}<small>${dayName(iso, { day: "numeric", month: "short" })}</small></span></label>`;
  }).join("");
})();
function fillTimes() {
  const was = F.time.value, s = slotsFor(F.date.value);
  F.time.innerHTML = s.map(t => `<option value="${t}">${nice(t)}</option>`).join("");
  F.time.value = s.includes(was) ? was : s.includes("18:00") ? "18:00" : s[0];
}
const niceDate = () => dayName(F.date.value, { weekday: "short", day: "numeric", month: "short" });
function summary() { $("send").textContent = `Request ${F.kind.value}, ${niceDate()}, ${F.time.value ? nice(F.time.value) : ""}`; }
$("form").addEventListener("change", e => { if (e.target.name === "date") fillTimes(); summary(); });
let players = 2;
const setPlayers = n => { players = Math.min(CONFIG.maxPlayers, Math.max(1, n)); $("players").textContent = players; };
$("less").addEventListener("click", () => setPlayers(players - 1));
$("plus").addEventListener("click", () => setPlayers(players + 1));
const want = new URLSearchParams(location.search).get("game");
if (CONFIG.bookingKinds.includes(want)) F.kind.value = want;
fillTimes(); summary();
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const name = F.name.value.trim();
  let problem = "";
  if (!name) problem = "Please enter your name.";
  else if (!slotsFor(F.date.value).includes(F.time.value)) { fillTimes(); summary(); problem = "That time has just passed. Pick another one."; }
  else if (!waDigits) problem = "WhatsApp booking is not switched on yet: the café's number still has to be added.";
  $("form-msg").textContent = problem;
  if (problem) return;
  const msg = ["Hi, I would like to book a slot at The Sacred Bean.", `Name: ${name}`, `Phone: ${F.phone.value}`, `Game: ${F.kind.value}`, `Date: ${niceDate()}`, `Time: ${nice(F.time.value)}`, `Players: ${players}`].join("\n");
  const a = Object.assign(document.createElement("a"), { href: waUrl(msg), target: "_blank", rel: "noopener", textContent: "Open it here." });
  $("form-msg").append("Your message is ready in WhatsApp. Press send there to finish. Nothing opened? ", a);
  a.click();
});
})();

/* ---- Intro video: plays silently while on screen, unless paused or the visitor prefers less motion or data ---- */
if ($("film-video")) (() => {
const film = $("film-video");
let filmAuto = !calm && !navigator.connection?.saveData;
film.addEventListener("play", () => { $("film-play").textContent = "Pause"; });
film.addEventListener("pause", () => { $("film-play").textContent = "Play"; });
$("film-play").addEventListener("click", () => { filmAuto = film.paused; if (film.paused) film.play().catch(() => {}); else film.pause(); });
new IntersectionObserver(([e]) => { if (!e.isIntersecting) film.pause(); else if (filmAuto && !$("box").open) film.play().catch(() => {}); }, { threshold: .4 }).observe(film);
})();

/* ---- Search engine data, built from CONFIG so it never disagrees with the page ---- */
const ld = { "@context": "https://schema.org", "@type": "CafeOrCoffeeShop", name: "The Sacred Bean",
  description: "Café and gaming lounge in Banashankari 6th Stage, Bengaluru.",
  address: { "@type": "PostalAddress", streetAddress: "Ground floor, 1/G, 4th Main Road, near RV College of Architecture, Banashankari 6th Stage, 4th Block", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560109", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: CONFIG.lat, longitude: CONFIG.lng }, hasMap: CONFIG.maps };
if (waDigits) ld.telephone = "+" + waDigits;
if (CONFIG.instagram) ld.sameAs = [CONFIG.instagram];
if (CONFIG.hoursConfirmed) ld.openingHoursSpecification = Object.entries(CONFIG.hours).filter(([, h]) => h).map(([d, h]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: d, opens: h[0], closes: h[1] }));
document.head.append(Object.assign(document.createElement("script"), { type: "application/ld+json", textContent: JSON.stringify(ld) }));

/* ---- Scroll effects: skipped when the visitor prefers less motion ---- */
if (!calm) {
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    e.target.classList.add("seen");
    setTimeout(() => e.target.classList.remove("rise", "seen"), 1300);
  }), { rootMargin: "0px 0px -7% 0px" });
  document.querySelectorAll("main .head .btn, main .head .nav2, .party li, .plan li, .rule li, .rule .pic, .faq details, .games li, #posters>li, .board, .food>li, .play article, .wall li, .film>*, .cta .btn, .book>*, .visit>*").forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight * .9) return;
    el.style.setProperty("--wait", `${[...el.parentNode.children].indexOf(el) % 4 * 90}ms`);
    el.classList.add("rise");
    seen.observe(el);
  });
  // section headings arrive one word at a time
  document.querySelectorAll("main .head h2, .cta h2, .rule h2, .plan h2").forEach(h => {
    if (h.getBoundingClientRect().top < innerHeight * .9) return;
    h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="word" style="--wait:${i * 80}ms">${esc(w)}</span>`).join(" ");
    h.classList.add("rise-words");
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { h.classList.add("seen"); o.disconnect(); } }, { rootMargin: "0px 0px -7% 0px" }).observe(h);
  });
  // posters lean towards the pointer
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) document.querySelectorAll("#posters .poster").forEach(c => {
    c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); c.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 14}deg`); c.style.setProperty("--rx", `${(.5 - (e.clientY - r.top) / r.height) * 10}deg`); });
    c.addEventListener("pointerleave", () => { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); });
  });
  const strips = [...document.querySelectorAll(".strip p")], cards = [...document.querySelectorAll(".stack article")];
  const drift = [...document.querySelectorAll(".poster .art, .rule .pic, .stack figure")];
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);
  const top = document.querySelector(".hero, .band");
  let due = false;
  const move = () => {
    due = false;
    bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
    if (top && scrollY < innerHeight * 1.3) top.style.setProperty("--y", scrollY);
    strips.forEach((p, i) => { const r = p.parentNode.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) p.style.transform = `translateX(${(i % 2 ? -1 : 1) * (r.top / innerHeight - .5) * 22 - 14}%)`; });
    cards.forEach((c, i) => { const n = cards[i + 1]; if (n) { const h = c.offsetHeight, gone = Math.min(1, Math.max(0, 1 - (n.getBoundingClientRect().top - c.getBoundingClientRect().top) / h)); c.style.setProperty("--gone", gone.toFixed(3)); } });
    drift.forEach(a => { const r = a.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) a.style.setProperty("--p", ((r.top + r.height / 2) / innerHeight - .5).toFixed(3)); });
  };
  addEventListener("scroll", () => { if (!due) { due = true; requestAnimationFrame(move); } }, { passive: true });
  move();
}
