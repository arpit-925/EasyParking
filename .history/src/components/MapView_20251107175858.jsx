import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

/* DivIcon for colored circular markers */
function makeIcon(color = "#2563eb") {
  return L.divIcon({
    className: "custom-pin",
    html: `<div style="
      width:18px;height:18px;border-radius:50%;background:${color};box-shadow:0 0 0 6px rgba(0,0,0,0.04);
    "></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

export default function MapView({ center = [28.627, 77.218], zoom = 15, markers = [], onMarkerClick = () => {} }) {
  return (
    <MapContainer center={center} zoom={zoom} className="w-full h-full">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />

      {markers.map((m) => {
        const color = (m.features && m.features.join(" ").toLowerCase().includes("ev")) ? "#059669" : "#2563eb";
        return (
          <Marker key={m.id} position={[m.lat, m.lng]} icon={makeIcon(color)} eventHandlers={{ click: () => onMarkerClick(m) }}>
            <Popup>
              <div className="text-sm">
                <div className="font-semibold">{m.name}</div>
                <div className="text-gray-600">₹{m.price}/hr • {m.spots} spots</div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
