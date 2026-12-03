import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS, getWhatsAppUrl } from '../data/business';

const SERVICE_OPTIONS = [
  'Terraplanagem (Corte, Aterro e Platôs)',
  'Escavação de Lago ou Represa',
  'Desassoreamento / Retirada de Lama e Barro',
  'Compra de Areia, Brita ou Pedrisco',
  'Locação de Retroescavadeira / Caçamba',
  'Curso Prático de Retroescavadeira (Itaberaba)',
];

export const ContactFooter: React.FC = () => {
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [location, setLocation] = useState('Itaberaba - BA');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá Vinicius (Boaventura 105)! Meu nome é *${name || 'Cliente'}*.\n\n*Serviço:* ${service}\n*Local:* ${location}\n*Detalhes:* ${details || 'Gostaria de um orçamento.'}`;
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <footer
      id="contato"
      className="pt-20 pb-28 lg:pb-14 px-4 sm:px-6 lg:px-8 bg-white border-t border-carbon-950/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-start pb-16">
          {/* Left Contact */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-solar-600">
              Atendimento Direto
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-carbon-950 leading-[1.06]">
              Pronto para iniciar sua{' '}
              <span className="text-solar-600">obra ou treinamento</span>?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Fale direto com <strong className="text-carbon-950">{BUSINESS.director}</strong> para
              avaliação de terreno, limpeza de represas, entrega de materiais ou matrícula no curso
              prático.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={getWhatsAppUrl('Olá Vinicius! Quero falar com a Boaventura 105.')}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-carbon-950 hover:bg-solar-500 text-white transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <MessageCircle className="w-5 h-5" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider opacity-75">
                      WhatsApp Principal
                    </span>
                    <span className="font-mono text-base font-semibold">
                      {BUSINESS.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={`tel:+${BUSINESS.phoneSecondaryRaw}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-porcelain-100 border border-carbon-950/[0.08] hover:border-carbon-950/25 transition-colors"
              >
                <Phone className="w-4 h-4 text-solar-600" />
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Telefone Alternativo
                  </span>
                  <span className="font-mono text-sm font-semibold text-carbon-950">
                    {BUSINESS.phoneSecondary}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-porcelain-100 border border-carbon-950/[0.08] hover:border-carbon-950/25 transition-colors"
              >
                <Mail className="w-4 h-4 text-solar-600 flex-shrink-0" />
                <span className="font-mono text-xs sm:text-sm text-slate-700 break-all">
                  {BUSINESS.email}
                </span>
              </a>

              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-porcelain-100 border border-carbon-950/[0.08]">
                <MapPin className="w-4 h-4 text-solar-600 flex-shrink-0" />
                <span className="font-mono text-xs sm:text-sm text-slate-700">
                  {BUSINESS.city} — {BUSINESS.state} e região
                </span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-[28px] p-6 sm:p-9 bg-porcelain-100 border border-carbon-950/[0.08]"
          >
            <h3 className="font-display font-bold text-2xl text-carbon-950">Orçamento Expresso</h3>
            <p className="text-sm text-slate-600 mt-1 mb-6">
              Envie os detalhes e continuamos o atendimento direto no WhatsApp.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-carbon-950/12 text-sm text-carbon-950 placeholder:text-slate-400 focus:outline-none focus:border-carbon-950"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                  Local da Obra
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Itaberaba - BA"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-carbon-950/12 text-sm text-carbon-950 placeholder:text-slate-400 focus:outline-none focus:border-carbon-950"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                Serviço Desejado
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white border border-carbon-950/12 text-sm text-carbon-950 focus:outline-none focus:border-carbon-950"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                Detalhes
              </label>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Descreva o terreno, lago/represa, material ou horário desejado para as aulas..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-carbon-950/12 text-sm text-carbon-950 placeholder:text-slate-400 focus:outline-none focus:border-carbon-950 resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-carbon-950 hover:bg-solar-500 text-white text-sm font-semibold transition-colors"
            >
              <span>Enviar Pedido no WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Bottom Legal */}
        <div className="pt-8 lg:pr-40 border-t border-carbon-950/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <BrandLogo tone="dark" showTagline />
          <p className="font-mono text-xs text-slate-500 text-center md:text-right">
            © {new Date().getFullYear()} {BUSINESS.name} • {BUSINESS.city}, {BUSINESS.state}.
          </p>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Button (hidden on mobile because MobileDock handles it cleanly) */}
      <a
        href={getWhatsAppUrl('Olá Vinicius! Vim pelo site da Boaventura 105.')}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Boaventura 105"
        className="hidden lg:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 px-5 py-3.5 rounded-full bg-carbon-950 hover:bg-solar-500 text-white text-xs font-semibold shadow-[0_14px_34px_rgba(9,11,16,0.32)] transition-all"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </footer>
  );
};
