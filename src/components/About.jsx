import React from 'react';
import { useTranslation } from 'react-i18next';
import { globalEntities } from '../data/agencyData';
import { useReveal } from '../hooks/useReveal';
import { ShieldCheck, FileText, ArrowUpRight, Lock, Globe2 } from 'lucide-react';
import bg2 from '../images/bg2.webp';

export default function About({ onOpenDataRoom }) {
  const { t } = useTranslation();
  const [leftRef, leftVisible] = useReveal();
  const [rightRef, rightVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  const pillars = [
    {
      num: '01',
      title: t('about.pillars.p1.title'),
      desc: t('about.pillars.p1.desc')
    },
    {
      num: '02',
      title: t('about.pillars.p2.title'),
      desc: t('about.pillars.p2.desc')
    },
    {
      num: '03',
      title: t('about.pillars.p3.title'),
      desc: t('about.pillars.p3.desc')
    },
  ];

  return (
    <section id="about" className="relative py-28 bg-void border-t border-border-subtle overflow-hidden">
      {/* ── Background Image (bg2) ── */}
      <img
        src={bg2}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-void/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Corporate Narrative */}
          <div ref={leftRef} className={`reveal ${leftVisible ? 'is-visible' : ''} lg:col-span-7 space-y-6`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow">
                {t('about.eyebrow')}
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-accent/15 text-accent-strong border border-accent/30 font-bold uppercase">
                Delaware #10321177 · EIN 98-1880888
              </span>
            </div>

            <h2 className="font-display font-medium text-3xl sm:text-5xl text-ink-primary tracking-tight leading-tight">
              {t('about.title')}
            </h2>

            <p className="text-ink-secondary text-base sm:text-lg leading-relaxed">
              <strong className="text-ink-primary">{t('about.leadBold')}</strong> {t('about.leadRest')}
            </p>

            {/* Strategic Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {pillars.map((p) => (
                <div key={p.num} className="card-surface p-4 space-y-1.5 border border-border-subtle hover:border-accent/30 transition-colors">
                  <div className="font-display font-medium text-sm text-ink-primary flex items-center gap-1.5">
                    <span className="text-accent-strong font-mono">{p.num}</span>
                    <span>{p.title}</span>
                  </div>
                  <p className="text-xs text-ink-tertiary leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Corporate Registrations & Data Room Quick Row */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenDataRoom}
                className="btn-primary flex items-center gap-2 text-xs font-mono tracking-wider uppercase !py-3 !px-5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{t('hero.ctaSecondary')}</span>
                <ArrowUpRight className="w-3.5 h-3.5 rtl-flip" />
              </button>

              <span className="text-xs font-mono text-ink-tertiary flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-accent-strong" />
                {t('about.auditedStanding')}
              </span>
            </div>
          </div>

          {/* Right Column: Holding Certificate Card */}
          <div ref={rightRef} className={`reveal ${rightVisible ? 'is-visible' : ''} lg:col-span-5 space-y-6`} style={{ transitionDelay: '120ms' }}>
            <div className="card-surface p-8 shadow-2xl flex flex-col items-center text-center relative overflow-hidden border border-border-default hover:border-accent/40 transition-colors group">

              {/* Ambient magenta glow */}
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-accent/20 rounded-full blur-3xl pointer-events-none group-hover:bg-accent/35 transition-all" />

              {/* Official Brand Logo Lockup */}
              <div className="w-full max-w-[260px] rounded-sm bg-void/90 border border-border-subtle shadow-inner flex items-center justify-center p-4 mb-6 group-hover:border-accent/40 transition-all">
                <img
                  src="/comcom-brand-lockup-dark.webp"
                  alt="COMCOM Group International Official Emblem"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="font-display font-medium text-xl text-ink-primary mb-1">
                COMCOM GROUP LLC
              </div>

              <div className="eyebrow mb-4 flex items-center gap-2">
                <span>{t('about.delawareHolding')}</span>
              </div>

              {/* Verified Legal Registry Box */}
              <div className="w-full bg-void/80 border border-border-subtle rounded-sm p-4 text-left font-mono text-xs space-y-2 mb-6 rtl:text-right">
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
                  <span className="text-ink-tertiary">{t('about.jurisdiction')}</span>
                  <span className="text-ink-primary font-semibold">{t('about.delawareUSA')}</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
                  <span className="text-ink-tertiary">{t('about.fileNumber')}</span>
                  <span className="text-accent-strong font-bold">#10321177 · Sept 4, 2025</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
                  <span className="text-ink-tertiary">{t('about.taxId')}</span>
                  <span className="text-ink-primary">98-1880888</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
                  <span className="text-ink-tertiary">{t('about.uaeHub')}</span>
                  <span className="text-ink-primary">ComCom FZC #5643 (to Jan 2027)</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-1.5">
                  <span className="text-ink-tertiary">{t('about.tunisiaHub')}</span>
                  <span className="text-ink-primary">Winkom SARL #1275760R</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-ink-tertiary">{t('about.expansionHubs')}</span>
                  <span className="text-ink-primary">{t('about.ksaEuropeStatus')}</span>
                </div>
              </div>

              {/* Action */}
              <div className="w-full pt-4 border-t border-border-subtle flex items-center justify-between text-xs font-mono">
                <span className="text-ink-tertiary flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent-strong" />
                  {t('about.statutoryDocs')}
                </span>
                <button
                  type="button"
                  onClick={onOpenDataRoom}
                  className="text-accent-strong hover:text-ink-primary flex items-center gap-1.5 transition-colors font-medium"
                >
                  <span>{t('navbar.dataRoom')}</span>
                  <span className="rtl-flip">↗</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Global Architecture: 5 Legal & Operational Hubs */}
        <div ref={gridRef} className={`reveal ${gridVisible ? 'is-visible' : ''} space-y-8 pt-6 border-t border-border-subtle`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="eyebrow flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5" />
                {t('about.globalModelEyebrow')}
              </span>
              <h3 className="font-display font-medium text-2xl sm:text-3xl text-ink-primary">
                {t('about.jurisdictionsArchitecture')}
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenDataRoom}
              className="btn-secondary text-xs font-mono uppercase tracking-wider !py-2.5 !px-4 inline-flex items-center gap-2 self-start sm:self-auto"
            >
              <Lock className="w-3.5 h-3.5 text-accent-strong" />
              <span>{t('about.verifyRegistries')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {globalEntities.map((hub) => (
              <div
                key={hub.id}
                className="card-surface p-6 flex flex-col justify-between space-y-4 border border-border-subtle hover:border-accent/40 transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-accent-strong">
                      {t(`data.globalEntities.${hub.id}.region`, hub.region)}
                    </span>
                    <span className="badge-mono text-[9px]">
                      {t(`data.globalEntities.${hub.id}.status`, hub.status)}
                    </span>
                  </div>
                  <h4 className="font-display font-medium text-lg text-ink-primary">
                    {t(`data.globalEntities.${hub.id}.entity`, hub.entity)}
                  </h4>
                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {t(`data.globalEntities.${hub.id}.role`, hub.role)}
                  </p>
                </div>

                <div className="pt-3 border-t border-border-subtle space-y-1 font-mono text-[11px]">
                  <div className="text-ink-primary">
                    {t(`data.globalEntities.${hub.id}.registration`, hub.registration)}
                  </div>
                  <div className="text-ink-tertiary">
                    {t(`data.globalEntities.${hub.id}.address`, hub.address)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
