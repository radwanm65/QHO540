import L from "leaflet";

import type { HealthResource } from "./types";

export function createMap(resources: HealthResource[]) {
  const map = L.map("map").setView([52.92, -1.47], 7);

  L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",

    {
      attribution: "© OpenStreetMap",
    },
  ).addTo(map);

  resources.forEach((resource) => {
    const marker = L.marker([resource.lat, resource.lon]).addTo(map);

    marker.bindPopup(
      `
<h3>
${resource.name}
</h3>

<p>
<b>Category:</b>
${resource.category}
</p>

<p>
${resource.description}
</p>
<button class="btn"onclick="window.open('https://www.google.com/maps/search/?api=1&query=${resource.lat},${resource.lon}', '_blank')">Open in Google Maps</button>
`,
    );
  });
}
