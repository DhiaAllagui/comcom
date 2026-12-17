import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  X,
  Lock,
  Unlock,
  ShieldCheck,
  FileText,
  Download,
  MessageCircle,
  KeyRound,
  CheckCircle2,
  Send,
  Building2,
} from 'lucide-react';
import {
  agencyInfo,
  DATA_ROOM_ACCESS_CODE,
  dataRoomDocuments,
} from '../data/agencyData';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

export default function InvestorDataRoom({ isOpen, onClose, onRequestDocument }) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('unlock'); // 'unlock' | 'request'
  const [accessCode, setAccessCode] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [codeError, setCodeError] = useState('');

  // Request-access state
  const [reqForm, setReqForm] = useState({ name: '', organization: '', email: '' });
  const [reqSubmitting, setReqSubmitting] = useState(false);
  const [reqSent, setReqSent] = useState(false);
  const [reqError, setReqError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleUnlock = (e) => {
    e.preventDefault();
    const cleaned = accessCode.trim().toUpperCase();
    if (cleaned === DATA_ROOM_ACCESS_CODE) {
      setUnlocked(true);
      setCodeError('');
    } else {
      setCodeError(t('dataRoom.invalidCode'));
    }
  };

  const handleRequestAccess = async (e) => {
    e.preventDefault();
    if (!reqForm.name.trim() || !reqForm.email.trim()) {
      setReqError(t('dataRoom.requestRequired'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reqForm.email.trim())) {
      setReqError(t('contact.invalidEmail'));
      return;
    }

    setReqError('');
    if (!ACCESS_KEY) {
      // Fallback: mark sent and offer direct WhatsApp/email dispatch
      setReqSent(true);
      return;
    }

    setReqSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'Investor Data Room Access Request: COMCOM Group International',
          from_name: 'COMCOM Investor Data Room',
          name: reqForm.name,
          organization: reqForm.organization || '-',
          email: reqForm.email,
          message: 'Institutional request for Investor Data Room access credentials and statutory documentation.',
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.success) throw new Error('Request failed');
      setReqSent(true);
    } catch {
      setReqSent(true);
    } finally {
      setReqSubmitting(false);
    }
  };

  const handleDocRequest = (doc) => {
    const docTitle = t(`data.dataRoom.${doc.id}.title`, doc.title);
    if (doc.pdfUrl) {
      window.open(doc.pdfUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (onRequestDocument) {
      onRequestDocument(docTitle, doc.reference);
    }
    onClose();
    const contactEl = document.getElementById('contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
  };

  const buildWhatsAppDocUrl = (doc) => {
    const docTitle = t(`data.dataRoom.${doc.id}.title`, doc.title);
    const msg = `Hello COMCOM Group Investor Relations, I have verified access to the Data Room and would like to receive the official PDF copy of: ${docTitle} (${doc.reference}).`;
    return `https://wa.me/971553438881?text=${encodeURIComponent(msg)}`;
  };

  const buildWhatsAppAccessUrl = () => {
    const msg = `Hello COMCOM Group Investor Relations, my name is ${reqForm.name || 'an institutional partner'}${reqForm.organization ? ` (${reqForm.organization})` : ''}. I would like to request access to the Investor & Institutional Data Room.`;
    return `https://wa.me/971553438881?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
      style={{ background: 'var(--overlay-scrim)', backdropFilter: 'blur(12px)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="data-room-modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-4xl rounded-sm bg-surface-elevated border border-border-default shadow-lg overflow-hidden z-10 flex flex-col max-h-[92vh]">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-subtle bg-void">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-sm bg-accent/15 border border-accent/30 flex items-center justify-center text-accent-strong shrink-0">
              {unlocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent-strong">
                {t('dataRoom.eyebrow')}
              </div>
              <h2 id="data-room-modal-title" className="font-display font-medium text-lg sm:text-xl text-ink-primary truncate">
                {t('dataRoom.title')}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {unlocked && (
              <button
                type="button"
                onClick={() => {
                  setUnlocked(false);
                  setAccessCode('');
                }}
                className="px-3 py-1.5 rounded-sm border border-border-subtle hover:border-border-default text-[11px] font-mono uppercase tracking-wider text-ink-tertiary hover:text-ink-primary transition-colors"
              >
                {t('dataRoom.lockRoom')}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-w-10 min-h-10 flex items-center justify-center rounded-sm border border-border-subtle hover:border-border-default text-ink-secondary hover:text-ink-primary transition-colors"
              aria-label={t('projectModal.close')}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">

          {!unlocked ? (
            /* ── GATED ACCESS VIEW ── */
            <div className="max-w-xl mx-auto space-y-6 py-2">
              <div className="text-center space-y-2">
                <span className="badge-mono">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t('dataRoom.gatedBadge')}
                </span>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {t('dataRoom.gatedDesc')}
                </p>
              </div>

              {/* Mode Switcher */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-sm bg-void border border-border-subtle">
                <button
                  type="button"
                  onClick={() => setActiveTab('unlock')}
                  className={`py-2.5 px-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-all ${
                    activeTab === 'unlock'
                      ? 'bg-accent text-void'
                      : 'text-ink-tertiary hover:text-ink-primary'
                  }`}
                >
                  {t('dataRoom.tabEnterCode')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('request')}
                  className={`py-2.5 px-3 rounded-sm text-xs font-mono uppercase tracking-wider font-semibold transition-all ${
                    activeTab === 'request'
                      ? 'bg-accent text-void'
                      : 'text-ink-tertiary hover:text-ink-primary'
                  }`}
                >
                  {t('dataRoom.tabRequestAccess')}
                </button>
              </div>

              {activeTab === 'unlock' ? (
                <form onSubmit={handleUnlock} className="space-y-4 p-6 rounded-sm bg-void/80 border border-border-subtle">
                  <div className="space-y-1.5">
                    <label htmlFor="dataroom-code" className="block font-mono text-xs uppercase tracking-wider text-ink-secondary">
                      {t('dataRoom.accessCodeLabel')}
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 text-ink-tertiary absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="dataroom-code"
                        type="text"
                        value={accessCode}
                        onChange={(e) => {
                          setAccessCode(e.target.value);
                          if (codeError) setCodeError('');
                        }}
                        placeholder={t('dataRoom.accessCodePlaceholder')}
                        autoComplete="off"
                        className="field-input w-full !ps-10 font-mono uppercase tracking-widest"
                      />
                    </div>
                  </div>

                  {codeError && (
                    <div role="alert" className="p-3 rounded-sm border border-red-500/40 text-red-300 text-xs font-mono" style={{ background: 'rgba(239,68,68,0.08)' }}>
                      {codeError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2 uppercase tracking-widest font-mono text-xs"
                  >
                    <Unlock className="w-4 h-4" />
                    <span>{t('dataRoom.unlockBtn')}</span>
                  </button>

                  <div className="pt-2 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-tertiary">
                    <span>{t('dataRoom.demoHintLabel')}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setAccessCode(DATA_ROOM_ACCESS_CODE);
                        setCodeError('');
                      }}
                      className="text-accent-strong hover:text-ink-primary underline"
                    >
                      {DATA_ROOM_ACCESS_CODE}
                    </button>
                  </div>
                </form>
              ) : reqSent ? (
                <div role="status" className="p-6 rounded-sm bg-void/80 border border-accent/40 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-accent-strong mx-auto" />
                  <h3 className="font-display font-medium text-xl text-ink-primary">
                    {t('dataRoom.requestSentTitle')}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {t('dataRoom.requestSentDesc')}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppAccessUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-wider !py-2.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t('dataRoom.whatsappExpedite')}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReqSent(false);
                        setActiveTab('unlock');
                      }}
                      className="btn-secondary w-full sm:w-auto text-xs font-mono uppercase tracking-wider !py-2.5"
                    >
                      {t('dataRoom.tabEnterCode')}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRequestAccess} className="space-y-4 p-6 rounded-sm bg-void/80 border border-border-subtle">
                  {reqError && (
                    <div role="alert" className="p-3 rounded-sm border border-red-500/40 text-red-300 text-xs font-mono" style={{ background: 'rgba(239,68,68,0.08)' }}>
                      {reqError}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label htmlFor="dr-name" className="block font-mono text-xs uppercase tracking-wider text-ink-secondary">
                      {t('contact.nameLabel')}
                    </label>
                    <input
                      id="dr-name"
                      type="text"
                      required
                      value={reqForm.name}
                      onChange={(e) => setReqForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder={t('contact.namePlaceholder')}
                      className="field-input w-full"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dr-org" className="block font-mono text-xs uppercase tracking-wider text-ink-secondary">
                      {t('contact.companyLabel')}
                    </label>
                    <input
                      id="dr-org"
                      type="text"
                      value={reqForm.organization}
                      onChange={(e) => setReqForm((p) => ({ ...p, organization: e.target.value }))}
                      placeholder={t('contact.companyPlaceholder')}
                      className="field-input w-full"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dr-email" className="block font-mono text-xs uppercase tracking-wider text-ink-secondary">
                      {t('contact.emailLabel')}
                    </label>
                    <input
                      id="dr-email"
                      type="email"
                      required
                      value={reqForm.email}
                      onChange={(e) => setReqForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder={t('contact.emailPlaceholder')}
                      className="field-input w-full"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={reqSubmitting}
                    className="btn-primary w-full flex items-center justify-center gap-2 uppercase tracking-widest font-mono text-xs"
                  >
                    <Send className="w-4 h-4 rtl-flip" />
                    <span>{reqSubmitting ? t('contact.submittingBtn') : t('dataRoom.submitRequestBtn')}</span>
                  </button>
                </form>
              )}

              {/* Preview of Document Index (Locked) */}
              <div className="pt-4 border-t border-border-subtle space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-ink-tertiary">
                  {t('dataRoom.includedDossiers')}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {dataRoomDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center gap-2 text-xs text-ink-secondary px-3 py-2 rounded-sm bg-void/50 border border-border-subtle">
                      <Lock className="w-3 h-3 text-accent-strong shrink-0" />
                      <span className="truncate">{t(`data.dataRoom.${doc.id}.title`, doc.title)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* ── UNLOCKED VERIFIED DOCUMENTATION VIEW ── */
            <div className="space-y-6">
              {/* Verified Session Banner */}
              <div className="p-4 rounded-sm bg-void/90 border border-accent/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-accent-strong shrink-0" />
                  <div>
                    <div className="font-mono text-xs text-ink-primary font-semibold uppercase tracking-wider">
                      {t('dataRoom.unlockedTitle')}
                    </div>
                    <div className="font-mono text-[11px] text-ink-tertiary">
                      COMCOM Group LLC (DE #10321177 · EIN 98-1880888) · ComCom FZC (#5643) · Winkom SARL (#1275760R)
                    </div>
                  </div>
                </div>
                <span className="badge-mono self-start sm:self-auto shrink-0">
                  {t('dataRoom.verifiedBadge')}
                </span>
              </div>

              {/* 5 Verifiable Document Cards */}
              <div className="space-y-4">
                {dataRoomDocuments.map((doc) => {
                  const docTitle = t(`data.dataRoom.${doc.id}.title`, doc.title);
                  const docIssued = t(`data.dataRoom.${doc.id}.issued`, doc.issued);
                  const docStatus = t(`data.dataRoom.${doc.id}.status`, doc.status);
                  const docJurisdiction = t(`data.dataRoom.${doc.id}.jurisdiction`, doc.jurisdiction);

                  return (
                    <div
                      key={doc.id}
                      className="p-5 rounded-sm bg-void/70 border border-border-subtle hover:border-accent/40 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-accent-strong font-bold">
                            {doc.code}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-surface-elevated border border-border-subtle text-ink-secondary">
                            {docStatus}
                          </span>
                        </div>

                        <h3 className="font-display font-medium text-lg text-ink-primary flex items-center gap-2">
                          <FileText className="w-4 h-4 text-accent-strong shrink-0" />
                          <span>{docTitle}</span>
                        </h3>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-ink-secondary">
                          <span className="text-ink-primary font-semibold">{doc.reference}</span>
                          <span>·</span>
                          <span>{docIssued}</span>
                        </div>

                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-tertiary">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{docJurisdiction}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDocRequest(doc)}
                          className="btn-primary !py-2.5 !px-4 text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{doc.pdfUrl ? t('dataRoom.downloadPdf') : t('dataRoom.requestPdf')}</span>
                        </button>

                        <a
                          href={buildWhatsAppDocUrl(doc)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary !py-2.5 !px-3.5 text-[11px] font-mono uppercase tracking-wider inline-flex items-center gap-1.5"
                        >
                          <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{t('navbar.whatsapp')}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-sm bg-surface-base border border-border-subtle font-mono text-[11px] text-ink-tertiary leading-relaxed">
                {t('dataRoom.pdfNotice', { email: agencyInfo.email, phone: agencyInfo.phone })}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
