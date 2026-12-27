import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Scale, FileText, Download, Lock } from 'lucide-react';

export const AgreementPage: React.FC = () => {
  const downloadAgreementPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1100;
    canvas.height = 1400;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1100, 1400);
    ctx.strokeStyle = '#17191a';
    ctx.lineWidth = 3;
    ctx.strokeRect(40, 40, 1020, 1320);
    ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, 996, 1296);

    ctx.fillStyle = '#17191a';
    ctx.font = '28px Georgia, serif';
    ctx.fillText('PRAXIS · +COLONIA CHARTER & ESCROW AGREEMENT', 88, 122, 920);

    ctx.fillStyle = '#383b3d';
    ctx.font = '14px monospace';
    ctx.fillText('REF: PRX-CHARTER-2027-COL  |  COLONIA DEL SACRAMENTO 70000, URUGUAY', 88, 158, 920);

    ctx.strokeStyle = '#dedfe0';
    ctx.beginPath();
    ctx.moveTo(88, 195);
    ctx.lineTo(1012, 195);
    ctx.stroke();

    const clauses = [
      ['1. ESCROW & DEPOSIT PROTECTION', 'All priority lock deposits remitted via Binance Pay (ID: 1296270793) or USDT Wallet are held in dedicated escrow and credited 100% toward the final purchase agreement.'],
      ['2. PROPERTY DEED & +COLONIA PARTNERSHIP', 'Residential plots, built houses, and apartments inside +Colonia are governed by formal private development agreements and registered under Uruguayan civil property law.'],
      ['3. IMMIGRATION & NATIONAL LAW', 'Praxis is a private membership network. Relocating residents qualify for Uruguayan temporary or permanent residency through Uruguay’s national immigration framework.'],
      ['4. ISSUANCE OF OFFICIAL CREDENTIALS', 'Upon verified settlement, Praxis issues an Official Reservation Receipt (PRX-REC) and Sovereign Buyer Card (PRX-77) recorded in the Praxis Registry.'],
    ];

    clauses.forEach(([title, body], idx) => {
      const y = 250 + idx * 210;
      ctx.fillStyle = '#17191a';
      ctx.font = '20px sans-serif';
      ctx.fillText(title, 88, y);

      ctx.fillStyle = '#383b3d';
      ctx.font = '22px Georgia, serif';
      const words = body.split(' ');
      let line = '';
      let lineY = y + 38;
      words.forEach((w) => {
        const test = line + w + ' ';
        if (ctx.measureText(test).width > 910) {
          ctx.fillText(line, 88, lineY);
          line = w + ' ';
          lineY += 32;
        } else {
          line = test;
        }
      });
      ctx.fillText(line, 88, lineY);
    });

    ctx.strokeStyle = '#dedfe0';
    ctx.beginPath();
    ctx.moveTo(88, 1135);
    ctx.lineTo(1012, 1135);
    ctx.stroke();

    ctx.fillStyle = '#17191a';
    ctx.font = '16px sans-serif';
    ctx.fillText('AUTHORIZED REGISTRY & REGISTERED OFFICE', 88, 1175);

    ctx.fillStyle = '#383b3d';
    ctx.font = '15px monospace';
    ctx.fillText('Praxis Society Holdings · Rambla Costanera, +Colonia, Colonia del Sacramento 70000, Uruguay', 88, 1210, 920);
    ctx.fillText('Concierge: concierge@praxisnation.com  |  Official Binance Pay ID: 1296270793', 88, 1240, 920);

    ctx.fillStyle = '#17191a';
    ctx.font = '14px monospace';
    ctx.fillText('ISSUED & VERIFIED BY PRAXIS REGISTRY · WORLD NO. 1 NEOSTATE', 88, 1300, 920);

    const link = document.createElement('a');
    link.download = 'praxis-charter-escrow-agreement.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="bg-[#fafbfb] px-[4.5%] py-16 text-[#17191a]">
      <div className="mx-auto max-w-4xl border border-[#dedfe0] bg-white p-8 sm:p-12 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#dedfe0] pb-6">
          <div>
            <div className="eyebrow">OFFICIAL REGISTRY DOCUMENT · PRX-CHARTER-2027-COL</div>
            <h1 className="mt-2 font-serif-garamond text-4xl text-[#17191a]">
              Praxis &amp; +Colonia Charter, Escrow &amp; Residency Agreement
            </h1>
          </div>
          <button
            type="button"
            onClick={downloadAgreementPng}
            className="inline-flex items-center gap-2 bg-[#17191a] px-5 py-3 font-mono-chivo text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#000000] cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Download Official Agreement</span>
          </button>
        </div>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[#272c29]">
          <div className="flex gap-4">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#17191a]" />
            <div>
              <h2 className="font-sans-futura text-xs uppercase tracking-[0.18em] text-[#17191a]">
                1. 100% Escrow-Protected Priority Hold
              </h2>
              <p className="mt-2">
                Every reservation deposit remitted via Official Binance Pay (ID: <span className="font-mono-chivo">1296270793</span>) or USDT Wallet is logged in the Praxis Registry and credited 100% toward your final closing price.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Scale className="mt-1 h-5 w-5 shrink-0 text-[#17191a]" />
            <div>
              <h2 className="font-sans-futura text-xs uppercase tracking-[0.18em] text-[#17191a]">
                2. +Colonia Property Deeds &amp; Uruguayan Law
              </h2>
              <p className="mt-2">
                Praxis operates as a private membership network in preliminary partnership with +Colonia outside Colonia del Sacramento, Uruguay. All land plots, built houses, and apartments are governed by Uruguayan civil property law, and relocating residents apply for Uruguayan temporary or permanent residency through Uruguay&apos;s national immigration system.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <FileText className="mt-1 h-5 w-5 shrink-0 text-[#17191a]" />
            <div>
              <h2 className="font-sans-futura text-xs uppercase tracking-[0.18em] text-[#17191a]">
                3. Official Receipt &amp; Buyer Card Issuance
              </h2>
              <p className="mt-2">
                Upon submitting your reservation, the system immediately issues a verifiable Official Receipt (<span className="font-mono-chivo">PRX-REC</span>) and Sovereign Buyer Card (<span className="font-mono-chivo">PRX-77</span>) for your records.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#dedfe0] pt-6">
          <span className="flex items-center gap-2 font-mono-chivo text-[11px] text-[#565b5e]">
            <Lock className="h-3.5 w-3.5 text-emerald-700" />
            Rambla Costanera, +Colonia, Uruguay · concierge@praxisnation.com
          </span>
          <Link
            to="/neighborhood"
            className="bg-[#17191a] px-6 py-3 font-mono-chivo text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#000000]"
          >
            Proceed to 120-Plot Masterplan →
          </Link>
        </div>
      </div>
    </div>
  );
};
