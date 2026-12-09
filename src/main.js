import { routes } from "./data.js";
import "./style.css";

const app = document.querySelector("#app");
const state = {
  category: "All",
  ranking: "overall",
  query: "",
  pace: "Show me around",
  selectedRoute: null,
  extras: new Set(),
};

const npr = (amount) => `NPR ${amount.toLocaleString("en-US")}`;

const icon = (name, className = "") => {
  const paths = {
    pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    close: '<path d="m18 6-12 12M6 6l12 12"/>',
    bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
  };
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
};

function artwork(route, className = "") {
  const [sky, middle, foreground] = route.colors;
  const peak = route.scene === "city"
    ? '<path d="M0 121 29 91l19 15 28-37 30 39 22-21 34 31v58H0Z" fill="#ab6754"/><path d="M15 139 40 112l18 13 27-27 31 35 23-19 22 17v27H15Z" fill="#c88666"/>'
    : route.scene === "forest"
      ? '<path d="M0 125 38 76l33 43 33-61 36 67 23-28 37 37v45H0Z" fill="#667d61"/><path d="M0 148 28 110l30 28 36-32 31 38 31-23 44 31v30H0Z" fill="#425b4e"/>'
      : route.scene === "ridge"
        ? '<path d="m0 142 30-39 29 18 32-76 35 69 29-20 35 47v48H0Z" fill="#e9e3d2"/><path d="m0 154 42-31 34 11 39-41 35 39 38-20v47H0Z" fill="#64796c"/>'
        : '<path d="m0 133 32-39 24 19 39-71 31 55 27-34 47 67v48H0Z" fill="#e9e5d7"/><path d="m0 143 33-22 28 15 35-40 27 30 33-18 44 34v39H0Z" fill="#738879"/>';
  const village = route.scene === "village"
    ? '<g fill="#a76b53"><path d="M24 147h25v20H24z"/><path d="m20 148 16-13 17 13Z"/><path d="M140 137h29v26h-29z"/><path d="m136 138 18-15 19 15Z"/></g><g stroke="#f4d8ac" stroke-width="2"><path d="M31 154h5m8 0h3m100-9h5m9 0h4"/></g>'
    : "";
  const trail = route.scene === "peak" || route.scene === "ridge"
    ? '<path d="M41 183c23-19 5-31 31-43s18-22 31-38 17-11 20-30" fill="none" stroke="#f8e5c4" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 7"/>'
    : "";
  return `<svg class="route-art ${className}" viewBox="0 0 200 200" role="img" aria-label="Illustration of the landscape around ${route.name}">
    <defs><linearGradient id="sky-${route.id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${middle}"/></linearGradient></defs>
    <rect width="200" height="200" fill="url(#sky-${route.id})"/>
    <circle cx="151" cy="49" r="19" fill="#f3d9ad" opacity=".92"/>
    <path d="m0 130 38-49 27 30 39-57 37 61 24-30 35 38v77H0Z" fill="${foreground}" opacity=".72"/>
    ${peak}${trail}${village}
    <path d="M0 176c31-13 61-5 92-12s68-4 108 7v29H0Z" fill="${foreground}"/>
    <path d="M15 200c10-20 23-29 31-38m121 38c-12-24-25-36-35-43" stroke="#455d50" stroke-width="4" fill="none" opacity=".6"/>
  </svg>`;
}

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="#" aria-label="Saathi home">
      <span class="brand-mark"><svg viewBox="0 0 36 32" aria-hidden="true"><path d="M2 26 13 7l7 12 5-8 9 15H2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m9 26 8-8 8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></span>
      <span>saathi<span class="brand-period">.</span></span>
    </a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a href="#discover">Find a journey</a>
      <a href="#how-it-works">How it works</a>
      <a href="#local-first">Travel local</a>
    </nav>
    <button class="header-plan" id="open-plan">${icon("bag")}<span>Your trip</span><span class="plan-count" id="plan-count">0</span></button>
  </header>

  <main>
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> A little closer to the real Nepal</div>
        <h1>Big mountains.<br/><em>Clear plans.</em></h1>
        <p class="hero-intro">Find your kind of Nepal, with the right local people and the whole journey in one place.</p>
        <form class="search-bar" id="search-form">
          <label class="search-field">${icon("pin")}<span><small>GO SOMEWHERE</small><input id="destination-search" type="search" placeholder="Try Langtang, Pokhara..." autocomplete="off"/></span></label>
          <span class="search-divider"></span>
          <label class="search-field search-date">${icon("star")}<span><small>YOUR PACE</small><select id="pace-select" aria-label="Choose your travel pace"><option>Show me around</option><option>Easy days</option><option>Big adventure</option></select></span></label>
          <button type="submit" class="search-submit" aria-label="Find journeys">${icon("arrow")}</button>
        </form>
        <div class="hero-note">${icon("shield")} Real prices. Local knowledge. No guesswork.</div>
      </div>
      <div class="hero-art" aria-label="Original illustration of a Himalayan landscape">
        <div class="art-caption"><span class="caption-line"></span><span>28°12' N, 85°34' E</span><small>Somewhere on the trail</small></div>
        <svg class="hero-landscape" viewBox="0 0 690 550" role="img" aria-label="Illustrated Himalayan peaks and a winding trail">
          <defs>
            <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f0c995"/><stop offset="1" stop-color="#d89c76"/></linearGradient>
            <linearGradient id="hero-hill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8f9e84"/><stop offset="1" stop-color="#405b51"/></linearGradient>
          </defs>
          <rect width="690" height="550" rx="8" fill="url(#hero-sky)"/>
          <circle cx="500" cy="121" r="53" fill="#f7e1b5"/>
          <path d="m0 342 126-176 67 94 118-192 112 173 79-107 188 208v208H0Z" fill="#e7e1d3"/>
          <path d="m274 260 37-192 49 75-28-3-22 27-13-7-23 100Zm115 29 32-156 39 57-25-8-21 18-9-5-16 94Z" fill="#fffaf0" opacity=".78"/>
          <path d="m0 366 113-96 75 55 103-124 105 145 79-69 99 65 116-79v287H0Z" fill="#738777"/>
          <path d="m0 410 124-51 88 43 110-83 113 76 90-59 92 44 73-25v195H0Z" fill="url(#hero-hill)"/>
          <path d="M333 550c-7-45 21-70 3-99s-50-47-24-80 27-64 4-104" fill="none" stroke="#ead1a8" stroke-width="8" stroke-linecap="round"/>
          <path d="M333 550c-7-45 21-70 3-99s-50-47-24-80 27-64 4-104" fill="none" stroke="#f9eddb" stroke-width="2" stroke-dasharray="3 12" stroke-linecap="round"/>
          <g fill="#334e43"><path d="m78 427 17-53 17 53h-11l16 48H72l16-48Z"/><path d="m548 426 15-46 15 46h-9l14 42h-39l14-42Z"/><path d="m492 467 11-35 12 35h-7l10 32h-31l10-32Z"/></g>
          <g fill="#bc795e"><path d="M180 411h33v25h-33z"/><path d="m174 412 22-19 23 19Z"/></g>
          <path d="M0 496c108-24 195 24 292 8s193-27 398-1v47H0Z" fill="#344e44" opacity=".65"/>
        </svg>
        <div class="floating-note"><span class="floating-icon">${icon("star")}</span><span><b>Less scrolling,</b><br/>more being here.</span></div>
        <div class="art-stamp">NEPAL<br/><span>01 / 77</span></div>
      </div>
      <div class="hero-bottom">
        <span>FOR THE CURIOUS, NOT JUST THE CHECKLIST</span>
        <a href="#discover">Find your way in ${icon("arrow")}</a>
      </div>
    </section>

    <section class="discover section-wrap" id="discover">
      <div class="section-heading">
        <div><p class="eyebrow eyebrow-dark">THE GOOD PART STARTS HERE</p><h2>Where will Nepal <em>take you?</em></h2></div>
        <p class="section-aside">Small trails, big days, and the places in between.<br/>Every option chosen with care.</p>
      </div>
      <div class="discover-toolbar">
        <div class="category-tabs" role="group" aria-label="Filter by experience type">
          <button class="category-tab active" data-category="All">All journeys <span>06</span></button>
          <button class="category-tab" data-category="Trek">Treks</button>
          <button class="category-tab" data-category="Hike">Day hikes</button>
          <button class="category-tab" data-category="Culture">Culture & nature</button>
        </div>
        <div class="rank-control"><span>Sort by</span><select id="ranking-select" aria-label="Sort journeys"><option value="overall">Saathi's picks</option><option value="price">Price</option><option value="nature">Nature</option><option value="variety">Variety</option><option value="difficulty">Difficulty</option><option value="risk">Risk</option></select></div>
      </div>
      <div class="results-meta"><span id="results-count">A few good places to start</span><span>${icon("shield")} Prices shown upfront</span></div>
      <div class="route-grid" id="route-grid"></div>
      <div class="empty-state" id="empty-state" hidden><span>We haven't mapped that one yet.</span><p>Try a place like Pokhara, Langtang, or Kathmandu.</p><button class="text-button" id="clear-search">See all journeys ${icon("arrow")}</button></div>
    </section>

    <section class="local-band" id="local-first">
      <div class="local-art">
        <div class="local-sun"></div><div class="local-mountain mountain-back"></div><div class="local-mountain mountain-front"></div>
        <div class="local-person"><span></span><i></i></div>
        <span class="local-art-label">A better kind of souvenir: a story.</span>
      </div>
      <div class="local-copy" id="how-it-works">
        <p class="eyebrow">THE PEOPLE MAKE THE PLACE</p>
        <h2>Go with someone<br/>who <em>calls it home.</em></h2>
        <p>Meet local guides, family-run stays, and the small businesses that make a route feel like more than a line on a map.</p>
        <div class="local-points"><span>${icon("check")} Clear, upfront local prices</span><span>${icon("check")} Reviews from real travellers</span></div>
        <button class="outline-button" id="meet-guides">Meet your local crew ${icon("arrow")}</button>
      </div>
      <div class="local-side-note">GOOD TRAVEL<br/>GOES BOTH WAYS</div>
    </section>

    <section class="trust-strip">
      <div><span class="trust-number">01</span><p><b>Know before you go.</b><br/>Real prices, route notes, and what to expect.</p></div>
      <div><span class="trust-number">02</span><p><b>Keep it local.</b><br/>Guides and stays rooted in the places you visit.</p></div>
      <div><span class="trust-number">03</span><p><b>Travel your way.</b><br/>Go independently where you can; get a guide where you must.</p></div>
    </section>
  </main>

  <footer class="site-footer"><a class="brand footer-brand" href="#">saathi<span class="brand-period">.</span></a><span>Made for the long way around.</span><span>NEPAL, THOUGHTFULLY TRAVELLED</span></footer>

  <dialog class="route-dialog" id="route-dialog"></dialog>
  <div class="drawer-backdrop" id="drawer-backdrop"></div>
  <aside class="trip-drawer" id="trip-drawer" aria-label="Your trip plan" aria-hidden="true">
    <div class="drawer-head"><div><p class="eyebrow eyebrow-dark">A PLAN, NOT A PACKAGE</p><h2>Your trip, <em>taking shape.</em></h2></div><button class="icon-button" id="close-plan" aria-label="Close trip plan">${icon("close")}</button></div>
    <div class="drawer-body" id="drawer-body"></div>
    <div class="drawer-foot" id="drawer-foot"></div>
  </aside>
`;

const routeGrid = document.querySelector("#route-grid");
const routeDialog = document.querySelector("#route-dialog");
const drawer = document.querySelector("#trip-drawer");
const backdrop = document.querySelector("#drawer-backdrop");

function cardTemplate(route, index) {
  const tag = route.protectedArea
    ? `<span class="route-tag protected">${icon("shield")} Guide required</span>`
    : `<span class="route-tag">${route.level} pace</span>`;
  return `<article class="route-card" style="--card-delay:${index * 70}ms">
    <button class="route-card-main" data-route="${route.id}" aria-label="Explore ${route.name}">
      <div class="route-image">${artwork(route)}<span class="image-index">0${index + 1}</span><span class="route-type">${route.kind}</span></div>
      <div class="route-card-content"><div class="route-meta"><span>${icon("pin")}${route.region}</span><span>${route.days} days</span></div>
        <h3>${route.name}</h3><div class="route-bottom"><span class="rating">${icon("star")} ${route.rating.toFixed(1)} <small>(${route.reviews} verified)</small></span><span class="route-price"><small>from</small> ${npr(route.price)}</span></div>
        <div class="route-tags">${tag}<span class="route-tag risk-tag">${route.risk < 20 ? "Low" : route.risk < 35 ? "Steady" : "Plan ahead"} risk</span></div>
      </div>
    </button>
    <button class="card-arrow" data-route="${route.id}" aria-label="View ${route.name} details">${icon("arrow")}</button>
  </article>`;
}

function renderRoutes() {
  const query = state.query.trim().toLowerCase();
  const visible = routes.filter((route) => {
    const matchesCategory = state.category === "All" || route.kind === state.category;
    const matchesQuery = !query || `${route.name} ${route.region} ${route.kind} ${route.description}`.toLowerCase().includes(query);
    const matchesPace = state.pace === "Show me around"
      || (state.pace === "Easy days" && route.difficulty <= 2)
      || (state.pace === "Big adventure" && route.difficulty >= 3);
    return matchesCategory && matchesQuery && matchesPace;
  });
  const ranking = {
    overall: (a, b) => (b.nature + b.variety - b.difficulty * 10 - b.risk) - (a.nature + a.variety - a.difficulty * 10 - a.risk),
    nature: (a, b) => b.nature - a.nature,
    price: (a, b) => a.price - b.price,
    variety: (a, b) => b.variety - a.variety,
    difficulty: (a, b) => a.difficulty - b.difficulty,
    risk: (a, b) => a.risk - b.risk,
  };
  visible.sort(ranking[state.ranking]);
  routeGrid.innerHTML = visible.map(cardTemplate).join("");
  document.querySelector("#results-count").textContent = query
    ? `${visible.length} ${visible.length === 1 ? "journey" : "journeys"} near “${state.query.trim()}”`
    : `${visible.length} hand-picked ways into Nepal`;
  document.querySelector("#empty-state").hidden = visible.length > 0;
  routeGrid.hidden = visible.length === 0;
}

function openRoute(routeId) {
  const route = routes.find((item) => item.id === routeId);
  if (!route) return;
  const guideMarkup = route.protectedArea
    ? `<div class="guide-notice">${icon("shield")}<span><b>This route needs a licensed guide.</b><br/>We'll include a verified local guide in your plan for the protected-area section.</span></div>`
    : `<div class="guide-notice guide-optional">${icon("shield")}<span><b>Your pace, your call.</b><br/>Go independently, or add a verified local guide to your plan.</span></div>`;
  routeDialog.innerHTML = `<div class="dialog-art">${artwork(route)}<button class="icon-button dialog-close" aria-label="Close details">${icon("close")}</button><span class="route-type">${route.kind}</span></div>
    <div class="dialog-content"><div class="dialog-kicker">${icon("pin")} ${route.region} <span>·</span> ${route.days} days</div>
      <h2>${route.name}</h2><p class="dialog-description">${route.description}</p>
      <div class="dialog-rating">${icon("star")} ${route.rating.toFixed(1)} <b>${route.reviews} verified traveller reviews</b><span> · </span>${route.level} pace</div>
      <div class="highlight-list">${route.highlights.map((item, index) => `<span><small>0${index + 1}</small>${item}</span>`).join("")}</div>
      ${guideMarkup}
      <div class="dialog-footer"><div><small>From / person</small><b>${npr(route.price)}</b></div><button class="primary-button" id="add-route">${state.selectedRoute === route.id ? "In your trip" : "Add to my trip"} ${icon("arrow")}</button></div>
    </div>`;
  routeDialog.showModal();
  routeDialog.querySelector(".dialog-close").addEventListener("click", () => routeDialog.close());
  routeDialog.querySelector("#add-route").addEventListener("click", () => {
    state.selectedRoute = route.id;
    state.extras = new Set(["stay", "transport"]);
    if (route.protectedArea) state.extras.add("guide");
    updateTrip();
    routeDialog.close();
    openPlanner();
  });
}

