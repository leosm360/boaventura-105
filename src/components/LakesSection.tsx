import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Droplets, Waves, ShieldCheck } from 'lucide-react';
import { getWhatsAppUrl } from '../data/business';

export const LakesSection: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <section
      id="lagos"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-hydro-abyss text-white overflow-hidden border-t border-aqua-400/15"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Engineering Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-aqua-300">
              <Waves className="w-4 h-4" />
              Engenharia Hídrica &amp; Desassoreamento
            </span>

            <h2 className="mt-4 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.06]">
              Escavação e limpeza de{' '}
              <span className="text-gradient-aqua">lagos, lagoas e represas</span>
            </h2>

            <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Recuperamos a capacidade hidráulica de açudes e lagoas assoreados com{' '}
              <strong className="text-white">retirada mecanizada de lama, lodo e barro</strong>, e
              construímos represas do zero com taludes firmes preparados para reter água durante toda
              a estiagem.
            </p>

            <div className="mt-7 space-y-3.5">
              <div className="glass-hydro rounded-2xl p-4 flex items-start gap-3.5">
                <Droplets className="w-5 h-5 text-aqua-300 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-display font-semibold text-sm text-white">
                    Desassoreamento &amp; Retirada de Lama e Barro
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Remoção profunda de sedimentos e vegetação invasora no fundo, aumentando o
                    volume útil e a qualidade da água.
                  </p>
                </div>
              </div>

              <div className="glass-hydro rounded-2xl p-4 flex items-start gap-3.5">
                <ShieldCheck className="w-5 h-5 text-aqua-300 mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-display font-semibold text-sm text-white">
                    Abertura de Represas &amp; Compactação de Taludes
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Escavação e modelagem de bacias e paredes de contenção estáveis para irrigação,
                    pecuária e lazer rural.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={getWhatsAppUrl(
                  'Olá Vinicius! Quero um orçamento para desassoreamento (retirada de lama e barro) ou abertura de lago/represa.'
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-aqua-400 hover:bg-aqua-300 text-aqua-950 font-bold text-sm transition-all shadow-[0_0_28px_rgba(45,212,191,0.28)]"
              >
                <span>Avaliar Minha Represa ou Lago</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Interactive Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-hydro rounded-[28px] p-3 sm:p-4">
              <div className="flex items-center justify-between px-2 pb-3">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-aqua-300">
                  Registro Real em Campo • Arraste para comparar
                </span>
                <span className="font-mono text-xs text-white">{sliderPos}%</span>
              </div>

              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden select-none border border-aqua-400/20">
                <img
                  src="./images/cat-dam-excavation.jpg"
                  alt="Represa escavada e limpa pela Boaventura 105"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-aqua-400 text-aqua-950 font-mono font-bold text-[10px] uppercase">
                  Bacia Escavada
                </span>

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src="./images/cat-lake-basin.jpg"
                    alt="Retroescavadeira CAT 416E em operação de limpeza de represa"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-carbon-950/85 text-white font-mono text-[10px] uppercase border border-white/15">
                    Operação em Campo
                  </span>
                </div>

                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-aqua-300 shadow-[0_0_12px_rgba(45,212,191,0.9)] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-aqua-950 border-2 border-aqua-300 text-aqua-300 flex items-center justify-center font-mono text-xs shadow-xl">
                    ⇄
                  </div>
                </div>

                <input
                  type="range"
                  min={8}
                  max={92}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Comparar etapas da escavação de represa"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
