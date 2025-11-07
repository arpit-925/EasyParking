import React from "react";

export default function ParkingCard({ p, onSelect }) {
  return (
    <div className="flex items-center justify-between p-3 border rounded-lg hover:shadow-sm transition">
      <div>
        <div className="font-semibold">{p.name}</div>
        <div className="text-sm text-gray-500">{p.features.join(" • ")} · {p.distance}</div>
        <div className="text-sm text-gray-700 mt-1">₹{p.price}/hr · ⭐ {p.rating}</div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <button onClick={onSelect} className="bg-indigo-600 text-white px-3 py-1 rounded">Book</button>
        <button className="px-3 py-1 border rounded text-sm">Details</button>
      </div>
    </div>
  );
}
