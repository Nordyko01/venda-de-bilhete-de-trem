"use client";
import React, { useState, useEffect } from "react";
import { Ticket} from "../../types";

interface ProfileProps {
}
export default function Profile() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  // Mock initial tickets
  useEffect(() => {
    const saved = localStorage.getItem("tickets");
    if (saved) setTickets(JSON.parse(saved));
  }, []);

  return (
    <div>
      <div className="space-y-6 animate-fadeIn">
        <div className="flex flex-col items-center pt-8">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden relative">
            <img
              src="https://picsum.photos/200"
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-xl font-bold mt-4">Carlos Silva</h2>
          <p className="text-slate-500 text-sm">carlos.silva@exemplo.com</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 space-y-4">
          <h3 className="font-bold text-slate-800 flex items-center gap-2">
            <i className="fa-solid fa-receipt text-blue-600"></i> Meus Bilhetes
            Ativos
          </h3>

          {tickets.length === 0 ? (
            <div className="text-center py-10 text-slate-400">
              <i className="fa-solid fa-ticket text-4xl mb-2 opacity-20"></i>
              <p className="text-sm">Nenhum bilhete ativo.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="bg-slate-50 p-4 rounded-2xl border-l-4 border-blue-600 flex justify-between items-center"
                >
                  <div>
                    <p className="font-bold text-slate-800">
                      {t.type === "Single"
                        ? "Único"
                        : t.type === "RoundTrip"
                          ? "Ida/Volta"
                          : "Mensal"}
                    </p>
                    <p className="text-[10px] text-slate-400 uppercase font-black">
                      {t.qrCode}
                    </p>
                    <p className="text-xs text-slate-400">{t.purchaseDate}</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <i className="fa-solid fa-qrcode text-3xl"></i>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 divide-y divide-slate-50 overflow-hidden">
          <button className="w-full p-4 flex justify-between items-center hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-clock-rotate-left text-slate-400"></i>
              <span className="text-sm font-medium">Histórico de Viagens</span>
            </div>
            <i className="fa-solid fa-chevron-right text-slate-300 text-xs"></i>
          </button>
          <button className="w-full p-4 flex justify-between items-center hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-gear text-slate-400"></i>
              <span className="text-sm font-medium">Configurações</span>
            </div>
            <i className="fa-solid fa-chevron-right text-slate-300 text-xs"></i>
          </button>
          <button className="w-full p-4 flex justify-between items-center hover:bg-slate-50 text-red-500">
            <div className="flex items-center gap-3">
              <i className="fa-solid fa-right-from-bracket"></i>
              <span className="text-sm font-medium">Sair da Conta</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
