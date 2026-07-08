import * as L from "leaflet";
const map = L.map("map").setView([50.90824, -1.40059], 16);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }
).addTo(map);

const marker = L.marker([50.90824, -1.40059]);
marker.addTo(map);
marker.bindPopup("Hello from Solent University!");
marker.openPopup();





map.on("click", (e:any) => {

    L.marker(e.latlng)
        .addTo(map)
        .bindPopup(
            `${e.latlng.lat.toFixed(5)}, ${e.latlng.lng.toFixed(5)}`
        )
        .openPopup();

});
