import React, { useState} from "react";
import {Station} from "../../types";
import {METRO_LINES } from "../../constants";
import MapView from "../../components/MapView";

export default function Map(){
  const [activeTab, setActiveTab] = useState("home");
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);

  return (
    <div className="space-y-4 animate-fadeIn">
      <h2 className="text-2xl font-bold pt-4">Mapa de Rede</h2>
      <MapView
        onSelectStation={(s) => setSelectedStation(s)}
        selectedStationId={selectedStation?.id}
      />
      {selectedStation && (
        <div className="bg-white p-5 rounded-3xl shadow-lg border border-slate-100 animate-slideUp">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-800">
                {selectedStation.name}
              </h3>
              <div className="flex gap-2 mt-1">
                {selectedStation.lineIds.map((lId) => (
                  <span
                    key={lId}
                    className={`w-3 h-3 rounded-full ${METRO_LINES.find((l) => l.id === lId)?.color || "bg-slate-400"}`}
                  ></span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setSelectedStation(null)}
              className="text-slate-400 p-2"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Próximos Trens
            </p>
            {[1, 2].map((_, i) => (
              <div
                key={i}
                className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg ${METRO_LINES.find((l) => l.id === selectedStation.lineIds[0])?.color || "bg-slate-400"} flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {selectedStation.lineIds[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">Destino: Terminal Sul</p>
                  </div>
                </div>
                <p className="text-blue-600 font-bold text-sm">
                  {i * 3 + 4} min
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTab("buy")}
            className="w-full mt-6 bg-blue-600 text-white py-3 rounded-2xl font-bold shadow-lg shadow-blue-100 active:scale-95 transition-transform"
          >
            Comprar Bilhete Aqui
          </button>
        </div>
      )}
    </div>
  )};
