"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, User, Loader2, Sparkles, TreePine, Stamp } from "lucide-react";
import Image from "next/image";

const sugerencias = [
  "¡Quiero un juguete nuevo!",
  "Pórtate bien con mis papás.",
  "Paz para todo el mundo.",
  "Muchas galletas para Santa.",
  "Salud y alegría para mi familia.",
  "Un libro mágico de aventuras.",
  "Golosinas para mi mascota.",
  "Que nieve esta Navidad."
];

export default function SantaPage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [respuesta, setRespuesta] = useState<string | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<any[]>([]);
  const [snowflakes, setSnowflakes] = useState<{id: number, w: number, x: number, duration: number, delay: number}[]>([]);

  const fetchRecientes = async () => {
    try {
      const res = await fetch("/api/carta");
      const data = await res.json();
      setCartasRecientes(Array.isArray(data) ? data : []);
    } catch (e) {
      setCartasRecientes([]);
    }
  };

  useEffect(() => {
    fetchRecientes();
    setSnowflakes(
      Array.from({length: 40}).map((_, i) => ({
        id: i,
        w: Math.random() * 5 + 2,
        x: Math.random() * 100,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 10
      }))
    );
  }, []);

  const enviarCarta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre || !ciudad || !carta) return;

    setEnviando(true);
    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, ciudad, carta }),
      });
      const data = await res.json();
      if (data.respuesta) {
        setRespuesta(data.respuesta);
        fetchRecientes();
        setNombre("");
        setCiudad("");
        setCarta("");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <main className="min-h-screen pb-20 relative font-inter overflow-x-hidden text-[#FAF6EE]">
      <div className="fairy-lights">
        {Array.from({length: 20}).map((_, i) => <div key={i} className="light" />)}
      </div>
      
      {/* Copos de nieve blancas */}
      <div className="snowflakes">
        {snowflakes.map(s => (
          <div key={s.id} className="snowflake" 
               style={{ width: `${s.w}px`, height: `${s.w}px`, left: `${s.x}%`, animationDuration: `${s.duration}s`, animationDelay: `${s.delay}s` }} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12 space-y-16 relative z-10">
        
        {/* ENCABEZADO */}
        <div className="text-center pt-8">
           <h1 className="font-mountains text-5xl md:text-6xl text-[#F3E5AB] drop-shadow-[0_0_15px_rgba(243,229,171,0.5)]">Correo Oficial del Polo Norte</h1>
           <p className="text-[#F3E5AB]/80 mt-3 font-dancing text-2xl md:text-3xl">Escribe tu deseo y envíalo directo al taller de Santa</p>
        </div>

        {/* 1. DISTRIBUCIÓN GENERAL: 2 Columnas arriba */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start relative">
          
          {/* Resplandor cálido central (Cabaña) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[800px] max-h-[800px] bg-[#D4AF37]/10 blur-[120px] rounded-full pointer-events-none z-0" />

          {/* COLUMNA IZQUIERDA: EL BUZÓN */}
          <div className="flex justify-center w-full relative z-10">
             <div className="w-full max-w-md mailbox-silhouette pb-8 pt-12 px-6 flex flex-col">
                
                <form onSubmit={enviarCarta} className="flex flex-col w-full">
                  {/* Ranura del buzón funcionando como botón ENVIAR */}
                  <div className="w-full flex justify-center mb-10 relative">
                     <button
                       type="submit"
                       disabled={enviando}
                       className="w-4/5 h-12 mailbox-slot rounded-full flex items-center justify-center transition-all duration-300 group relative overflow-hidden glow-button disabled:opacity-70 disabled:hover:border-[#333] disabled:hover:shadow-[inset_0_5px_15px_rgba(0,0,0,0.9),0_0_15px_rgba(212,175,55,0.4)]"
                       aria-label="Enviar carta al Polo Norte"
                     >
                        {enviando ? (
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }}>
                             <div className="w-20 h-1 bg-[#D4AF37] rounded-full shadow-[0_0_15px_gold]" />
                          </motion.div>
                        ) : (
                          <span className="font-bold text-lg uppercase tracking-[0.3em] text-[#F3E5AB] group-hover:text-white transition-colors drop-shadow-[0_0_8px_rgba(243,229,171,0.6)] group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]">
                             Enviar
                          </span>
                        )}
                     </button>
                  </div>

                  {/* Cuerpo del buzón: Carta interior */}
                  <div className="bg-[#FAF6EE] p-6 shadow-2xl airmail-border w-full relative">
                     <div className="relative z-20 space-y-5">
                       <h2 className="font-mountains text-3xl text-[#C83E3B] text-center mb-4">Carta para Santa</h2>
                       
                       <div className="flex border-b-2 border-gray-300 pb-1">
                          <User size={18} className="text-gray-400 mr-2 mt-1" />
                          <input
                            type="text"
                            placeholder="Mi nombre es..."
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="w-full bg-transparent outline-none font-dancing text-2xl text-[#2B5B44] placeholder-gray-400"
                            required
                          />
                       </div>
                       <div className="flex border-b-2 border-gray-300 pb-1">
                          <MapPin size={18} className="text-gray-400 mr-2 mt-1" />
                          <input
                            type="text"
                            placeholder="Escribo desde la ciudad de..."
                            value={ciudad}
                            onChange={(e) => setCiudad(e.target.value)}
                            className="w-full bg-transparent outline-none font-dancing text-2xl text-[#2B5B44] placeholder-gray-400"
                            required
                          />
                       </div>
                       
                       <div className="relative mt-4">
                          <textarea
                            placeholder="Querido Santa, este año..."
                            value={carta}
                            onChange={(e) => setCarta(e.target.value.slice(0, 500))}
                            rows={4}
                            className="w-full bg-transparent outline-none resize-none font-dancing text-2xl text-gray-800 placeholder-gray-400 leading-relaxed bg-[repeating-linear-gradient(transparent,transparent_31px,#ccc_31px,#ccc_32px)]"
                            style={{ lineHeight: '32px' }}
                            required
                          />
                          <div className="text-right text-[10px] font-bold text-gray-400 bg-[#FAF6EE] inline-block px-1 absolute bottom-0 right-0">
                            {carta.length}/500
                          </div>
                       </div>

                       {/* Chips (Etiquetas postales) */}
                       <div className="pt-2 flex flex-wrap gap-2 justify-center">
                         {sugerencias.map((s) => (
                           <button
                             key={s}
                             type="button"
                             onClick={() => setCarta(s)}
                             className="text-[10px] uppercase font-bold text-[#C83E3B] border border-[#C83E3B] border-dashed px-2 py-1 bg-white hover:bg-[#C83E3B] hover:text-[#FAF6EE] transition-colors"
                           >
                             {s}
                           </button>
                         ))}
                       </div>
                     </div>
                  </div>
                </form>

             </div>
          </div>

          {/* COLUMNA DERECHA: EL TALLER COMO VENTANA */}
          <div className="flex flex-col items-center lg:items-start justify-center relative z-10 w-full">
             <div className="text-center lg:text-left w-full mb-6">
                <h2 className="font-mountains text-5xl text-[#F3E5AB] drop-shadow-[0_0_10px_rgba(243,229,171,0.3)]">
                  Mientras tanto en el Polo Norte...
                </h2>
             </div>

             {/* Etiqueta animada de estado ENCIMA de la ventana */}
            <motion.div
              className="w-full max-w-2xl mx-auto lg:mx-0 mb-3 flex justify-center z-20"
              key={enviando ? 'enviando' : 'esperando'}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="bg-[#FAF6EE] border-2 border-[#3B2316] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#3B2316] shadow-lg flex items-center gap-2">
                {enviando ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-[#C83E3B]" />
                    <span>¡Carta recibida en el taller!</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} className="text-[#D4AF37]" />
                    <span>Elfos recibiendo la carta, clasificando y envolviendo...</span>
                  </>
                )}
              </div>
            </motion.div>

            {/* Ventana de Cabaña más ancha y alta */}
            <div className="w-full max-w-2xl mx-auto lg:mx-0 cabin-window relative bg-gradient-to-br from-[#fdfbf7] to-[#ebdfd1]">
              <div className="relative w-full h-[340px] sm:h-[420px] md:h-[470px] overflow-hidden rounded-lg">
                <Image
                  src="/taller.jpg"
                  alt="Elfos trabajando en el taller"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center' }}
                  priority
                  className="transition-opacity duration-500"
                />
                {/* Reflejo de cristal de ventana */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
              </div>
            </div>

        </div>

        {/* 4. SECCIÓN INFERIOR: POSTALES Y CARTAS */}
        <div className="pt-10">
           <h2 className="font-mountains text-4xl text-[#F3E5AB] text-center mb-10 border-b-2 border-[#F3E5AB]/20 pb-4 max-w-md mx-auto drop-shadow-[0_0_10px_rgba(243,229,171,0.2)]">
              Entregas Especiales
              <span className="block font-sans text-xs uppercase tracking-widest text-[#F3E5AB]/90 mt-1">
                📬 Cartas recibidas en el taller: {cartasRecientes.length}
              </span>
            </h2>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
              
              {/* Postal de Respuesta de Santa (Si existe) */}
              <AnimatePresence>
                {respuesta && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-full max-w-[440px] p-6 airmail-border shadow-2xl relative transform -rotate-1 z-20 order-first text-left"
                  >
                     <div className="absolute top-4 right-4 flex gap-2 z-10">
                        <div className="vintage-stamp stamp-green -rotate-6">
                           <TreePine size={24} />
                           <span className="text-[6px] font-bold mt-1 uppercase">North Pole</span>
                        </div>
                        <div className="special-delivery-seal right-2 top-2">
                           <div className="seal-inner">SPECIAL<br/>DELIVERY<br/>NORTH POLE</div>
                        </div>
                     </div>
                     <h3 className="font-mountains text-3xl text-[#2B5B44] mb-4 relative z-20 border-b border-[#2B5B44]/20 pb-2 inline-block">De: Santa Claus</h3>
                     <p className="font-dancing text-2xl leading-relaxed text-gray-900 relative z-20">"{respuesta}"</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Lista de Cartas Recientes */}
              {cartasRecientes.map((c, i) => (
                <motion.div 
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="w-full max-w-[440px] p-6 airmail-border shadow-lg relative bg-[#FAF6EE] flex flex-col min-h-[220px] text-left"
                >
                  <div className="absolute top-4 right-4 z-10 opacity-70">
                     <div className="vintage-stamp stamp-red rotate-6 scale-75">
                        <Stamp size={20} />
                        <span className="text-[5px] font-bold mt-1 uppercase">Air Mail</span>
                     </div>
                  </div>

                  <div className="relative z-20 flex-1 flex flex-col">
                    <div className="mb-2">
                      <span className="font-mountains text-2xl text-[#C83E3B] block">{c.nombre}</span>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-[#2B5B44]">Desde {c.ciudad}</span>
                    </div>
                    
                    <p className="font-dancing text-2xl leading-snug text-gray-800 mb-3">"{c.carta}"</p>
                {c.respuesta && (
                  <div className="mt-2 pt-2.5 border-t border-dashed border-[#C83E3B]/40 bg-[#C83E3B]/5 rounded-lg p-3 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-[#C83E3B] mb-1">
                      🎅 Respuesta de Santa:
                    </span>
                    <p className="font-dancing text-xl leading-snug text-[#3B2316]">
                      "{c.respuesta}"
                    </p>
                  </div>
                )}
                    
                    <div className="mt-4 pt-2 border-t border-gray-300 flex justify-between items-center text-[9px] font-bold text-gray-400 uppercase">
                       <span>{new Date(c.fecha).toLocaleDateString()}</span>
                       <span>Archivado por Elfos</span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {cartasRecientes.length === 0 && !respuesta && (
                <div className="col-span-full py-16 text-center opacity-50 border-2 border-dashed border-[#F3E5AB]/30 rounded-lg w-full max-w-[440px]">
                   <Send size={48} className="mx-auto mb-4 text-[#F3E5AB]" />
                   <p className="font-mountains text-2xl text-[#F3E5AB]">El buzón está esperando la primera carta...</p>
                </div>
              )}

           </div>
        </div>

      </div>

      </div>
      <style jsx global>{`
        .font-mountains { font-family: var(--font-mountains), cursive; }
        .font-dancing { font-family: var(--font-dancing), cursive; }
      `}</style>
    </main>
  );
}
