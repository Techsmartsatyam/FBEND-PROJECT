

// Delhi Coordinates
const latitude = 28.6139;
const longitude = 77.2090;

// Create Map
const map = L.map("map").setView([latitude, longitude], 13);

// OpenStreetMap Tile
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// Marker
L.marker([latitude, longitude])
    .addTo(map)
    .bindPopup("<b>track here</b>")
    .openPopup();