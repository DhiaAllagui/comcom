import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AudienceRouter from './components/AudienceRouter';
import Services from './components/Services';
import Ventures from './components/Ventures';
import TunisiaLab from './components/TunisiaLab';
import Portfolio from './components/Portfolio';
import About from './components/About';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HourglassSpinner from './components/HourglassSpinner';
import InvestorDataRoom from './components/InvestorDataRoom';
import { agencyInfo } from './data/agencyData';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [removed, setRemoved] = useState(false);
  const [dataRoomOpen, setDataRoomOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [prefilledBrief, setPrefilledBrief] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    const removeTimer = setTimeout(() => {
      setRemoved(true);
    }, 1900);

    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, []);

  const handleRequestDocument = (docTitle, reference) => {
    setSelectedDepartment('Group Headquarters');
    setPrefilledBrief(`Investor Data Room Request: Please send the official verified PDF copy of ${docTitle} (${reference}).`);
  };

  return (
    <div className="min-h-screen bg-void text-ink-primary selection:bg-accent selection:text-white relative">
      {/* ── Brand Preloader with Animated Hourglass ── */}
      {!removed && (
        <div
          className={`fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center transition-all duration-700 ${
            loading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none scale-95'
          }`}
          aria-hidden={!loading}
        >
          <div className="flex flex-col items-center gap-6">
            <img
              src="/comcomadjutlogo.png"
              alt="COMCOM Group"
              className="h-24 sm:h-28 w-auto object-contain"
            />
            <HourglassSpinner size={40} color="#E31A94" glow={true} />
            <div className="text-center space-y-1.5 animate-pulse">
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent-strong font-semibold">
                Delaware Holding · Creative & Impact Powerhouse
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header Navigation (5-Pillar + Trilingual EN/FR/AR) */}
      <Navbar onOpenDataRoom={() => setDataRoomOpen(true)} />

      {/* Main Agency & Conglomerate Architecture */}
      <main>
        {/* 1. HERO: Creative & Impact Powerhouse + Animated Impact Counters */}
        <Hero onOpenDataRoom={() => setDataRoomOpen(true)} />

        {/* 2. AUDIENCE ROUTING: 3 Clear Pathways */}
        <AudienceRouter
          onSelectInquiry={(dept) => setSelectedDepartment(dept)}
          onOpenDataRoom={() => setDataRoomOpen(true)}
        />

        {/* 3. STUDIOS & PRODUCTION: Tri-Engine Model + 8 Core Divisions */}
        <Services />

        {/* 4. LIVE EXPERIENCES & EXPOS: Flagship 2026-2027 Projects & Legacy Portfolio */}
        <Portfolio />

        {/* 5. THE GROUP: Global Architecture & Verified Legal Entities */}
        <About onOpenDataRoom={() => setDataRoomOpen(true)} />

        {/* 6. MEDIA, INFLUENCE & VENTURES: 5 Labels, 4 Digital Magazines & 4 Original Podcasts */}
        <Ventures />

        {/* 7. TUNISIA: The Creative, Technical & R&D Lab */}
        <TunisiaLab />

        {/* 8. CONTACT & INVESTOR PORTAL */}
        <ContactSection
          selectedDepartment={selectedDepartment}
          prefilledBrief={prefilledBrief}
          onOpenDataRoom={() => setDataRoomOpen(true)}
        />
      </main>

      {/* 9. Global Footprint 5-Hub Pillars & Unified Footer */}
      <Footer onOpenDataRoom={() => setDataRoomOpen(true)} />

      {/* Gated Investor & Institutional Data Room Modal */}
      <InvestorDataRoom
        isOpen={dataRoomOpen}
        onClose={() => setDataRoomOpen(false)}
        onRequestDocument={handleRequestDocument}
      />

      {/* Scroll to Top */}
      <ScrollToTop />

      {/* Direct WhatsApp Action Button */}
      <aside aria-label="Direct contact" className="fixed bottom-6 right-6 z-40">
        <a
          href={agencyInfo.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-2xl hover:scale-105 transition-all"
          aria-label="Direct WhatsApp Production Line"
        >
          <MessageCircle className="w-4 h-4 fill-white/20" />
          <span className="hidden sm:inline font-mono">WhatsApp Desk</span>
        </a>
      </aside>
    </div>
  );
}
