// Kaart initialiseren
const map = L.map("map").setView([52.3, 6.5], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

// Laag voor routes
const routesLayer = new L.FeatureGroup();
map.addLayer(routesLayer);

// Routes laden uit routes.json (GEEN server meer!)
fetch("routes.json")
  .then(res => res.json())
  .then(routes => {

    routes.forEach(route => {

      const lijn = L.polyline(route.punten, {
        color: route.kleur || "#0066ff",
        weight: 5
      }).addTo(routesLayer);

      if (route.opmerking && route.opmerking !== "") {
        lijn.bindPopup(route.opmerking);
      }

    });

  })
  .catch(err => console.error("Fout bij laden routes:", err));