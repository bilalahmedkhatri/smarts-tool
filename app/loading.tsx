"use client";

import React from 'react';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm transition-all duration-300">
      <div className="relative">
        {/* Outer Ring */}
        <div className="w-16 h-16 rounded-full border-4 border-slate-100 animate-[spin_3s_linear_infinite]" />
        
        {/* Gradient Spinner */}
        <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-transparent border-t-blue-600 border-r-indigo-600 animate-spin" />
        
        {/* Logo Icon in Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
        </div>
      </div>
      
      {/* Loading Text */}
      <div className="absolute mt-24 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 animate-pulse" role="status" aria-label="Loading SmartTools">
        Loading SmartTools...
      </div>
    </div>
  );
}
