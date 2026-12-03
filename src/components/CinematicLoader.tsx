import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicPreloaderProps {
  onComplete: () => void;
}

const TELEMETRY_PHASES = [
  { threshold: 0, text: 'CALIBRANDO MALHA 3D • ITABERABA, BA' },
  { threshold: 38, text: 'INICIALIZANDO HIDRÁULICA CAT 416E' },
  { threshold: 76, text: 'SINCRONIZANDO COMANDOS INTERATIVOS' },
  { threshold: 96, text: 'SISTEMA PRONTO PARA OPERAR' },
];

export const CinematicPreloader: React.FC<CinematicPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [curtainOpen, setCurtainOpen] = useState(false);

  useEffect(() => {
    // Lock scroll briefly while opening sequence runs
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let frame = 0;
    const start = performance.now();
    const duration = 1550; // Snappy luxury 1.55s sequence

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out with slight pause feel near 100%
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setCurtainOpen(true);
          document.body.style.overflow = prevOverflow;
          setTimeout(() => {
            onComplete();
          }, 720);
        }, 180);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const currentPhase =
    [...TELEMETRY_PHASES].reverse().find((p) => progress >= p.threshold)?.text ??
    TELEMETRY_PHASES[0].text;

  return (
    <div
      className="fixed inset-0 z-[100] pointer-events-auto flex items-center justify-center overflow-hidden"
      aria-live="polite"
      aria-label="Carregando Boaventura 105"
    >
      {/* Top Architectural Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: curtainOpen ? '-100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute top-0 left-0 right-0 h-1/2 bg-carbon-950 border-b border-solar-400/20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Bottom Architectural Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: curtainOpen ? '100%' : '0%' }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-carbon-950 border-t border-solar-400/20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      {/* Center Luxury Stage */}
      <motion.div
        animate={{
          opacity: curtainOpen ? 0 : 1,
          scale: curtainOpen ? 0.94 : 1,
        }}
        transition={{ duration: 0.35 }}
        className="relative z-10 w-full max-w-md px-6 flex flex-col items-center"
      >
        {/* Top Coordinates HUD */}
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-solar-400 animate-pulse" />
          <span>12°31&apos;S 40°18&apos;W • ITABERABA, BA</span>
        </div>

        {/* Official Logo Luminous Architectural Card with Laser Scan */}
        <div className="relative w-full rounded-[26px] bg-white p-6 sm:p-8 shadow-[0_0_80px_rgba(245,158,11,0.22)] border border-white/80 overflow-hidden">
          <motion.img
            src="./images/logo-boaventura.jpg"
            alt="Boaventura 105 Terraplanagem"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[260px] mx-auto h-auto object-contain"
          />

          {/* Sweeping Golden Laser Beam */}
          <motion.div
            initial={{ x: '-120%' }}
            animate={{ x: '220%' }}
            transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-solar-400/35 to-transparent skew-x-[-20deg]"
          />
        </div>

        {/* Precision Hydraulic Progress Bar + Live Counter */}
        <div className="w-full mt-7">
          <div className="flex items-center justify-between font-mono text-[11px] mb-2.5">
            <span className="text-slate-300 tracking-[0.12em] uppercase truncate pr-3">
              {currentPhase}
            </span>
            <span className="text-solar-400 font-bold text-sm tabular-nums">
              {String(progress).padStart(2, '0')}%
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-solar-500 via-solar-400 to-solar-300 shadow-[0_0_16px_rgba(245,158,11,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface SectionTransitionOverlayProps {
  transitionLabel: string | null;
}

/**
 * Transição futurista ultrarrápida exibida ao navegar entre seções do site
 * (Desktop Navbar e Mobile Dock).
 */
export const SectionTransitionOverlay: React.FC<SectionTransitionOverlayProps> = ({
  transitionLabel,
}) => {
  return (
    <AnimatePresence>
      {transitionLabel && (
        <motion.div
          key={transitionLabel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[90] pointer-events-none flex items-center justify-center bg-carbon-950/75 backdrop-blur-md"
        >
          {/* Top Golden Progress Sweep */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left' }}
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-solar-500 via-solar-300 to-aqua-400 shadow-[0_0_20px_rgba(245,158,11,0.8)]"
          />

          {/* Center Transition Pill with Official Logo */}
          <motion.div
            initial={{ y: 14, scale: 0.94, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -12, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col items-center gap-3 px-7 py-5 rounded-3xl bg-white shadow-2xl border border-white/60"
          >
            <img
              src="./images/logo-boaventura.jpg"
              alt="Boaventura 105"
              className="h-12 w-auto object-contain"
            />
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-carbon-950 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-solar-500 animate-ping" />
              <span>{transitionLabel}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
