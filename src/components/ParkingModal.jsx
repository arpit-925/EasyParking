import React, { useState } from "react";

export default function ParkingModal({ parking, onClose }) {
  const [hours, setHours] = useState(1);
  if (!parking) return null;

  const total = parking.price * hours;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="bg-white rounded-lg shadow-lg z-10 w-full max-w-md p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-semibold">{parking.name}</h3>
            <p className="text-sm text-gray-500">{parking.features.join(" • ")} · {parking.distance}</p>
          </div>
          <button onClick={onClose} className="text-gray-500">✕</button>
        </div>

        <div className="mt-4">
          <label className="text-sm text-gray-600">Hours</label>
          <input type="number" min="1" value={hours} onChange={(e) => setHours(Math.max(1, Number(e.target.value || 1)))} className="w-24 ml-3 border rounded px-2 py-1" />
        </div>

        <div className="mt-4 flex justify-between items-center">
          <div>
            <div className="text-sm text-gray-500">Price</div>
            <div className="font-medium">₹{parking.price}/hr</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Total</div>
            <div className="text-lg font-semibold">₹{total}</div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={() => { alert(`Booked ${parking.name} for ${hours} hours. Total ₹${total}`); onClose(); }} className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded">Confirm & Pay</button>
          <button onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
        </div>
      </div>
    </div>
  );
}
