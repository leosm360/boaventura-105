import React, { Suspense, useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUpRight, MoveHorizontal, RotateCw, Sliders, Sparkles } from 'lucide-react';
import { Backhoe3DScene, HydraulicDemoMode, ManualControls } from './Backhoe3DScene';
import { BUSINESS, getWhatsAppUrl } from '../data/business';

const CHAPTERS = [
  {
    index: '01',
    kicker: 'CONJUNTO DIANTEIRO • CARREGADEIRA',
    title: 'Corte, aterro e nivelamento de platôs',
    description:
      'A pá carregadeira frontal executa espalhamento controlado em modo flutuante, limpeza mecanizada de lotes e carregamento ágil em caminhões basculantes — preparando terreno firme e sem recalques.',
    cta: 'Explorar Terraplanagem',
    href: '#terraplanagem',
  },
  {
    index: '02',
    kicker: 'CONJUNTO TRASEIRO • ESCAVAÇÃO HÍDRICA',
    title: 'Desassoreamento de lagos e abertura de represas',
    description:
      'Com patolas estabilizadoras ancoradas no solo, o braço hidráulico traseiro remove lama, lodo e barro acumulados e esculpe taludes resistentes para ampliar a reserva de água da propriedade.',
    cta: 'Ver Lagos & Represas',
    href: '#lagos',
  },
  {
    index: '03',
    kicker: 'TREINAMENTO PRÁTICO • ITABERABA',
    title: 'Opere a máquina real com técnica profissional',
    description:
      'Domine checklist pré-operacional, movimentos combinados sem forçar o hidráulico, abertura de valas no esquadro e ciclos de carga em V/Y direto na cabine da CAT 416E.',
    cta: 'Ver Grade do Curso',
    href: '#curso',
  },
];

const QUICK_MODES: { id: HydraulicDemoMode; label: string }[] = [
  { id: 'scroll', label: 'Auto Scroll' },
  { id: 'loader', label: 'Nivelar (Pá)' },
  { id: 'excavate', label: 'Escavar (Braço)' },
  { id: 'stabilize', label: 'Patolar' },
  { id: 'manual', label: 'Operar Manual' },
];

