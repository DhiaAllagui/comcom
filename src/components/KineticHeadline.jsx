import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';

export default function KineticHeadline({ className = "" }) {
  const { t } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const lines = [
    { text: t('hero.title.line1'), accent: false },
    { text: t('hero.title.line2'), accent: false },
    { text: t('hero.title.line3'), accent: true },
  ];

  return (
    <div className={`relative select-none pt-4 sm:pt-2 ${className}`}>
      {/* Restrained Ambient Glow matching existing Hero depth */}
      <div className="absolute -inset-x-12 -inset-y-12 -z-10 pointer-events-none flex items-center justify-center overflow-visible">
        <motion.div
          animate={shouldReduceMotion ? {} : {
            scale: [0.94, 1.06, 0.94],
            opacity: [0.22, 0.38, 0.22],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="w-[360px] sm:w-[580px] h-[200px] bg-gradient-to-r from-accent/25 via-accent-dim/30 to-accent/20 blur-3xl rounded-full"
        />
      </div>

      <h1 className="font-display font-medium tracking-[-0.025em] text-4xl sm:text-6xl md:text-7xl lg:text-[78px] xl:text-[84px] text-ink-primary max-w-5xl mx-auto leading-[1.08] sm:leading-[1.04] mb-5">
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden pb-1.5">
            <motion.span
              initial={shouldReduceMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={shouldReduceMotion ? { duration: 0 } : {
                duration: 0.7,
                delay: idx * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block ${
                line.accent
                  ? 'text-accent-strong'
                  : 'text-ink-primary'
              }`}
            >
              {line.text}
            </motion.span>
          </span>
        ))}
      </h1>
    </div>
  );
}
