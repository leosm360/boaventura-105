import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Compass, Layers, Mountain, Truck } from 'lucide-react';
import { getWhatsAppUrl } from '../data/business';

interface EarthworkSpec {
  id: string;
  label: string;
  code: string;
  title: string;
  summary: string;
  benefits: string[];
  idealFor: string;
  image: string;
  icon: React.ReactNode;
  whatsapp: string;
}

const EARTHWORK_SPECS: EarthworkSpec[] = [
  {
    id: 'corte-aterro',
    label: 'Corte & Aterro',
    code: 'OP-01',
    title: 'Equilíbrio de Relevo & Estabilidade Estrutural',
    summary:
      'Movimentação estratégica de grandes volumes de solo: retiramos excessos nas cotas altas (corte) e preenchemos depressões (aterro) garantindo base firme, escoamento correto da chuva e economia de material.',
    benefits: [
      'Redução de custos aproveitando o solo do próprio terreno',
      'Acabamento limpo com caimento planejado para drenagem',
      'Retirada de excedente (bota-fora) com caminhão caçamba',
    ],
    idealFor: 'Loteamentos, galpões, sítios, fazendas e terrenos em declive',
    image: './images/cat-earthwork.jpg',
    icon: <Mountain className="w-4 h-4" />,
    whatsapp:
      'Olá Vinicius! Quero um orçamento técnico para serviço de Corte e Aterro com a Boaventura 105.',
  },
  {
    id: 'platos',
    label: 'Platôs & Nivelamento',
    code: 'OP-02',
    title: 'Regularização de Bases Prontas para Construir',
    summary:
      'Preparação de platôs nivelados e compactados para edificações, currais, pistas e pátios industriais — prevenindo recalques futuros, trincas em fundações e erosões no período chuvoso.',
    benefits: [
      'Nivelamento fino com pá carregadeira em modo flutuante',
      'Terreno plano e regularizado pronto para marcação de obra',
      'Operador experiente com leitura precisa de relevo',
    ],
    idealFor: 'Casas, galpões comerciais, currais, pátios e chácaras',
    image: './images/cat-416e-profile.jpg',
    icon: <Layers className="w-4 h-4" />,
    whatsapp: 'Olá Vinicius! Preciso nivelar um terreno / preparar platô para construção.',
  },
  {
    id: 'valas',
    label: 'Valas & Fundações',
    code: 'OP-03',
    title: 'Escavação Técnica com Esquadro & Profundidade',
    summary:
      'Abertura de valas para sapatas, baldrames, drenagem pluvial, tubulações de água/energia e fossas com o conjunto traseiro da CAT 416E — precisão milimétrica mesmo em áreas de acesso restrito.',
    benefits: [
      'Corte limpo de paredes laterais evitando desperdício de concreto',
      'Patolagem segura garantindo estabilidade total na escavação',
      'Agilidade superior em comparação à escavação manual',
    ],
    idealFor: 'Fundações, redes de água/esgoto, drenagem e infraestrutura rural',
    image: './images/cat-sunset.jpg',
    icon: <Compass className="w-4 h-4" />,
    whatsapp: 'Olá Vinicius! Quero orçamento para abertura de valas / escavação de fundação.',
  },
  {
    id: 'estradas',
    label: 'Estradas & Caçamba',
    code: 'OP-04',
    title: 'Abertura de Acessos, Limpeza & Locação Completa',
    summary:
      'Abertura e manutenção de estradas vicinais em fazendas, limpeza mecanizada de terrenos com destoca e fornecimento de arenoso/gravilhão com caminhão caçamba para garantir tráfego o ano inteiro.',
    benefits: [
      'Conjunto completo: Retroescavadeira CAT 416E + Caçamba',
      'Recuperação de atoleiros e cascalhamento de estradas rurais',
      'Contratação flexível por hora-máquina, diária ou empreitada',
    ],
    idealFor: 'Fazendas, estradas rurais, limpeza de lotes e transporte de terra',
    image: './images/fleet-truck-backhoe.jpg',
    icon: <Truck className="w-4 h-4" />,
    whatsapp:
      'Olá Vinicius! Quero consultar disponibilidade da Retroescavadeira e Caminhão Caçamba.',
  },
];

export const EarthworksSection: React.FC = () => {
  const [activeId, setActiveId] = useState(EARTHWORK_SPECS[0].id);
  const active = EARTHWORK_SPECS.find((s) => s.id === activeId) ?? EARTHWORK_SPECS[0];

  return (
    <section
      id="terraplanagem"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-earthworks-tech text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-14">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-solar-400">
              <span className="w-2 h-2 rounded-full bg-solar-400" />
              Engenharia de Terraplanagem &amp; Frota
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08]">
              Precisão técnica em cada{' '}
              <span className="text-gradient-solar">movimentação de solo</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-slate-300 leading-relaxed">
            Selecione a operação abaixo para ver como executamos serviços de terraplanagem e
            escavação com frota própria e agilidade em Itaberaba e região.
          </p>
        </div>

        {/* Interactive Selector Tabs (Horizontally scrollable on small mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {EARTHWORK_SPECS.map((spec) => {
            const isSelected = spec.id === active.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => setActiveId(spec.id)}
                className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-medium transition-all border ${
                  isSelected
                    ? 'bg-solar-400 text-carbon-950 border-solar-400 shadow-[0_0_24px_rgba(245,158,11,0.3)] font-semibold'
                    : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/[0.08] hover:text-white'
                }`}
              >
                {spec.icon}
                <span>{spec.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Detail Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass-dark rounded-[28px] p-5 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Info */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 font-mono text-xs text-solar-400 uppercase tracking-widest">
                <span>{active.code}</span>
                <span className="w-6 h-px bg-solar-400/40" />
                <span>{active.label}</span>
              </div>

              <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
                {active.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {active.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {active.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-solar-400 mt-0.5 flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Aplicação Ideal
                </span>
                <p className="text-xs sm:text-sm text-white mt-0.5">{active.idealFor}</p>
              </div>

              <div className="mt-7">
                <a
                  href={getWhatsAppUrl(active.whatsapp)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-solar-400 hover:bg-solar-300 text-carbon-950 font-semibold text-sm transition-all"
                >
                  <span>Solicitar Orçamento de {active.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Real Field Photo */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-[4/3] bg-carbon-950">
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-carbon-950/80 border border-white/15 text-solar-300">
                    Frota Própria • CAT 416E
                  </span>
                  <span className="font-mono text-[11px] text-slate-300">Itaberaba - BA</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
