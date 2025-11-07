import React, { useState, useMemo } from "react";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";
import MapView from "../components/MapView";
import ParkingCard from "../components/ParkingCard";
import ParkingModal from "../components/ParkingModal";

/* Sample data */
const SAMPLE_PARKINGS = [
  { id: 1, name: "Mall Parking - Level 2", lat: 28.627, lng: 77.218, price: 20, distance: "200 m", spots: 6, rating: 4.3, features: ["EV Charging", "Covered", "CCTV"] },
  { id: 2, name: "Downtown Plaza Garage", lat: 28.629, lng: 77.225, price: 35, distance: "650 m", spots: 2, rating: 4.7, features: ["Valet", "Covered"] },
  { id: 3, name: "Street Lot - 1", lat: 28.624, lng: 77.215, price: 10, distance: "120 m", spots: 12, rating: 3.9, features: ["Open", "CCTV"] },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState({ minRating: 0, maxPrice: 9999, hasEV: false });
  const [selected, setSelected] = useState(null);
  const [mapCenter, setMapCenter] = useState({ lat: 28.627, lng: 77.218, zoom: 15 });

  const filtered = useMemo(() => {
    return SAMPLE_PARKINGS.filter(p => {
      if (filter.hasEV && !p.features.join(" ").toLowerCase().includes("ev")) return false;
      if (p.rating < filter.minRating) return false;
      if (p.price > filter.maxPrice) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.features.join(" ").toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [query, filter]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <FilterBar
          query={query}
          setQuery={setQuery}
          filter={filter}
          setFilter={setFilter}
        />

        <div className="mt-4 grid grid-cols-12 gap-6">
          <div className="col-span-8">
            <div className="h-[640px] rounded-lg overflow-hidden border bg-white">
              <MapView
                center={[mapCenter.lat, mapCenter.lng]}
                zoom={mapCenter.zoom}
                markers={filtered}
                onMarkerClick={(p) => { setSelected(p); setMapCenter({ lat: p.lat, lng: p.lng, zoom: 16 }); }}
              />
            </div>
          </div>

          <aside className="col-span-4">
            <div className="space-y-4 sticky top-6">
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="text-lg font-semibold">Available parking</h3>
                <p className="text-sm text-gray-500 mt-1">{filtered.length} results</p>
                <div className="mt-4 space-y-3 max-h-[520px] overflow-auto pr-2">
                  {filtered.map(p => (
                    <ParkingCard key={p.id} p={p} onSelect={() => setSelected(p)} />
                  ))}
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-semibold">Quick Filters</h4>
                <div className="mt-3 flex gap-2 flex-wrap">
                  <button onClick={() => setFilter({ ...filter, hasEV: !filter.hasEV })} className={`px-3 py-1 rounded border ${filter.hasEV ? "bg-indigo-50 border-indigo-200" : ""}`}>
                    EV Charging
                  </button>
                  <button onClick={() => setFilter({ ...filter, maxPrice: 30 })} className="px-3 py-1 rounded border">Under ₹30/hr</button>
                  <button onClick={() => setFilter({ ...filter, minRating: 4 })} className="px-3 py-1 rounded border">4+ Rating</button>
                </div>
              </div>

              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-semibold">Map Legend</h4>
                <div className="text-sm text-gray-600 mt-2">
                  <div><span className="inline-block w-3 h-3 bg-blue-600 mr-2 rounded-full align-middle"></span> Standard</div>
                  <div className="mt-1"><span className="inline-block w-3 h-3 bg-green-600 mr-2 rounded-full align-middle"></span> EV / Premium</div>
                  <div className="mt-1"><span className="inline-block w-3 h-3 bg-red-600 mr-2 rounded-full align-middle"></span> Low availability</div>
                </div>
              </div>

            </div>
          </aside>
        </div>
      </div>

      <ParkingModal parking={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
