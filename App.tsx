import React, { useState, useEffect } from "react";
import { Ticket} from "./types";
import BottomNav from "./components/BottomNav";
import Profile from "./pages/profile/page";
import Buy from "./pages/buy/page";
import Map from "./pages/map/page";

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [tickets, setTickets] = useState<Ticket[]>([]);
  // Mock initial tickets
  useEffect(() => {
    const saved = localStorage.getItem("tickets");
    if (saved) setTickets(JSON.parse(saved));
  }, []);

  const renderHome = () => (
    <div className="space-y-6 animate-fadeIn">
      <header className="flex justify-between items-center pt-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Olá, Viajante! 👋
          </h1>
          <p className="text-slate-500 text-sm">Onde vamos hoje?</p>
        </div>
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 border border-blue-200">
          <i className="fa-solid fa-bell text-xl"></i>
        </div>
      </header>

      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-blue-100 text-sm opacity-80 mb-1">
            Saldo da Carteira
          </p>
          <h2 className="text-3xl font-bold mb-4">R$ 45,50</h2>
          <button
            onClick={() => setActiveTab("buy")}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium transition-all"
          >
            Recarregar Saldo
          </button>
        </div>
        <i className="fa-solid fa-credit-card absolute -bottom-4 -right-4 text-white/10 text-8xl rotate-12"></i>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800">Rotas Frequentes</h3>
        <div className="grid grid-cols-1 gap-3">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                <i className="fa-solid fa-briefcase"></i>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Trabalho</p>
                <p className="text-xs text-slate-400">Santana → Luz</p>
              </div>
            </div>
            <i className="fa-solid fa-chevron-right text-slate-300"></i>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center text-yellow-600">
                <i className="fa-solid fa-graduation-cap"></i>
              </div>
              <div>
                <p className="font-semibold text-slate-800">Universidade</p>
                <p className="text-xs text-slate-400">Tucuruvi → Butantã</p>
              </div>
            </div>
            <i className="fa-solid fa-chevron-right text-slate-300"></i>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-4 items-start">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <i className="fa-solid fa-circle-info"></i>
        </div>
        <div>
          <p className="text-sm font-semibold text-blue-800">Status da Rede</p>
          <p className="text-xs text-blue-600">
            Todas as linhas operando normalmente no momento.
          </p>
        </div>
      </div>
    </div>
  );
  return (
    <div className="max-w-md mx-auto min-h-screen pb-32 px-5">
      {activeTab === "home" && renderHome()}
      {activeTab === "map" && (
        <Map />
      )}
      {activeTab === "buy" && (
        <Buy />
      )}
      {activeTab === "profile" && (
        <Profile />
      )}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
        .animate-slideUp { animation: slideUp 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default App;
