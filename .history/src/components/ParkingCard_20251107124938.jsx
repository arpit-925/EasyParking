import React from "react";

export default function ParkingCard({ p, onSelect }) {
  return (
    <div className="border rounded-lg p-3 bg-white shadow-sm flex items-center justify-between">
      <div>
        <h3 className="font-semibold">{p.name}</h3>
        <p className="text-sm text-gray-500">
          {p.features.join(" • ")} · {p.distance}
        </p>
        <div className="mt-2 text-sm text-gray-700">
          {p.spotsAvailable} spots · ₹{p.pricePerHour}/hr · ⭐ {p.rating}
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <button
          onClick={() => onSelect(p)}
          className="px-3 py-1 bg-indigo-600 text-white rounded"
        >
          Book
        </button>
        <button className="px-3 py-1 border rounded text-sm">Details</button>
      </div>
    </div>
  );
}
