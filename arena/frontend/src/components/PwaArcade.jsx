import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Swords, Sparkles, Cpu, Award } from 'lucide-react';

export default function PwaArcade({ engineData }) {
  const [revealCard, setRevealCard] = useState(false);
  const [localProfile, setLocalProfile] = useState(null);

  // Consultar estado basal de Meta-progresión al iniciar
  useEffect(() => {
    fetch("http://localhost:8000/api/player/profile")
      .then(res => res.json())
      .then(data => setLocalProfile(data));
  }, [engineData]);

  // Forzar reinicio de la animación de la carta cuando llega un nuevo webhook
  useEffect(() => {
    if (engineData) {
      setRevealCard(false);
      const timer = setTimeout(() => setRevealCard(true), 1200); // Retraso dramático para el suspenso
      return () => clearTimeout(timer);
    }
  }, [engineData]);

  const activeProfile = engineData?.player_state || localProfile;

  return (
    <div className="w-full h-full bg-slate-950 p-6 flex flex-col justify-between items-center overflow-y-auto text-white relative">
      {/* Fondo Holográfico Arcade */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* HEADER: Estado del Jugador de fondo */}
      <div className="w-full max-w-md flex justify-between items-center bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-2.5 backdrop-blur z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 font-bold text-xs">
            Lvl {activeProfile?.level || 4}
          </div>
          <div>
            <p className="text-xs font-black tracking-wider text-slate-400 uppercase">OMNIDECK ID</p>
            <p className="text-xs font-bold text-slate-200">Player_8392 (Tú)</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-slate-500 uppercase">Meta-Progreso</p>
          <p className="text-xs font-black text-amber-400">{activeProfile?.xp || 420} XP</p>
        </div>
      </div>

      {/* CUERPO CENTRAL: Animaciones Dinámicas de la Partida (Run) */}
      <div className="w-full max-w-md my-auto flex flex-col items-center z-10">
        <AnimatePresence mode="wait">
          {!engineData ? (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} exit={{ opacity: 0 }}
              className="text-center p-8 border-2 border-dashed border-slate-800 rounded-3xl"
            >
              <ShieldAlert size={40} className="mx-auto mb-2 text-slate-600 animate-pulse" />
              <p className="text-xs uppercase tracking-widest font-black text-slate-500">Esperando Disparador de Fondo...</p>
              <p className="text-[11px] text-slate-600 mt-1">Realiza una transacción en la caja registradora</p>
            </motion.div>
          ) : (
            <motion.div 
              key={activeProfile?.xp} // Forzar re-renderizado limpio
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="w-full space-y-5"
            >
              
              {/* Sistema 3: Monitor del Boss Blind Semanal */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl arcade-container-glow">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-black tracking-widest text-emerald-400 flex items-center gap-1">
                    <Swords size={14}/> BOSS BLIND SEMANAL
                  </span>
                  <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-bold">Partida 1</span>
                </div>
                
                {/* Barra de Progresión Animada */}
                <div className="w-full bg-slate-950 rounded-full h-3 border border-slate-800 overflow-hidden relative">
                  <motion.div 
                    initial={{ width: `${((activeProfile.current_run.visits_completed - 1) / activeProfile.current_run.boss_target) * 100}%` }}
                    animate={{ width: `${(activeProfile.current_run.visits_completed / activeProfile.current_run.boss_target) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 shadow-[0_0_10px_#10b981]"
                  />
                </div>
                <div className="flex justify-between items-center mt-1.5">
                  <p className="text-[11px] text-slate-400">Objetivo: Completar 3 visitas al comercio</p>
                  <p className="text-xs font-black text-slate-200">
                    {activeProfile.current_run.visits_completed} / {activeProfile.current_run.boss_target}
                  </p>
                </div>

                {activeProfile.current_run.boss_defeated && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="mt-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-2 text-center"
                  >
                    <p className="text-xs font-black text-emerald-400 uppercase tracking-widest flex items-center justify-center gap-1">
                      <Award size={14}/> ¡JEFE SEMANAL DERROTADO! (+200 XP)
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Sistema 2B: El Mecanismo Gachapon (Loot Drop de Dopamina) */}
              <div className="flex flex-col items-center py-2">
                <div className="perspective-[1000px] w-48 h-64">
                  <motion.div
                    className="w-full h-full relative preserve-3d"
                    animate={{ rotateY: revealCard ? 180 : 0 }}
                    transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
                  >
                    {/* Reverso de la Carta (Cerrado) */}
                    <div className="absolute inset-0 backface-hidden bg-gradient-to-b from-indigo-950 via-slate-900 to-black border-2 border-slate-700 rounded-2xl flex flex-col items-center justify-center shadow-2xl">
                      <div className="w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center animate-pulse">
                        <Sparkles className="text-indigo-400" size={20} />
                      </div>
                      <p className="text-[10px] font-black tracking-widest text-indigo-400 mt-3 uppercase animate-bounce">Abriendo Sobre...</p>
                    </div>

                    {/* Anverso de la Carta (Revelado) */}
                    <div 
                      className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 rounded-2xl border-2 flex flex-col items-center justify-between p-4 text-center shadow-[0_0_25px_rgba(255,255,255,0.05)]"
                      style={{ borderColor: engineData.gamification.loot.color }}
                    >
                      <span 
                        className="text-[9px] uppercase font-black px-2 py-0.5 rounded-full border"
                        style={{ color: engineData.gamification.loot.color, borderColor: engineData.gamification.loot.color + '40', backgroundColor: engineData.gamification.loot.color + '10' }}
                      >
                        {engineData.gamification.loot.rarity}
                      </span>
                      <div>
                        <h4 className="text-lg font-black text-white leading-tight mb-1">{engineData.gamification.loot.title}</h4>
                        <p className="text-xs text-slate-400 font-medium px-1">{engineData.gamification.loot.description}</p>
                      </div>
                      <div className="text-[9px] text-slate-500 font-bold tracking-wider uppercase bg-slate-950 border border-slate-800 w-full py-1 rounded">
                        Mecanismo de Recompensa Variable
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Sistema 2A: Sinergias y Modificadores Descubiertos */}
              {engineData.gamification.synergies_unlocked.length > 0 && (
                <div className="space-y-2">
                  {engineData.gamification.synergies_unlocked.map((syn, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + idx * 0.2 }}
                      className="bg-slate-900 border-l-4 border-cyan-500 rounded-r-xl p-3 flex justify-between items-center shadow-md"
                    >
                      <div>
                        <span className="text-[9px] font-black tracking-widest text-cyan-400 uppercase block">¡Sinergias Descubiertas!</span>
                        <span className="text-xs font-black text-slate-200">{syn.name}</span>
                      </div>
                      <span className="text-xs text-slate-400 max-w-[60%] text-right font-medium">{syn.effect}</span>
                    </motion.div>
                  ))}
                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER: Sistema 4 (Etiquta del Motor de IA en Acción) */}
      <div className="w-full max-w-md text-center border-t border-slate-900 pt-4 z-10">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-500 tracking-wider uppercase bg-slate-900/60 border border-slate-800/80 px-3 py-1 rounded-full">
          <Cpu size={12} className="text-indigo-400" /> Motor IA: {activeProfile ? (engineData?.ai_analysis.profile || "Analizando Patrones...") : "Esperando flujo..."}
        </span>
      </div>
    </div>
  );
}