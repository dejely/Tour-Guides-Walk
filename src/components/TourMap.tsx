import { useEffect, useRef } from "react";
import L from "leaflet";
import type { TourStop } from "../data/tourStops";

type TourMapProps = {
  stops: TourStop[];
  activeStop: TourStop;
  onSelectStop: (stopId: string) => void;
};

export function TourMap({ stops, activeStop, onSelectStop }: TourMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const routeLayerRef = useRef<L.LayerGroup | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const initialCoordinatesRef = useRef(activeStop.coordinates);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return;
    }

    const map = L.map(containerRef.current, {
      zoomControl: false,
      scrollWheelZoom: true,
    }).setView(initialCoordinatesRef.current, 16);

    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    routeLayerRef.current = L.layerGroup().addTo(map);
    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      routeLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const routeLayer = routeLayerRef.current;

    if (!map || !routeLayer) {
      return;
    }

    routeLayer.clearLayers();
    const routeCoordinates = stops.map((stop) => stop.coordinates);
    L.polyline(routeCoordinates, {
      color: "#1c7c70",
      weight: 5,
      opacity: 0.9,
      lineCap: "round",
      lineJoin: "round",
    }).addTo(routeLayer);

    const bounds = L.latLngBounds(routeCoordinates);
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 17 });
  }, [stops]);

  useEffect(() => {
    const map = mapRef.current;
    const markersLayer = markersLayerRef.current;

    if (!map || !markersLayer) {
      return;
    }

    markersLayer.clearLayers();
    stops.forEach((stop) => {
      const isActive = stop.id === activeStop.id;
      const marker = L.marker(stop.coordinates, {
        icon: L.divIcon({
          className: "",
          html: `<span class="map-pin ${isActive ? "is-active" : ""}" aria-hidden="true"><span>${stop.routeOrder}</span></span>`,
          iconSize: [44, 44],
          iconAnchor: [22, 42],
        }),
        title: stop.title,
        keyboard: true,
      });

      marker.on("click", () => onSelectStop(stop.id));
      marker.addTo(markersLayer);
    });

    L.marker(activeStop.coordinates, {
      icon: L.divIcon({
        className: "",
        html: '<span class="guide-marker" aria-hidden="true"><span class="guide-head"></span><span class="guide-body"></span></span>',
        iconSize: [36, 48],
        iconAnchor: [18, 42],
      }),
      interactive: false,
      keyboard: false,
    }).addTo(markersLayer);

    map.panTo(activeStop.coordinates, { animate: true, duration: 0.8 });
  }, [activeStop, onSelectStop, stops]);

  return (
    <section className="map-panel" aria-label="Silay walking map">
      <div ref={containerRef} className="tour-map" />
      <div className="map-badge">
        <span>{activeStop.routeOrder}</span>
        <strong>{activeStop.title}</strong>
      </div>
    </section>
  );
}
