import * as L from "leaflet";
const map = L.map("map").setView([50.9079, -1.4015], 14);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }
).addTo(map);

const marker = L.marker([51.505, -0.09]);
marker.addTo(map);
marker.bindPopup("Hello from TypeScript!");
marker.openPopup();


const cities = [
    { name: "This is the city ofLondon", lat: 51.5072, lng: -0.1276 },
    { name: "Paris", lat: 48.8566, lng: 2.3522 },
    { name: "Berlin", lat: 52.5200, lng: 13.4050 }
];

cities.forEach(city => {
    L.marker([city.lat, city.lng])
        .addTo(map)
        .bindPopup(city.name);
});


map.on("click", (e) => {

    L.marker(e.latlng)
        .addTo(map)
        .bindPopup(
            `${e.latlng.lat.toFixed(2)}, ${e.latlng.lng.toFixed(2)}`
        )
        .openPopup();

});

L.circle([51.505, -0.09], {
    radius: 800,
    color: "blue",
    fillColor: "#f03",
    fillOpacity: 0.4
}).addTo(map);

L.polyline([
    [51.5, -0.09],
    [51.51, -0.1],
    [51.52, -0.12],
    [52.52, -0.22]
], {
    color: "green"
}).addTo(map);


