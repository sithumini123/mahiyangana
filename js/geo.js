// ============================================================
// MAHIYANGANA GEO-PORTAL
// Leaflet map with toggleable category layers, search, feature
// inspection and a GeoJSON download.
// ============================================================

// Embedded copy of data/mahiyangana.geojson so the map still works
// when the site is opened directly from a folder (file://) rather
// than through a web server, where fetch() of local files is
// blocked by the browser. The same data also lives in
// data/mahiyangana.geojson for the "Download GeoJSON" button and
// for use outside this page.
const MAHIYANGANA_GEOJSON = {
  "type": "FeatureCollection",
  "name": "mahiyangana_points_of_interest",
  "features": [
    { "type": "Feature", "properties": { "name": "Mahiyangana Raja Maha Vihara", "category": "heritage", "note": "Sacred stupa marking the Buddha's first visit to Sri Lanka." }, "geometry": { "type": "Point", "coordinates": [80.9975, 7.3305] } },
    { "type": "Feature", "properties": { "name": "Mahiyangana Central Market", "category": "civic", "note": "Main produce and goods market serving the town and surrounding villages." }, "geometry": { "type": "Point", "coordinates": [81.0128, 7.3336] } },
    { "type": "Feature", "properties": { "name": "Mahiyangana Base Hospital", "category": "health", "note": "Primary public healthcare facility for the divisional secretariat area." }, "geometry": { "type": "Point", "coordinates": [81.0163, 7.3298] } },
    { "type": "Feature", "properties": { "name": "Mahiyangana National College", "category": "education", "note": "Major secondary school serving students from the town and outlying areas." }, "geometry": { "type": "Point", "coordinates": [81.0186, 7.3352] } },
    { "type": "Feature", "properties": { "name": "Mahaweli Riverbank Reserve", "category": "nature", "note": "Riparian corridor along the Mahaweli Ganga, important for irrigation and ecology." }, "geometry": { "type": "Point", "coordinates": [81.0245, 7.3365] } },
    { "type": "Feature", "properties": { "name": "Dambana Adiwasi Village", "category": "civic", "note": "Route connecting the town to the Vedda indigenous community of Dambana." }, "geometry": { "type": "Point", "coordinates": [81.0402, 7.3210] } },
    
    { "type": "Feature", "properties": { "name": "Mahiyangana Divisional Secretariat", "category": "civic", "note": "Administrative office for the Mahiyangana Divisional Secretariat Division." }, "geometry": { "type": "Point", "coordinates": [81.0142, 7.3288] } },
    { "type": "Feature", "properties": { "name": "Sorabora Wewa", "category": "nature", "note": "Ancient irrigation reservoir linked in folklore to the region's early history." }, "geometry": { "type": "Point", "coordinates": [81.0510, 7.3050] } },
  ]
};

const CATEGORY_META = {
  heritage:  { label: "Heritage & religious",   color: "#c9973e" },
  civic:     { label: "Civic & infrastructure",  color: "#9c4a2b" },
  health:    { label: "Health",                  color: "#3e6e64" },
  education: { label: "Education",               color: "#1f3b2c" },
  nature:    { label: "Nature & water",          color: "#5c8a4a" }
};

document.addEventListener("DOMContentLoaded", () => {
  const mapEl = document.getElementById("map");
  if (!mapEl) return;

  const map = L.map("map", { scrollWheelZoom: false }).setView([7.333, 81.010], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const layerGroups = {};
  const markerByFeature = [];
  const featureInfo = document.getElementById("feature-info");

  function showFeatureInfo(props) {
    if (!featureInfo) return;
    const meta = CATEGORY_META[props.category] || { label: props.category };
    featureInfo.innerHTML = `
      <dt>Name</dt><dd>${props.name}</dd>
      <dt>Category</dt><dd>${meta.label}</dd>
      <dt>Note</dt><dd>${props.note || "—"}</dd>
    `;
  }

  Object.keys(CATEGORY_META).forEach((cat) => (layerGroups[cat] = L.layerGroup()));

  MAHIYANGANA_GEOJSON.features.forEach((f) => {
    const [lng, lat] = f.geometry.coordinates;
    const meta = CATEGORY_META[f.properties.category] || { color: "#333" };
    const marker = L.circleMarker([lat, lng], {
      radius: 8,
      color: "#f1ead8",
      weight: 1.5,
      fillColor: meta.color,
      fillOpacity: 0.9
    });
    marker.bindPopup(
      `<h4>${f.properties.name}</h4><p>${f.properties.note || ""}</p>`
    );
    marker.on("click", () => showFeatureInfo(f.properties));
    marker.feature = f;
    layerGroups[f.properties.category].addLayer(marker);
    markerByFeature.push({ feature: f, marker });
  });

  Object.values(layerGroups).forEach((g) => g.addTo(map));

  // ---- layer toggle checkboxes ----
  document.querySelectorAll(".layer-row input[type='checkbox']").forEach((box) => {
    box.addEventListener("change", () => {
      const cat = box.dataset.category;
      if (!layerGroups[cat]) return;
      if (box.checked) {
        layerGroups[cat].addTo(map);
      } else {
        map.removeLayer(layerGroups[cat]);
      }
    });
  });

  // ---- search by name ----
  const searchInput = document.getElementById("geo-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) return;
      const hit = markerByFeature.find(({ feature }) =>
        feature.properties.name.toLowerCase().includes(q)
      );
      if (hit) {
        const [lng, lat] = hit.feature.geometry.coordinates;
        map.setView([lat, lng], 15, { animate: true });
        hit.marker.openPopup();
        showFeatureInfo(hit.feature.properties);
      }
    });
  }

  // ---- reset view ----
  const resetBtn = document.getElementById("reset-view");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => map.setView([7.333, 81.010], 13));
  }

  // ---- download GeoJSON ----
  const downloadBtn = document.getElementById("download-geojson");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(MAHIYANGANA_GEOJSON, null, 2)], {
        type: "application/geo+json"
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "mahiyangana-points-of-interest.geojson";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  map.on("focus", () => map.scrollWheelZoom.enable());
  map.on("blur", () => map.scrollWheelZoom.disable());
});
