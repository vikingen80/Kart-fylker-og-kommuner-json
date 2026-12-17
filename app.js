const pages = {
  home: { title: "God morgen, Ola", el: "home-page" },
  map: { title: "Samfunnet rundt deg", el: "map-page" },
  prep: { title: "Din beredskap", el: "prep-page" },
  alerts: { title: "Varsler", el: "alerts-page" }
};

function showPage(page) {
  Object.values(pages).forEach(p => document.getElementById(p.el).classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.page === page));
  document.getElementById(pages[page].el).classList.add("active");
  document.getElementById("page-title").textContent = pages[page].title;
  history.replaceState(null, "", `#${page}`);
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

const initialPage = location.hash.replace("#", "");
if (pages[initialPage]) showPage(initialPage);

const kitItems = [
  ["Drikke og vann", "72 timers forsyning", true],
  ["Mat uten tilberedning", "Knekkebrød, hermetikk", true],
  ["Hovedstrøm og lys", "Nødlader og batterier", true],
  ["Førstehjelpsutstyr", "Kontroller utløpsdato", false],
  ["Radio og DAB", "Batteri eller håndsveiv", false],
  ["Varm klær", "Til hvert familiemedlem", false]
];

const savedKit = JSON.parse(localStorage.getItem("narhet-kit") || "null");
if (savedKit) kitItems.forEach((item, i) => item[2] = savedKit[i]);

function renderChecklist() {
  const checklist = document.getElementById("checklist");
  checklist.innerHTML = kitItems.map((item, i) => `
    <div class="check-item ${item[2] ? "checked" : ""}">
      <label>
        <input type="checkbox" data-index="${i}" ${item[2] ? "checked" : ""}>
        <span class="check-box"><svg viewBox="0 0 24 24"><path d="m5 12 4 4 10-10"/></svg></span>
        <span class="check-name">${item[0]}<small>${item[1]}</small></span>
        <span class="check-status">${item[2] ? "✓" : ""}</span>
      </label>
    </div>
  `).join("");
  const count = kitItems.filter(item => item[2]).length;
  document.getElementById("kit-count").textContent = `${count} av ${kitItems.length}`;
  document.querySelectorAll(".check-item input").forEach(input => {
    input.addEventListener("change", () => {
      kitItems[Number(input.dataset.index)][2] = input.checked;
      localStorage.setItem("narhet-kit", JSON.stringify(kitItems.map(item => item[2])));
      renderChecklist();
    });
  });
}
renderChecklist();

const sosModal = document.getElementById("sos-modal");
function openSos() { sosModal.classList.add("open"); sosModal.setAttribute("aria-hidden", "false"); }
function closeSos() { sosModal.classList.remove("open"); sosModal.setAttribute("aria-hidden", "true"); }
document.getElementById("sos-btn").addEventListener("click", openSos);
document.getElementById("modal-close").addEventListener("click", closeSos);
sosModal.addEventListener("click", event => { if (event.target === sosModal) closeSos(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeSos(); });

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
}

document.getElementById("family-action").addEventListener("click", () => showPage("prep"));
document.getElementById("kit-action").addEventListener("click", () => showPage("prep"));
document.getElementById("continue-prep").addEventListener("click", () => showPage("prep"));
document.getElementById("notification-btn").addEventListener("click", () => showPage("alerts"));
document.getElementById("radio-action").addEventListener("click", () => showPage("alerts"));
document.getElementById("share-location").addEventListener("click", () => toast("Posisjon delt med familien"));
document.getElementById("locate-button").addEventListener("click", () => toast("Posisjon funnet nær Bergen"));
document.getElementById("comms-check").addEventListener("click", () => toast("Appen kan ikke teste radiosamband eller måle dekning"));

document.querySelectorAll(".segmented button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segmented button").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
  });
});
document.querySelectorAll(".contact-row").forEach(button => {
  button.addEventListener("click", () => { window.location.href = `tel:${button.dataset.call}`; });
});

async function drawNorwayMap() {
  try {
    const response = await fetch("geojson/Norge-S.geojson");
    const geo = await response.json();
    const polygons = [];
    geo.features.forEach(feature => {
      if (feature.geometry.type === "Polygon") polygons.push(feature.geometry.coordinates);
      if (feature.geometry.type === "MultiPolygon") polygons.push(...feature.geometry.coordinates);
    });
    const allPoints = [];
    polygons.forEach(polygon => {
      polygon.forEach(ring => {
        ring.forEach(point => {
          if (Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1])) {
            allPoints.push(point);
          }
        });
      });
    });
    if (!allPoints.length) throw new Error("Ingen kartkoordinater");
    const lons = allPoints.map(p => p[0]);
    const lats = allPoints.map(p => p[1]);
    const minLon = Math.min(...lons), maxLon = Math.max(...lons);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const width = 300, height = 520, pad = 12;
    const sx = (width - pad * 2) / (maxLon - minLon);
    const sy = (height - pad * 2) / (maxLat - minLat);
    const scale = Math.min(sx, sy);
    const project = point => {
      if (!Array.isArray(point) || point.length < 2) return null;
      const lon = Number(point[0]);
      const lat = Number(point[1]);
      if (!Number.isFinite(lon) || !Number.isFinite(lat)) return null;
      return [
        pad + (lon - minLon) * scale,
        height - pad - (lat - minLat) * scale
      ];
    };

    const paths = [];
    polygons.forEach(polygon => {
      polygon.forEach(ring => {
        if (ring.length < 3) return;
        const step = ring.length > 250 ? 5 : ring.length > 100 ? 2 : 1;
        let d = "";
        ring.forEach((point, i) => {
          if (i % step !== 0 && i !== ring.length - 1) return;
          const projected = project(point);
          if (!projected) return;
          const [x, y] = projected;
          d += `${d ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)} `;
        });
        d += "Z";
        paths.push(d);
      });
    });
    const land = document.getElementById("map-land");
    land.innerHTML = paths.map(d => `<path d="${d}"/>`).join("");
  } catch (error) {
    document.getElementById("map-svg").style.display = "none";
  }
}
drawNorwayMap();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