export const BackhoeScrollShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [demoMode, setDemoMode] = useState<HydraulicDemoMode>('scroll');
  const [manual, setManual] = useState<ManualControls>({
    frontLift: 40,
    rearDig: 35,
    stabilizers: 20,
  });
  const manualRef = useRef<ManualControls>(manual);

  const updateManual = (key: keyof ManualControls, value: number) => {
    const next = { ...manual, [key]: value };
    setManual(next);
    manualRef.current = next;
    if (demoMode !== 'manual') setDemoMode('manual');
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;
      if (latest < 0.28) setActiveChapter(0);
      else if (latest < 0.62) setActiveChapter(1);
      else if (latest < 0.86) setActiveChapter(2);
      else setActiveChapter(3);
    });
  }, [scrollYProgress]);

  const stageLabel =
    demoMode === 'manual'
      ? 'Simulador Manual Ativo • Você no Comando'
      : demoMode !== 'scroll'
      ? `Demonstração • ${QUICK_MODES.find((c) => c.id === demoMode)?.label}`
      : activeChapter === 0
      ? 'CAT 416E • Interativo 3D'
      : activeChapter === 1
      ? '01 • Pá Frontal em Terraplanagem'
      : activeChapter === 2
      ? '02 • Braço Traseiro & Patolas'
      : '03 • Visão de Operação Prática';

  return (
    <section id="topo" ref={containerRef} className="relative bg-hero-futuristic">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Hero + Scroll Chapters */}
          <div className="lg:col-span-5 pt-24 sm:pt-28 pb-8 lg:pb-28 order-1">
            <div className="min-h-[60vh] lg:min-h-[74vh] flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-white/85 border border-carbon-950/10 shadow-sm text-[11px] font-mono uppercase tracking-[0.16em] text-slate-700 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-solar-400 animate-pulse" />
                <span>Itaberaba • BA • Frota Própria</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.06 }}
                className="font-display font-bold text-4xl sm:text-5xl xl:text-[3.5rem] leading-[1.04] tracking-[-0.035em] text-carbon-950"
              >
                Engenharia de Solo,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-solar-500 to-solar-600">
                  Represas
                </span>{' '}
                &amp; Operação Real.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14 }}
                className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-md"
              >
                Terraplanagem técnica (corte, aterro e platôs), escavação e desassoreamento de
                lagos e represas, entrega de areia, brita e pedrisco e formação 100% prática de
                operadores.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.22 }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <a
                  href={getWhatsAppUrl(
                    'Olá Vinicius! Vim pelo site da Boaventura 105 e gostaria de solicitar um orçamento.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-carbon-950 hover:bg-solar-500 text-white text-sm font-semibold transition-all shadow-[0_12px_28px_-8px_rgba(9,11,16,0.35)]"
                >
                  <span>Orçamento Técnico</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#curso"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-porcelain-200 border border-carbon-950/12 text-carbon-950 text-sm font-semibold transition-colors"
                >
                  <span>Aulas Práticas</span>
                </a>
              </motion.div>

              <div className="mt-10 pt-5 border-t border-carbon-950/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 max-w-md">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-solar-500" />
                  Role ou opere a máquina 3D ao lado
                </span>
                <span className="font-semibold text-carbon-950">{BUSINESS.whatsappDisplay}</span>
              </div>
            </div>

            {/* Scroll-Driven Chapters (Desktop & Mobile) */}
            <div className="hidden lg:block space-y-40 mt-20">
              {CHAPTERS.map((chap) => (
                <motion.div
                  key={chap.index}
                  initial={{ opacity: 0.35, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '-20% 0px -20% 0px' }}
                  transition={{ duration: 0.5 }}
                  className="py-6 border-t border-carbon-950/10"
                >
                  <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-solar-600">
                    <span>{chap.index}</span>
                    <span className="w-5 h-px bg-solar-500/40" />
                    <span>{chap.kicker}</span>
                  </div>
                  <h2 className="mt-3 font-display font-bold text-3xl tracking-[-0.025em] text-carbon-950 leading-tight">
                    {chap.title}
                  </h2>
                  <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {chap.description}
                  </p>
                  <a
                    href={chap.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-carbon-950 hover:text-solar-600 transition-colors"
                  >
                    <span>{chap.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Sticky Interactive 3D Backhoe Simulator */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 pb-12 lg:pb-0 order-2">
            <div className="relative rounded-[28px] bg-white/90 backdrop-blur-xl border border-carbon-950/10 shadow-[0_24px_70px_-20px_rgba(13,16,23,0.14)] overflow-hidden">
              {/* Top HUD */}
              <div className="flex items-center justify-between px-4 sm:px-6 pt-4 pb-2 border-b border-carbon-950/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-solar-400 animate-pulse" />
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-carbon-950 font-medium">
                    {stageLabel}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  <MoveHorizontal className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Arraste 360°</span>
                </span>
              </div>

              {/* 3D Canvas */}
              <div className="w-full h-[310px] sm:h-[420px] lg:h-[460px] relative bg-gradient-to-b from-[#FAFBFD] to-[#ECEFF4]">
                <Suspense
                  fallback={
                    <div className="w-full h-full flex items-center justify-center font-mono text-xs text-slate-400">
                      Inicializando Retroescavadeira 3D...
                    </div>
                  }
                >
                  <Backhoe3DScene
                    scrollProgressRef={scrollProgressRef}
                    demoMode={demoMode}
                    manualRef={manualRef}
                  />
                </Suspense>
              </div>

              {/* Interactive Cab Controls Panel */}
              <div className="p-4 sm:p-5 bg-white border-t border-carbon-950/[0.08] space-y-4">
                {/* Quick Mode Pills */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {QUICK_MODES.map((ctrl) => {
                      const active = demoMode === ctrl.id;
                      return (
                        <button
                          key={ctrl.id}
                          type="button"
                          onClick={() => setDemoMode(ctrl.id)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all ${
                            active
                              ? 'bg-carbon-950 text-white shadow-sm'
                              : 'bg-porcelain-100 text-slate-700 hover:bg-porcelain-200'
                          }`}
                        >
                          {ctrl.label}
                        </button>
                      );
                    })}
                  </div>

                  {demoMode !== 'scroll' && (
                    <button
                      type="button"
                      onClick={() => setDemoMode('scroll')}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-solar-600 hover:underline"
                    >
                      <RotateCw className="w-3 h-3" />
                      Auto
                    </button>
                  )}
                </div>

                {/* Live Interactive Hydraulic Sliders (Works great on Mobile Touch!) */}
                <div className="rounded-2xl bg-porcelain-100/90 border border-carbon-950/[0.06] p-3.5 sm:p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-600 font-semibold">
                      <Sliders className="w-3.5 h-3.5 text-solar-500" />
                      Teste os Comandos Hidráulicos Ao Vivo
                    </span>
                    <span className="font-mono text-[10px] text-slate-400">TOQUE / ARRASTE</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <div className="flex justify-between text-[11px] font-medium text-slate-700 mb-1">
                        <span>Pá Frontal</span>
                        <span className="font-mono text-solar-600">{manual.frontLift}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={manual.frontLift}
                        onChange={(e) => updateManual('frontLift', Number(e.target.value))}
                        aria-label="Controlar Pá Frontal 3D"
                        className="w-full accent-solar-500 cursor-pointer h-1.5"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-medium text-slate-700 mb-1">
                        <span>Braço Traseiro</span>
                        <span className="font-mono text-solar-600">{manual.rearDig}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={manual.rearDig}
                        onChange={(e) => updateManual('rearDig', Number(e.target.value))}
                        aria-label="Controlar Braço Traseiro 3D"
                        className="w-full accent-solar-500 cursor-pointer h-1.5"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] font-medium text-slate-700 mb-1">
                        <span>Patolas</span>
                        <span className="font-mono text-solar-600">{manual.stabilizers}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={manual.stabilizers}
                        onChange={(e) => updateManual('stabilizers', Number(e.target.value))}
                        aria-label="Controlar Patolas Estabilizadoras 3D"
                        className="w-full accent-solar-500 cursor-pointer h-1.5"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
