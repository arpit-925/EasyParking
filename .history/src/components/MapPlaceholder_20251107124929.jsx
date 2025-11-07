import React from "react";

export default function MapPlaceholder({ children }) {
  return (
    <div className="relative h-full min-h-[520px] bg-gradient-to-br from-slate-50 to-white border rounded-lg overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="#f8fafc" />
            <path d="M40 0 L0 0 0 40" fill="none" stroke="#eef2f7" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        <g>
          <circle cx="280" cy="200" r="14" fill="#2563eb" />
          <text x="306" y="204" fontFamily="sans-serif" fontSize="13" fill="#0f172a">
            Mall Parking
          </text>

          <circle cx="720" cy="320" r="14" fill="#059669" />
          <text x="746" y="324" fontFamily="sans-serif" fontSize="13" fill="#0f172a">
            Downtown Garage
          </text>

          <circle cx="420" cy="480" r="14" fill="#ef4444" />
          <text x="446" y="484" fontFamily="sans-serif" fontSize="13" fill="#0f172a">
            Street Lot
          </text>
        </g>
      </svg>

      {children}
    </div>
  );
}
