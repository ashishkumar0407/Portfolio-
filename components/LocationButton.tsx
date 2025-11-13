
'use client';

import React from 'react';

interface LocationButtonProps {
  onClick: () => void;
  loading: boolean;
}

const LocationButton: React.FC<LocationButtonProps> = ({ onClick, loading }) => {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="relative z-10 flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 rounded-full text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
    >
      {loading ? (
        <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin" />
      ) : (
        <div className="w-5 h-5 flex items-center justify-center">
          <i className="ri-map-pin-line text-lg" />
        </div>
      )}
      <span>Use My Location</span>
    </button>
  );
};

export default LocationButton;
