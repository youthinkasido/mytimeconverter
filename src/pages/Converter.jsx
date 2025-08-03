
import React from "react";
import CompactConverter from "../components/converter/CompactConverter";

export default function Converter() {
  return (
    <div className="w-full flex flex-col items-center pt-12 sm:pt-16 px-4 pb-12">
      {/* Header */}
      <div className="text-center space-y-1 mb-4 sm:mb-6">
        <h1 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
          World Time Converter
        </h1>
        <p className="text-sm sm:text-lg text-slate-500 max-w-2xl mx-auto">
          Instantly convert time between timezones
        </p>
      </div>

      {/* Main Converter */}
      <CompactConverter />
    </div>
  );
}
