"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import { createMap } from "./leafletMap";
import type { Location } from "../data/trip";

/**
 * Build a Google Maps Directions URL with multiple waypoints.
 * Google Maps allows up to 9 waypoints (10 stops total) per directions URL.
 */
function buildRouteUrl(locations: Location[]): string {
  if (locations.length === 0) return "https://www.google.com/maps";
  if (locations.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${locations[0].lat},${locations[0].lng}`;
  }

  const origin = `${locations[0].lat},${locations[0].lng}`;
  const destination = `${locations[locations.length - 1].lat},${locations[locations.length - 1].lng}`;
  const waypoints = locations
    .slice(1, -1)
    .map((l) => `${l.lat},${l.lng}`)
    .join("|");

  const params = new URLSearchParams({
    api: "1",
    origin,
    destination,
    travelmode: "driving",
  });

  let url = `https://www.google.com/maps/dir/?${params.toString()}`;
  if (waypoints) {
    url += `&waypoints=${encodeURIComponent(waypoints)}`;
  }
  return url;
}

export default function DayMap({ locations }: { locations: Location[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || locations.length === 0) return;

    const map = createMap(containerRef.current, locations, 50);

    L.polyline(
      locations.map((l) => [l.lat, l.lng]),
      { className: "map-route", interactive: false }
    ).addTo(map);

    locations.forEach((loc, idx) => {
      const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${loc.lat},${loc.lng}`;
      L.marker([loc.lat, loc.lng], {
        icon: L.divIcon({ className: "map-marker", html: String(idx + 1), iconSize: [30, 30] }),
        title: loc.name,
        riseOnHover: true,
      })
        .bindPopup(
          `
              <div class="popup-content">
                <div class="popup-title">${escapeHtml(loc.name)}</div>
                ${loc.time ? `<div class="popup-time">${escapeHtml(loc.time)}${loc.duration ? ` · ${escapeHtml(loc.duration)}` : ""}</div>` : ""}
                ${loc.notes ? `<div class="popup-notes">${escapeHtml(loc.notes)}</div>` : ""}
                <a class="popup-link" href="${googleMapsUrl}" target="_blank" rel="noopener noreferrer">Ver ubicación en Google Maps →</a>
              </div>
            `,
          { maxWidth: 240, maxHeight: 260 }
        )
        .addTo(map);
    });

    return () => {
      map.remove();
    };
  }, [locations]);

  if (locations.length === 0) return null;

  const routeUrl = buildRouteUrl(locations);
  const isRoute = locations.length >= 2;

  return (
    <div>
      <a
        className="route-button"
        href={routeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 11 22 2 13 21 11 13 3 11" />
        </svg>
        <span>
          {isRoute ? "Abrir ruta completa del día en Google Maps" : "Abrir ubicación en Google Maps"}
        </span>
      </a>
      <div className="map-wrapper">
        <div ref={containerRef} className="map-container" />
      </div>
    </div>
  );
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
