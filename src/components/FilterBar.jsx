import React from "react";

export default function FilterBar({ query, setQuery, filter, setFilter }) {
  return (
    <div className="bg-white p-4 rounded-lg border flex items-center gap-4">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 border rounded px-3 py-2 focus:outline-none"
        placeholder="Search name or features (eg. EV, valet)"
      />

      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600">Min rating</label>
        <select value={filter.minRating} onChange={(e) => setFilter({...filter, minRating: Number(e.target.value)})} className="border rounded px-2 py-1">
          <option value={0}>Any</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600">Max price</label>
        <input type="number" value={filter.maxPrice} onChange={(e) => setFilter({...filter, maxPrice: Number(e.target.value || 9999)})} className="w-20 border rounded px-2 py-1" />
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input type="checkbox" checked={filter.hasEV} onChange={(e) => setFilter({...filter, hasEV: e.target.checked})} />
        EV
      </label>
    </div>
  );
}
