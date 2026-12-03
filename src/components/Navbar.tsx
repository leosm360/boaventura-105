import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS, getWhatsAppUrl } from '../data/business';

const NAV_LINKS = [
  { label: 'Simulador 3D', href: '#topo' },
  { label: 'Terraplanagem', href: '#terraplanagem' },
  { label: 'Lagos & Represas', href: '#lagos' },
  { label: 'Materiais', href: '#materiais' },
  { label: 'Curso Prático', href: '#curso' },
  { label: 'Obras', href: '#galeria' },
];

interface NavbarProps {
  onNavigate?: (href: string, label: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    if (onNavigate) {
      e.preventDefault();
      setMobileOpen(false);
      onNavigate(href, label);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`pointer-events-auto mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-light shadow-[0_10px_36px_rgba(13,16,23,0.1)] py-2 px-4 sm:px-6'
            : 'bg-white/85 backdrop-blur-md border border-carbon-950/[0.08] py-2.5 px-4 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#topo"
            onClick={(e) => handleLinkClick(e, '#topo', 'Início • 3D')}
            aria-label="Boaventura 105"
            className="flex-shrink-0"
          >
            <BrandLogo tone="dark" size="sm" />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href, link.label)}
                className="whitespace-nowrap px-3.5 py-2 text-[13px] font-medium text-slate-700 hover:text-carbon-950 transition-colors rounded-xl hover:bg-carbon-950/[0.05]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-2.5 flex-shrink-0">
            <a
              href={getWhatsAppUrl('Olá Vinicius! Vim pelo site da Boaventura 105 e quero solicitar um orçamento.')}
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-carbon-950 hover:bg-solar-500 text-white text-[13px] font-medium transition-colors"
            >
              <span>Orçamento</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-carbon-950/10 text-carbon-950"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="pt-3 pb-2 mt-3 border-t border-carbon-950/10 grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.label)}
                    className="px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 bg-porcelain-100 hover:bg-porcelain-200"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contato"
                  onClick={(e) => handleLinkClick(e, '#contato', 'Contato')}
                  className="col-span-2 mt-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-carbon-950 text-white text-xs font-medium"
                >
                  <span>Falar com {BUSINESS.director}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};
