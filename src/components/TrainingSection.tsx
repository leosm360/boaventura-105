import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  CreditCard,
  Gauge,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { getWhatsAppUrl } from '../data/business';

interface TrainingModule {
  id: string;
  num: string;
  shortTitle: string;
  title: string;
  tag: string;
  description: string;
  techniques: string[];
}

const TRAINING_MODULES: TrainingModule[] = [
  {
    id: 'checklist',
    num: '01',
    shortTitle: 'Cabine & NR-11',
    title: 'Inspeção Pré-Operacional, Segurança & Cabine ROPS',
    tag: 'Base Profissional',
    description:
      'Antes de ligar a chave, o operador profissional domina a máquina por fora e por dentro — evitando quebras caras e acidentes em canteiro ou fazenda.',
    techniques: [
      'Checklist diário: óleo hidráulico, mangueiras, pinos, buchas e dentes',
      'Acesso seguro (técnica dos 3 pontos de apoio) e postura na cabine ROPS',
      'Partida, aquecimento hidráulico e leitura completa do painel CAT 416E',
      'Boas práticas alinhadas às normas NR-11 e NR-12 de segurança',
    ],
  },
  {
    id: 'dianteiro',
    num: '02',
    shortTitle: 'Pá Frontal & Carga',
    title: 'Domínio da Carregadeira Frontal & Ciclo em V / Y',
    tag: 'Produtividade em Obra',
    description:
      'Aprenda a usar o peso e a tração da máquina a seu favor para encher a pá sem patinar os pneus, nivelar terrenos e carregar caminhões com velocidade.',
    techniques: [
      'Penetração em pilha de areia, brita e terra sem forçar a transmissão',
      'Nivelamento e acabamento fino usando a pá em modo flutuante',
      'Posicionamento estratégico e ciclo de carga em "V" e "Y" em caçambas',
      'Preenchimento equilibrado de caminhões basculantes',
    ],
  },
  {
    id: 'traseiro',
    num: '03',
    shortTitle: 'Braço Traseiro & Valas',
    title: 'Operação Sincronizada da Retro, Patolas & Escavação',
    tag: 'Precisão Hidráulica',
    description:
      'O grande diferencial de um operador valorizado no mercado: coordenação suave entre lança, braço e caçamba para cavar valas retas e represas com firmeza.',
    techniques: [
      'Patolagem correta (estabilizadores traseiros) para nivelar e proteger o chassi',
      'Movimentos combinados (lança + braço + caçamba) sem trancos hidráulicos',
      'Abertura de valas e fundações com alinhamento, esquadro e profundidade',
      'Descarga lateral segura preservando as bordas contra desmoronamento',
    ],
  },
  {
    id: 'campo',
    num: '04',
    shortTitle: '4x4, Lagos & Manobra',
    title: 'Terrenos Irregulares, Escavação de Lagos & Estacionamento',
    tag: 'Prática Real de Campo',
    description:
      'Enfrente situações reais de obras urbanas e propriedades rurais com total controle de estabilidade, tração 4x4 e finalização segura.',
    techniques: [
      'Condução em aclives, declives e barro usando tração 4x4 e marchas',
      'Controle de estabilidade lateral e frontal para evitar tombamento',
      'Noções práticas de escavação de açudes, taludes e limpeza de lama',
      'Trava de transporte da lança e procedimento de estacionamento seguro',
    ],
  },
];

