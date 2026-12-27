import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface TimelinePhase {
  id: string;
  date: string;
  title: string;
  status: string;
  summary: string;
  details: string[];
  image: string;
}

const phases: TimelinePhase[] = [
  {
    id: 'phase-0',
    date: 'ACTIVE · PRELIMINARY AGREEMENT',
    title: '+Colonia Development Partnership',
    status: 'Charter Executed',
    summary:
      'Rather than attempting to carve out an autonomous zone from scratch, Praxis signed a preliminary agreement with the developers of +Colonia—a private urban project outside Colonia del Sacramento.',
    details: [
      'Direct integration with +Colonia master-planned utilities, fiber, and ferry links to Buenos Aires',
      'Architectural guidelines honoring Italian Rationalist proportions, stone, and coastal walkability',
      'Coordinated fellowship and early-resident housing allocation',
    ],
    image: '/images/res-aerial.jpg',
  },
  {
    id: 'phase-1',
    date: 'MID-2027 · FIRST WAVE',
    title: 'Early Residents & Fellows Apartments',
    status: 'Scheduled',
    summary:
      'Early Praxis residents and fellows are scheduled to move into existing +Colonia apartments in mid-2027, establishing the initial physical core of salons, coworking ateliers, and civic programming.',
    details: [
      'Priority allocation for Steel Visa / Citizen tier members',
      'Shared Agora hall, research studios, and waterfront dining spaces',
      'Uruguayan temporary or permanent residency required for all relocating residents',
    ],
    image: '/images/colonia-nyt-1.jpg',
  },
  {
    id: 'phase-2',
    date: 'LATE 2027 · DEDICATED DISTRICT',
    title: 'Praxis Neighborhood Land Purchases',
    status: 'Design & Allocation',
    summary:
      'Formal land purchases for a dedicated Praxis neighborhood inside +Colonia are slated to begin in late 2027, enabling bespoke limestone courtyard villas and colonnade townhouses.',
    details: [
      'Plot reservations previewed via the Interactive Neighborhood Builder',
      'Neighbor cluster invitations for founders, researchers, and families',
      'Locally compliant property deeds under Uruguayan civil law',
    ],
    image: '/images/residence-coastal.jpg',
  },
];

export const UruguayPage: React.FC = () => {
  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('phase-1');
  const activePhase = phases.find((p) => p.id === selectedPhaseId) || phases[0];

  return (
    <div className="bg-white text-[#17191a]">
      <section className="relative overflow-hidden border-b border-[#dedfe0] bg-[#fafbfb] px-[4.5%] py-20">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        >
          <source src="/videos/hero-city.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10">
          <div className="eyebrow">PRAXIS I · /uruguay</div>
        <h1 className="section-heading mt-3 max-w-4xl text-4xl sm:text-5xl">
          +COLONIA, URUGUAY: PHYSICAL SETTLEMENT &amp; LEGAL CHARTER.
        </h1>
        <p className="mt-5 max-w-2xl font-serif-garamond text-2xl leading-snug text-[#17191a]">
          Located across the Río de la Plata from Buenos Aires outside historic Colonia del Sacramento, +Colonia serves as the first physical anchor for Praxis.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/neighborhood"
            className="inline-flex items-center gap-2 bg-[#17191a] px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#383b3d]"
          >
            <span>Open Neighborhood Builder</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/agent"
            className="border border-[#17191a] bg-white/80 px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#17191a] hover:bg-[#17191a] hover:text-white"
          >
            Apply for Residency Track
          </Link>
        </div>
        </div>
      </section>

      <section className="border-b border-[#dedfe0] bg-white px-[4.5%] py-20">
        <div className="eyebrow">DEVELOPMENT PHASES</div>
        <h2 className="section-heading mt-2 text-3xl">INTERACTIVE SETTLEMENT TIMELINE</h2>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {phases.map((phase) => {
            const isSelected = phase.id === selectedPhaseId;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setSelectedPhaseId(phase.id)}
                className={`border p-6 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#17191a] bg-[#fafbfb]'
                    : 'border-[#dedfe0] bg-white hover:border-[#777a7c]'
                }`}
              >
                <div className="font-mono-chivo text-[10px] uppercase tracking-[0.16em] text-[#777a7c]">
                  {phase.date}
                </div>
                <h3 className="mt-2 font-serif-garamond text-2xl text-[#17191a]">
                  {phase.title}
                </h3>
                <div className="mt-2 font-mono-chivo text-[11px] text-[#565b5e]">
                  Status: {phase.status}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 border border-[#dedfe0] bg-[#fafbfb] p-6 lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-6">
            <img
              src={activePhase.image}
              alt={activePhase.title}
              className="h-80 w-full border border-[#dedfe0] object-cover"
            />
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="eyebrow">{activePhase.status}</div>
              <h3 className="mt-2 font-serif-garamond text-3xl text-[#17191a]">
                {activePhase.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#565b5e]">
                {activePhase.summary}
              </p>

              <ul className="mt-6 space-y-3">
                {activePhase.details.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#17191a]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#17191a]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#dedfe0] pt-5">
              <Link
                to="/neighborhood"
                className="text-link font-mono-chivo text-xs uppercase tracking-widest text-[#17191a]"
              >
                Preview Plots in Neighborhood Builder →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fafbfb] px-[4.5%] py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="border border-[#dedfe0] bg-white p-8">
            <div className="eyebrow">PARTNERSHIP MODEL</div>
            <h3 className="mt-3 font-serif-garamond text-3xl text-[#17191a]">
              Private +Colonia Collaboration
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#565b5e]">
              Praxis signed a preliminary agreement with the developers of +Colonia rather than attempting to build an autonomous zone from scratch—leveraging existing Uruguayan urban entitlements, waterfront infrastructure, and ferry proximity to Buenos Aires.
            </p>
          </div>

          <div className="border border-[#dedfe0] bg-white p-8">
            <div className="eyebrow">LEGAL REALITY</div>
            <h3 className="mt-3 font-serif-garamond text-3xl text-[#17191a]">
              Uruguayan Residency Required
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#565b5e]">
              Uruguayan law does not grant Praxis independent governance, sovereign citizenship, or tax-free zone authority over residents. Foreigners relocating to +Colonia must apply for Uruguayan temporary or permanent residency (typically requiring proof of steady income or local investment) through Uruguay’s national immigration system.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