const extras = [
  { id: "stay", name: "A local place to stay", detail: "Family-run guesthouse · 3 nights", price: 7800 },
  { id: "transport", name: "Getting to the trail", detail: "Shared local transport · return", price: 3200 },
  { id: "gear", name: "Trek-ready gear", detail: "Daypack, poles & rain layer", price: 1800 },
  { id: "guide", name: "Verified local guide", detail: "Licensed, local, and fairly paid", price: 6500 },
];

function updateTrip() {
  const route = routes.find((item) => item.id === state.selectedRoute);
  const count = route ? 1 + (state.extras.size) : 0;
  document.querySelector("#plan-count").textContent = count;
  if (!route) {
    document.querySelector("#drawer-body").innerHTML = `<div class="empty-plan"><div class="empty-plan-mark">${icon("bag")}</div><h3>Your trip is yours to shape.</h3><p>Find a route that feels right. We'll help you join the practical pieces together.</p><a href="#discover" class="drawer-link" id="browse-routes">Browse the journeys ${icon("arrow")}</a></div>`;
    document.querySelector("#drawer-foot").innerHTML = `<span>Start with a place, not a package.</span>`;
    document.querySelector("#browse-routes").addEventListener("click", closePlanner);
    return;
  }

  const isGuideRequired = route.protectedArea;
  const selectedExtras = extras.filter((extra) => state.extras.has(extra.id));
  const total = route.price + selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
  document.querySelector("#drawer-body").innerHTML = `<div class="plan-route-card">${artwork(route)}<div><span>${route.region}</span><h3>${route.name}</h3><p>${route.days} days · ${route.level} pace</p></div><button class="remove-route" id="remove-route" aria-label="Remove route">${icon("close")}</button></div>
    ${isGuideRequired ? `<div class="required-guide">${icon("shield")} <span><b>Guide required for this route</b><small>Protected-area rules apply. We've added a verified guide to your plan.</small></span></div>` : `<div class="free-route-note">${icon("check")} Go guide-free, or add a local guide below.</div>`}
    <div class="plan-section-title"><span>MAKE IT YOURS</span><small>Pick what you'll need</small></div>
    <div class="extra-list">${extras.map((extra) => {
      const required = extra.id === "guide" && isGuideRequired;
      const checked = state.extras.has(extra.id);
      return `<label class="extra-option ${required ? "required" : ""}"><input type="checkbox" data-extra="${extra.id}" ${checked ? "checked" : ""} ${required ? "disabled" : ""}/><span class="custom-check">${icon("check")}</span><span class="extra-info"><b>${extra.name}${required ? " <small>REQUIRED</small>" : ""}</b><small>${extra.detail}</small></span><span class="extra-price">+ ${npr(extra.price)}</span></label>`;
    }).join("")}</div>
    <div class="plan-trust">${icon("shield")} Only verified local partners. Pay the price you see.</div>`;
  document.querySelector("#drawer-foot").innerHTML = `<div class="total-row"><span>ESTIMATED TRIP TOTAL</span><b>${npr(total)}</b></div><button class="primary-button checkout-button" id="demo-confirm">Looks good ${icon("arrow")}</button><p class="demo-note">A prototype plan — no booking or payment is made.</p>`;
  document.querySelector("#remove-route").addEventListener("click", () => {
    state.selectedRoute = null;
    state.extras.clear();
    updateTrip();
  });
  document.querySelectorAll("[data-extra]").forEach((input) => {
    input.addEventListener("change", (event) => {
      const id = event.currentTarget.dataset.extra;
      if (event.currentTarget.checked) state.extras.add(id);
      else state.extras.delete(id);
      updateTrip();
      document.querySelector(`[data-extra="${id}"]`)?.focus();
    });
  });
  document.querySelector("#demo-confirm").addEventListener("click", (event) => {
    event.currentTarget.innerHTML = `${icon("check")} Plan saved for your demo`;
    event.currentTarget.classList.add("confirmed");
  });
}

function openPlanner() {
  updateTrip();
  drawer.classList.add("open");
  backdrop.classList.add("visible");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("drawer-open");
  document.querySelector("#close-plan").focus();
}

function closePlanner() {
  drawer.classList.remove("open");
  backdrop.classList.remove("visible");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("drawer-open");
}

document.querySelectorAll(".category-tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.category = button.dataset.category;
    document.querySelector(".category-tab.active").classList.remove("active");
    button.classList.add("active");
    renderRoutes();
  });
});
document.querySelector("#ranking-select").addEventListener("change", (event) => {
  state.ranking = event.currentTarget.value;
  renderRoutes();
});
document.querySelector("#pace-select").addEventListener("change", (event) => {
  state.pace = event.currentTarget.value;
  renderRoutes();
});
document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  state.query = document.querySelector("#destination-search").value;
  renderRoutes();
  document.querySelector("#discover").scrollIntoView({ behavior: "smooth" });
});
document.querySelector("#clear-search").addEventListener("click", () => {
  state.query = "";
  document.querySelector("#destination-search").value = "";
  renderRoutes();
});
routeGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-route]");
  if (button) openRoute(button.dataset.route);
});
document.querySelector("#open-plan").addEventListener("click", openPlanner);
document.querySelector("#close-plan").addEventListener("click", closePlanner);
backdrop.addEventListener("click", closePlanner);
document.querySelector("#meet-guides").addEventListener("click", () => {
  state.category = "Trek";
  document.querySelectorAll(".category-tab").forEach((button) => button.classList.toggle("active", button.dataset.category === "Trek"));
  renderRoutes();
  document.querySelector("#discover").scrollIntoView({ behavior: "smooth" });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.classList.contains("open")) closePlanner();
});

renderRoutes();
updateTrip();
