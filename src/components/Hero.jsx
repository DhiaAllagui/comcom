import React, { useEffect, useState, Suspense, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { quickStats, clientLogos, achievementTicker } from '../data/agencyData';
import { ArrowRight, Lock } from 'lucide-react';
import { useReveal, useCountUp } from '../hooks/useReveal';
import KineticHeadline from './KineticHeadline';
import comcomLogo from '../images/comcomadjutlogo.png';

// Code-split: three.js + @react-three/fiber pull in ~900kb, so the shader
// gradient loads as its own chunk instead of blocking the main bundle.
const HeroShaderGradient = lazy(() => import('./HeroShaderGradient'));

function StatItem({ stat }) {
  const { t } = useTranslation();
  const [ref, isVisible] = useReveal(0.25);
  const count = useCountUp(stat.value, isVisible, 1400);

  const valueSuffix = stat.suffixKey ? t(stat.suffixKey, '') : '';
  const label = t(`hero.stats.${stat.key}.label`, stat.label);
  const detail = t(`hero.stats.${stat.key}.detail`, stat.detail);

  return (
    <div ref={ref} className="text-left space-y-1.5 rtl:text-right">
      <div className="font-display font-normal text-2xl sm:text-3xl lg:text-4xl text-accent-strong tracking-tight leading-none">
        <span dir="ltr" className="inline-block">{count}</span>
        {valueSuffix && (
          <span className="text-lg sm:text-xl lg:text-2xl text-ink-primary ms-1.5 font-normal">
            {valueSuffix}
          </span>
        )}
      </div>
      <div className="text-xs font-semibold uppercase tracking-wider text-ink-primary">
        {label}
      </div>
      <div className="text-[11px] font-mono text-ink-tertiary leading-snug">
        {detail}
      </div>
    </div>
  );
}

export default function Hero({ onOpenDataRoom }) {
  const { t } = useTranslation();
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = (e) => setReduceMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const rawTicker = t('hero.ticker', { returnObjects: true });
  const tickerItems = Array.isArray(rawTicker) ? rawTicker : achievementTicker;

  return (
    <section id="holding" className="relative min-h-[100vh] flex flex-col justify-center pt-32 pb-0 overflow-hidden bg-void">

      {/* ── Background Shader Gradient ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-void" style={{ zIndex: -1 }} />

        <div aria-hidden="true" className="absolute inset-0">
          <Suspense fallback={null}>
            <HeroShaderGradient reduceMotion={reduceMotion} />
          </Suspense>
        </div>

        {/* Dark overlay for text legibility over the gradient */}
        <div className="absolute inset-0 bg-void/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void/90" />

        {/* Quick jump to next section */}
        <div className="absolute bottom-6 end-6 z-20 flex items-center gap-2">
          <a
            href="#studios-production"
            className="flex items-center gap-2 px-3 py-2 rounded-sm bg-void/60 backdrop-blur-md border border-border-subtle text-ink-secondary hover:text-ink-primary hover:border-accent/40 text-xs font-mono transition-all group"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="hidden sm:inline">{t('hero.quickJump')}</span>
            <span className="text-accent-strong group-hover:translate-x-0.5 transition-transform">↓</span>
          </a>
        </div>
      </div>

      {/* ── Hero Content ── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 my-auto">

        {/* Brand mark */}
        <img
          src={comcomLogo}
          alt="COMCOM Group"
          loading="eager"
          fetchPriority="high"
          className="mx-auto h-20 sm:h-24 md:h-28 w-auto object-contain mb-8 drop-shadow-[0_8px_32px_rgba(227,26,148,0.25)] animate-fade-up"
        />

        {/* Overline */}
        <p className="eyebrow mb-5 animate-fade-up">
          {t('hero.eyebrow')}
        </p>

        {/* Main Editorial H1 */}
        <KineticHeadline className="mb-4" />

        {/* Core Principle Tagline */}
        <p className="font-mono text-xs sm:text-sm tracking-[0.18em] uppercase text-ink-primary font-medium mb-6 animate-fade-up" style={{ animationDelay: '280ms' }}>
          {t('hero.corePrinciple')}
        </p>

        {/* Sub-headline */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg text-ink-secondary font-normal leading-relaxed mb-9 text-balance animate-fade-up" style={{ animationDelay: '360ms' }}>
          {t('hero.subheadline')}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-14 animate-fade-up" style={{ animationDelay: '420ms' }}>
          <a
            href="#studios-production"
            className="btn-primary w-full sm:w-auto flex items-center justify-center gap-3 uppercase tracking-widest font-mono text-xs !py-3.5 !px-7"
          >
            <span>{t('hero.ctaPrimary')}</span>
            <ArrowRight className="w-4 h-4 rtl-flip" />
          </a>

          <button
            type="button"
            onClick={onOpenDataRoom}
            className="btn-secondary w-full sm:w-auto flex items-center justify-center gap-2.5 uppercase tracking-widest font-mono text-xs !py-3.5 !px-7 group"
          >
            <Lock className="w-3.5 h-3.5 text-accent-strong" />
            <span>{t('hero.ctaSecondary')}</span>
          </button>
        </div>

        {/* Animated Impact Counters (4 KPI Counters) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto pt-8 border-t border-border-subtle">
          {quickStats.map((stat) => (
            <StatItem key={stat.key} stat={stat} />
          ))}
        </div>

      </div>

      {/* Achievement marquee ticker */}
      <div className="relative w-full border-t border-b border-border-subtle bg-surface-base py-4 mt-16 z-10 overflow-hidden">
        <div className="marquee-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-8 sm:gap-12 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-ink-secondary whitespace-nowrap pr-8 sm:pr-12"
            >
              <span className="text-accent-strong">/</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* Partner Track Record bar */}
      <div className="relative w-full border-t border-border-subtle bg-void/60 backdrop-blur-sm py-5 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6 opacity-75">
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-tertiary">
            {t('hero.partnerTrackRecord')}
          </span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-12">
            {clientLogos.map((logo) => (
              <span key={logo} className="font-display font-medium tracking-widest text-xs text-ink-secondary hover:text-ink-primary transition-colors cursor-default">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
