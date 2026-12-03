import React from 'react';
import { Box, Layers, GraduationCap, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/business';

interface MobileDockProps {
  onNavigate?: (href: string, label: string) => void;
}

export const MobileDock: React.FC<MobileDockProps> = ({ onNavigate }) => {
  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href, label);
    }
  };

  return (
    <div className="lg:hidden fixed bottom-3 left-3 right-3 z-50 pointer-events-none">
      <nav
        aria-label="Navegação rápida mobile"
        className="pointer-events-auto mx-auto max-w-md rounded-2xl bg-carbon-950/95 backdrop-blur-xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.4)] px-2 py-2 grid grid-cols-4 gap-1"
      >
        <a
          href="#topo"
          onClick={(e) => handleNav(e, '#topo', 'Simulador 3D')}
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-zinc-200 hover:text-solar-400 active:bg-white/10 transition-colors"
        >
          <Box className="w-4 h-4" />
          <span className="font-mono text-[10px]">3D Vivo</span>
        </a>

        <a
          href="#terraplanagem"
          onClick={(e) => handleNav(e, '#terraplanagem', 'Terraplanagem')}
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-zinc-200 hover:text-solar-400 active:bg-white/10 transition-colors"
        >
          <Layers className="w-4 h-4" />
          <span className="font-mono text-[10px]">Serviços</span>
        </a>

        <a
          href="#curso"
          onClick={(e) => handleNav(e, '#curso', 'Curso Prático')}
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-zinc-200 hover:text-solar-400 active:bg-white/10 transition-colors"
        >
          <GraduationCap className="w-4 h-4" />
          <span className="font-mono text-[10px]">Aulas</span>
        </a>

        <a
          href={getWhatsAppUrl('Olá Vinicius! Vim pelo site da Boaventura 105.')}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl bg-solar-400 text-carbon-950 font-semibold active:scale-95 transition-transform"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="font-mono text-[10px]">WhatsApp</span>
        </a>
      </nav>
    </div>
  );
};
