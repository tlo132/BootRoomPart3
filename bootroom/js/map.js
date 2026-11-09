/* map.js - contact page only.
   Shows the shop on an interactive Leaflet map with OpenStreetMap tiles.
   The setup follows the Leaflet quick start guide (Leaflet n.d.) and the tile
   attribution follows OpenStreetMap's copyright page (OpenStreetMap n.d.). */

const mapBox = document.getElementById("map");

if (mapBox) {
  if (typeof L === "undefined") {
    // Leaflet did not load (offline, or the CDN is blocked), so say so instead of leaving a grey box
    mapBox.textContent = "The map could not be loaded. Our address is 12 Pitch Road, Pretoria, Gauteng.";
  } else {
    // The address is made up for this project, so these coordinates are just central Pretoria
    const shop = [-25.7461, 28.1881];

    const map = L.map("map").setView(shop, 15);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    L.marker(shop)
      .addTo(map)
      .bindPopup("<strong>Boot Room</strong><br>12 Pitch Road, Pretoria")
      .openPopup();
  }
}