export const TrainingSection: React.FC = () => {
  const [activeModId, setActiveModId] = useState(TRAINING_MODULES[0].id);
  const activeMod =
    TRAINING_MODULES.find((m) => m.id === activeModId) ?? TRAINING_MODULES[0];

  return (
    <section
      id="curso"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-academy-cyber text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-solar-400/15 border border-solar-400/30 font-mono text-[11px] uppercase tracking-[0.2em] text-solar-300">
              <GraduationCap className="w-4 h-4" />
              Academia Prática Boaventura 105
            </span>
            <h2 className="mt-4 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.06]">
              Treinamento{' '}
              <span className="text-gradient-solar">100% prático</span> de operador de
              retroescavadeira
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-slate-300 leading-relaxed">
            A construção civil e o agronegócio procuram operadores que realmente sabem produzir na
            máquina. Aqui você treina direto nos comandos da{' '}
            <strong className="text-white">CAT 416E em Itaberaba - BA</strong>, com técnicas reais
            de campo.
          </p>
        </div>

        {/* Value Highlights Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-12">
          <div className="glass-dark rounded-2xl p-4">
            <Gauge className="w-5 h-5 text-solar-400 mb-2" />
            <p className="font-display font-bold text-sm sm:text-base text-white">100% Prático</p>
            <p className="text-xs text-slate-400 mt-0.5">Mão nas alavancas desde o 1º minuto</p>
          </div>
          <div className="glass-dark rounded-2xl p-4">
            <Clock className="w-5 h-5 text-solar-400 mb-2" />
            <p className="font-display font-bold text-sm sm:text-base text-white">40 min / aula</p>
            <p className="text-xs text-slate-400 mt-0.5">Tempo líquido operando sem fila</p>
          </div>
          <div className="glass-dark rounded-2xl p-4">
            <ShieldCheck className="w-5 h-5 text-solar-400 mb-2" />
            <p className="font-display font-bold text-sm sm:text-base text-white">Técnica Real</p>
            <p className="text-xs text-slate-400 mt-0.5">Valas, nivelamento, carga e NR-11</p>
          </div>
          <div className="glass-dark rounded-2xl p-4">
            <MapPin className="w-5 h-5 text-solar-400 mb-2" />
            <p className="font-display font-bold text-sm sm:text-base text-white">Itaberaba - BA</p>
            <p className="text-xs text-slate-400 mt-0.5">Horários flexíveis pelo WhatsApp</p>
          </div>
        </div>

        {/* Interactive 4-Module Technical Curriculum */}
        <div className="glass-dark rounded-[28px] p-5 sm:p-8 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-solar-400">
                // O que você vai dominar na máquina
              </span>
              <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-white">
                Trilha Técnica de Operação Profissional
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <Wrench className="w-3.5 h-3.5 text-solar-400" />
              Toque nos módulos para explorar
            </span>
          </div>

          {/* Module Selector Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6">
            {TRAINING_MODULES.map((mod) => {
              const selected = mod.id === activeMod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModId(mod.id)}
                  className={`p-3.5 rounded-2xl text-left transition-all border ${
                    selected
                      ? 'bg-solar-400 text-carbon-950 border-solar-400 shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                      : 'bg-white/[0.03] text-slate-300 border-white/10 hover:bg-white/[0.07]'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest ${
                      selected ? 'text-carbon-950/75 font-bold' : 'text-solar-400'
                    }`}
                  >
                    Módulo {mod.num}
                  </span>
                  <div className="font-display font-bold text-sm mt-1">{mod.shortTitle}</div>
                </button>
              );
            })}
          </div>

          {/* Active Module Detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMod.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid lg:grid-cols-12 gap-6 items-center p-5 sm:p-6 rounded-2xl bg-carbon-950/70 border border-white/10"
            >
              <div className="lg:col-span-5">
                <span className="inline-block px-2.5 py-1 rounded-md bg-solar-400/15 text-solar-300 font-mono text-[10px] uppercase tracking-wider">
                  {activeMod.tag}
                </span>
                <h4 className="mt-3 font-display font-bold text-xl sm:text-2xl text-white leading-snug">
                  {activeMod.title}
                </h4>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {activeMod.description}
                </p>
              </div>
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                {activeMod.techniques.map((tech) => (
                  <div
                    key={tech}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-start gap-2.5"
                  >
                    <Check className="w-4 h-4 text-solar-400 mt-0.5 flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-slate-200 leading-snug">{tech}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pricing Plans + Real Machine */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Aula Avulsa */}
          <div className="lg:col-span-4 rounded-3xl p-7 bg-carbon-900 border border-white/10 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Treino Avulso
              </span>
              <h3 className="mt-1.5 font-display font-bold text-2xl text-white">Aula Prática</h3>
              <p className="text-xs text-slate-400 mt-1">
                Perfeita para experimentar os comandos ou aprimorar uma técnica específica.
              </p>

              <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-1.5">
                <span className="font-mono text-sm text-slate-400">R$</span>
                <span className="font-display font-bold text-5xl text-white">150</span>
                <span className="font-mono text-xs text-slate-400">/ 40 min</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-solar-400 flex-shrink-0" />
                  <span>40 minutos operando a CAT 416E real</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-solar-400 flex-shrink-0" />
                  <span>Instrutor exclusivo acompanhando na cabine</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-solar-400 flex-shrink-0" />
                  <span>Agendamento em Itaberaba - BA</span>
                </li>
              </ul>
            </div>

            <a
              href={getWhatsAppUrl(
                'Olá Vinicius! Quero agendar uma Aula Prática Avulsa de Retroescavadeira (R$ 150 / 40 min) em Itaberaba.'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/20 hover:bg-white hover:text-carbon-950 text-sm font-semibold transition-colors"
            >
              <span>Agendar Aula Avulsa</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Pacote 400 Minutos */}
          <div className="lg:col-span-4 rounded-3xl p-7 bg-gradient-to-b from-solar-300 via-solar-400 to-solar-500 text-carbon-950 flex flex-col justify-between shadow-[0_20px_50px_-12px_rgba(245,158,11,0.35)]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  Plano Especial
                </span>
                <span className="px-2.5 py-1 rounded-full bg-carbon-950 text-solar-300 font-mono text-[10px] font-semibold uppercase">
                  Economize R$ 500
                </span>
              </div>

              <h3 className="mt-2 font-display font-bold text-2xl text-carbon-950">
                Pacote 400 Minutos
              </h3>
              <p className="text-xs text-carbon-950/80 mt-1 font-medium">
                10 aulas completas para dominar toda a trilha técnica com segurança.
              </p>

              <div className="mt-6 pb-6 border-b border-carbon-950/15">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-sm font-bold">R$</span>
                  <span className="font-display font-bold text-5xl">1.000</span>
                  <span className="font-mono text-xs font-semibold">/ 10 aulas</span>
                </div>
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-carbon-950 text-white text-xs font-mono">
                  <CreditCard className="w-4 h-4 text-solar-400" />
                  <span>Dividimos em até 10x no cartão!</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-sm font-medium text-carbon-950">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  <span>Todos os 4 módulos técnicos práticos inclusos</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  <span>Sai R$ 100 por aula (33% de economia)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 flex-shrink-0" />
                  <span>Evolução completa até operar com autonomia</span>
                </li>
              </ul>
            </div>

            <a
              href={getWhatsAppUrl(
                'Olá Vinicius! Quero garantir o Pacote Especial de 400 minutos (R$ 1.000 em até 10x no cartão) do Curso Prático de Retroescavadeira!'
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl bg-carbon-950 hover:bg-carbon-800 text-white text-sm font-bold transition-colors"
            >
              <span>Garantir Pacote 400 Minutos</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Machine Photo */}
          <div className="lg:col-span-4 rounded-3xl overflow-hidden relative min-h-[320px] border border-white/10">
            <img
              src="./images/cat-416e-profile.jpg"
              alt="Retroescavadeira CAT 416E Boaventura 105 utilizada no curso prático"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-solar-400">
                Máquina Real de Treino
              </span>
              <p className="mt-1 font-display font-bold text-xl text-white">
                Saia preparado para o mercado de obras e agronegócio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
