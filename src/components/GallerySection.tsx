import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/business';

export const GallerySection: React.FC = () => {
  const [activeImg, setActiveImg] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <section id="galeria" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-porcelain-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-solar-600">
              Portfólio em Campo
            </span>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-carbon-950">
              Frota &amp; Obras <span className="text-solar-600">Reais</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-slate-600">
            Operações executadas em Itaberaba e região — escavação de represas, abertura de platôs e
            movimentação pesada de terra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, index) => {
            const spanClass =
              index === 0
                ? 'md:col-span-7 h-64 sm:h-96'
                : index === 1
                ? 'md:col-span-5 h-64 sm:h-96'
                : 'md:col-span-4 h-60 sm:h-72';

            return (
              <motion.button
                key={item.src}
                type="button"
                onClick={() => setActiveImg(item)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={`group relative rounded-3xl overflow-hidden text-left border border-carbon-950/10 ${spanClass}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/85 via-carbon-950/15 to-transparent" />

                <div className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-carbon-950 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-solar-400">
                    {item.category}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mt-0.5">{item.title}</h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImg(null)}
            className="fixed inset-0 z-50 bg-carbon-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl overflow-hidden bg-white text-carbon-950 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveImg(null)}
                aria-label="Fechar foto"
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 text-carbon-950 shadow"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={activeImg.src}
                alt={activeImg.title}
                className="w-full max-h-[75vh] object-contain bg-carbon-950"
              />
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-solar-600">
                    {activeImg.category}
                  </span>
                  <h4 className="font-display font-bold text-lg text-carbon-950">
                    {activeImg.title}
                  </h4>
                </div>
                <p className="text-sm text-slate-600 max-w-md">{activeImg.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
