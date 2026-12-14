"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import { createMap } from "./leafletMap";
import { trip } from "../data/trip";

export default function OverviewMap() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const map = createMap(
      containerRef.current,
      // CDMX (llegada final) queda fuera del encuadre inicial para que se distingan las paradas
      trip.flatMap((c) => c.days.flatMap((d) => d.locations)).filter((l) => l.lng > -30),
      40
    );

    trip.forEach((country) => {
      const stops = country.days.flatMap((day) => day.locations.map((loc) => ({ day, loc })));

      L.polyline(
        stops.map(({ loc }) => [loc.lat, loc.lng]),
        { className: `map-route map-${country.id}`, interactive: false }
      ).addTo(map);

      stops.forEach(({ day, loc }) => {
        L.circleMarker([loc.lat, loc.lng], { radius: 7, className: `map-dot map-${country.id}` })
          .bindTooltip(`${country.name} · Día ${day.number} · ${loc.name}`)
          .addTo(map);
      });
    });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <section className="overview-map-section">
      <div className="overview-map-header">
        <div className="hero-eyebrow">Ruta completa</div>
        <h2 className="overview-map-title">Vista general del viaje</h2>
        <div className="overview-map-legend">
          {trip.map((c) => (
            <span key={c.id} className="legend-item">
              <span className="legend-dot" style={{ background: `var(--legend-${c.id})` }} />
              {c.name}
            </span>
          ))}
        </div>
      </div>
      <div className="overview-map-wrapper">
        <div ref={containerRef} className="overview-map-container" />
      </div>
    </section>
  );
}
