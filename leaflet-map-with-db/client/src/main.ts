import "./style.css";

import "leaflet/dist/leaflet.css";

import { createMap } from "./map";

import type { HealthResource } from "./types";

async function loadResources() {
  const response = await fetch("http://localhost:3000/api/resources");

  const resources: HealthResource[] = await response.json();
  createMap(resources);
}

loadResources();
