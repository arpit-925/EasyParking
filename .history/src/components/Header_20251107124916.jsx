import React from "react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold">
            EP
          </div>
          <div>
            <h1 className="text-lg font-semibold">EasyParking</h1>
            <p className="text-sm text-gray-500">Find & book parking near you</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            className="border rounded-md px-3 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            placeholder="Search location or landmark"
          />
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-md">
            Login
          </button>
        </div>
      </div>
    </header>
  );
}
