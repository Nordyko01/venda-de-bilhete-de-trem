import React, { useState, useEffect, Profiler } from "react";
import { Ticket, Station, ArrivalInfo, User } from "../../types";
import { METRO_STATIONS, METRO_LINES, TICKET_PRICES } from "../../constants";
import { getTripAdvice } from "../../services/geminiService";

export default function Buy(){
  const [activeTab, setActiveTab] = useState("home");
  //const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  /*const [cart, setCart] = useState<{
    origin: string;
    dest: string;
    type: string;
  } | null>(null);*/
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [advice, setAdvice] = useState<string>("");
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  // Mock initial tickets
  useEffect(() => {
    const saved = localStorage.getItem("tickets");
    if (saved) setTickets(JSON.parse(saved));
  }, []);

  const handleBuy = (type: "Single" | "RoundTrip" | "Monthly") => {
    const newTicket: Ticket = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      price: TICKET_PRICES[type],
      purchaseDate: new Date().toLocaleDateString(),
      used: false,
      qrCode: `METRO-${Math.random().toString(36).toUpperCase().substr(0, 10)}`,
    };
    const updated = [newTicket, ...tickets];
    setTickets(updated);
    localStorage.setItem("tickets", JSON.stringify(updated));
    alert(`Sucesso! Bilhete ${type} adquirido.`);
    setActiveTab("profile");
  };

  const fetchAdvice = async (origin: string, dest: string) => {
    setLoadingAdvice(true);
    const res = await getTripAdvice(origin, dest);
    setAdvice(res || "");
    setLoadingAdvice(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <h2 className="text-2xl font-bold pt-4">Comprar Bilhete</h2>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase">
              Origem
            </label>
            <select className="w-full bg-slate-50 border-0 rounded-xl p-3 focus:ring-2 focus:ring-blue-500">
              {METRO_STATIONS.map((s) => (
                <option key={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase">
              Destino
            </label>
            <select
              className="w-full bg-slate-50 border-0 rounded-xl p-3 focus:ring-2 focus:ring-blue-500"
              onChange={(e) => fetchAdvice("Sua Estação", e.target.value)}
            >
              <option>Selecione o Destino</option>
              {METRO_STATIONS.map((s) => (
                <option key={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        {advice && (
          <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex gap-3">
            <div className="text-amber-600">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
            </div>
            <p className="text-sm text-amber-900 font-medium italic">
              "{advice}"
            </p>
          </div>
        )}
        {loadingAdvice && (
          <div className="p-4 text-center text-slate-400 animate-pulse text-sm">
            Consultando IA para melhor rota...
          </div>
        )}

        <h3 className="text-lg font-bold text-slate-800 pt-4">
          Tipo de Bilhete
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {(["Single", "RoundTrip", "Monthly"] as const).map((type) => (
            <button
              key={type}
              onClick={() => handleBuy(type)}
              className="bg-white p-5 rounded-2xl border-2 border-slate-100 hover:border-blue-500 text-left transition-all flex justify-between items-center group"
            >
              <div>
                <p className="font-bold text-slate-800">
                  {type === "Single"
                    ? "Bilhete Único"
                    : type === "RoundTrip"
                      ? "Ida e Volta"
                      : "Passe Mensal"}
                </p>
                <p className="text-xs text-slate-500">
                  {type === "Single"
                    ? "Válido por 3 horas"
                    : type === "RoundTrip"
                      ? "Economize no retorno"
                      : "Viagens ilimitadas por 30 dias"}
                </p>
              </div>
              <div className="text-right">
                <p className="font-black text-blue-600">
                  R$ {TICKET_PRICES[type].toFixed(2)}
                </p>
                <i className="fa-solid fa-arrow-right text-slate-200 group-hover:text-blue-500 transition-colors"></i>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )};