import React, { useState } from 'react';
import FakePOS from './components/FakePOS';
import PwaArcade from './components/PwaArcade';

export default function App() {
  const [engineResponse, setEngineResponse] = useState(null);

  const handleTriggerWebhook = async (payload) => {
    try {
      const res = await fetch("http://localhost:8000/api/webhook/pos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setEngineResponse(data);
    } catch (error) {
      console.error("Error conectando con el backend OMNIDECK:", error);
    }
  };

  return (
    <div className="w-screen h-screen flex bg-slate-950 font-sans select-none overflow-hidden">
      
      {/* Mitad Izquierda: El POS aburrido del cajero */}
      <div className="w-1/2 h-full">
        <FakePOS onTriggerWebhook={handleTriggerWebhook} />
      </div>

      {/* Mitad Derecha: La experiencia gamer / Teléfono PWA */}
      <div className="w-1/2 h-full bg-slate-900 flex items-center justify-center border-l border-slate-800">
        <div className="w-full h-full max-w-lg max-h-[85vh] bg-slate-950 rounded-[40px] border-[8px] border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden relative">
          
          {/* Notch superior simulado de smartphone */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-4 bg-slate-800 rounded-b-xl z-50" />
          
          <PwaArcade engineData={engineResponse} />
        </div>
      </div>

    </div>
  );
}