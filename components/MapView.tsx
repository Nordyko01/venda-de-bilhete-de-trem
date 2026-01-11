
import React, { useState } from 'react';
import { METRO_STATIONS, METRO_LINES } from '../constants';
import { Station } from '../types';

interface MapViewProps {
  onSelectStation: (station: Station) => void;
  selectedStationId?: string;
}

const MapView: React.FC<MapViewProps> = ({ onSelectStation, selectedStationId }) => {
  const [zoom, setZoom] = useState(1);

  return (
    <div className="relative w-full h-[60vh] bg-slate-100 rounded-3xl overflow-hidden shadow-inner border border-slate-200">
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button onClick={() => setZoom(prev => Math.min(prev + 0.2, 2))} className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-slate-600">
          <i className="fa-solid fa-plus"></i>
        </button>
        <button onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.5))} className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-slate-600">
          <i className="fa-solid fa-minus"></i>
        </button>
      </div>

      <div 
        className="w-full h-full p-8 transition-transform duration-300 origin-center"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {/* Lines */}
          {METRO_LINES.map(line => {
            const points = line.stations
              .map(sId => METRO_STATIONS.find(s => s.id === sId))
              .filter(Boolean) as Station[];
            
            const pathData = points.reduce((acc, point, i) => {
              return acc + (i === 0 ? `M ${point.x} ${point.y}` : ` L ${point.x} ${point.y}`);
            }, '');

            return (
              <path
                key={line.id}
                d={pathData}
                stroke={line.hex}
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            );
          })}

          {/* Stations */}
          {METRO_STATIONS.map(station => (
            <g 
              key={station.id} 
              className="cursor-pointer group"
              onClick={() => onSelectStation(station)}
            >
              <circle
                cx={station.x}
                cy={station.y}
                r={selectedStationId === station.id ? 2 : 1.2}
                fill={station.isTransfer ? "white" : "#cbd5e1"}
                stroke={selectedStationId === station.id ? "#2563eb" : "#475569"}
                strokeWidth="0.5"
                className="transition-all duration-200 group-hover:r-2"
              />
              <text
                x={station.x + 2}
                y={station.y + 1}
                fontSize="2.5"
                className={`font-semibold fill-slate-700 pointer-events-none ${selectedStationId === station.id ? 'fill-blue-600' : ''}`}
              >
                {station.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

export default MapView;
