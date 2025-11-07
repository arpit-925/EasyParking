import React, { useState } from "react";
import Header from "../components/Header";
import MapPlaceholder from "../components/MapPlaceholder";
import ParkingCard from "../components/ParkingCard";

const SAMPLE_PARKINGS = [
  {
    id: 1,
    name: "Mall Parking - Level 2",
    pricePerHour: 20,
    distance: "200 m",
    spotsAvailable: 6,
    rating: 4.3,
    features: ["EV Charging", "Covered", "CCTV"],
  },
  {
    id: 2,
    name: "Downtown Plaza Garage",
    pricePerHour: 35,
    distance: "650 m",
    spotsAvailable: 2,
    rating: 4.7,
    features: ["Valet", "Covered"],
  },
  {
    id: 3,
    name: "Street Lot - 1",
    pricePerHour: 10,
    distance: "120 m",
    spotsAvailable: 12,
    rating: 3.9,
    features: ["Open", "CCTV"],
  },
];

export default function EasyParkingUI() {
  const [parkings] = useState(SAMPLE_PARKINGS);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");

  const filtered = parkings.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.features.join(" ").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-8">
            <MapPlaceholder>
              {selected && (
                <div className="absolute top-6 right-6 w-72 bg-white rounded-lg p-3 shadow">
                  <div className="font-semibold">{selected.name}</div>
                  <div className="text-sm text-gray-600">
                    {selected.features.join(" • ")} · {selected.distance}
                  </div>
                  <div className="mt-2 flex justify-between items-center">
                    <div className="text-sm font-medium">
                      ₹{selected.pricePerHour}/hr
                    </div>
                    <button
                      className="px-3 py-1 bg-indigo-600 text-white rounded"
                      onClick={() => alert(`Booked ${selected.name}`)}
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              )}
            </MapPlaceholder>
          </div>

          <aside className="col-span-4">
            <div className="sticky top-6 space-y-4">
              <div className="bg-white p-4 rounded-lg border">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by name, feature..."
                  className="w-full border rounded-md px-3 py-2 focus:outline-none"
                />

                <div className="mt-3 grid gap-3">
                  {filtered.map((p) => (
                    <ParkingCard key={p.id} p={p} onSelect={setSelected} />
                  ))}
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-semibold">Quick Filters</h4>
                <div className="mt-2 flex gap-2 flex-wrap">
                  <button className="px-3 py-1 border rounded">EV Charging</button>
                  <button className="px-3 py-1 border rounded">Covered</button>
                  <button className="px-3 py-1 border rounded">Under ₹30/hr</button>
                  <button className="px-3 py-1 border rounded">Valet</button>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-semibold">Map Legend</h4>
                <ul className="mt-2 text-sm text-gray-600 space-y-1">
                  <li>Blue — Standard parking</li>
                  <li>Green — Premium / EV</li>
                  <li>Red — Low availability</li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
