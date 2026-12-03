import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Truck } from 'lucide-react';
import { MATERIALS, getWhatsAppUrl } from '../data/business';

export const MaterialsSection: React.FC = () => {
  return (
    <section
      id="materiais"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-materials-studio text-carbon-950"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-solar-600">
              <Truck className="w-4 h-4" />
              Venda &amp; Entrega em Caçamba
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.08]">
              Areia, Brita, Pedrisco &amp;{' '}
              <span className="text-solar-600">Agregados</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Fornecimento direto de agregados minerais selecionados com entrega rápida em caminhão
            caçamba na sua obra ou fazenda em Itaberaba e região.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MATERIALS.map((mat, index) => (
            <motion.article
              key={mat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl p-5 sm:p-6 bg-white border border-carbon-950/[0.08] shadow-[0_8px_30px_-14px_rgba(13,16,23,0.1)] hover:shadow-[0_18px_40px_-14px_rgba(13,16,23,0.18)] flex flex-col justify-between transition-all"
            >
              <div>
                <div
                  className="h-28 rounded-2xl mb-5 relative overflow-hidden border border-carbon-950/[0.06]"
                  style={{
                    background: `radial-gradient(circle at 28% 28%, ${mat.colorHex}, ${mat.secondaryHex})`,
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-25 mix-blend-overlay"
                    style={{
                      backgroundImage:
                        'radial-gradient(#000 0.8px, transparent 0.8px), radial-gradient(#fff 0.6px, transparent 0.6px)',
                      backgroundSize: '12px 12px',
                      backgroundPosition: '0 0, 6px 6px',
                    }}
                  />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm font-mono text-[10px] font-medium uppercase tracking-wider text-carbon-950">
                    {mat.granulometry}
                  </span>
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  {mat.category}
                </span>
                <h3 className="mt-1 font-display font-bold text-xl text-carbon-950">{mat.name}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{mat.description}</p>

                <ul className="mt-4 pt-4 border-t border-carbon-950/[0.07] space-y-1.5">
                  {mat.uses.map((u) => (
                    <li key={u} className="text-xs text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-solar-500 flex-shrink-0" />
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  `Olá Vinicius! Gostaria de consultar o valor com entrega em caçamba para *${mat.name}*.`
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-between pt-4 border-t border-carbon-950/[0.08] text-sm font-semibold text-carbon-950 group-hover:text-solar-600 transition-colors"
              >
                <span>Pedir entrega</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
