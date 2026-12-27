import React, { useState, useMemo } from 'react';
import { Download, UserPlus, Check, Copy, Compass, Wallet, ShieldCheck, Lock } from 'lucide-react';
import { usePraxis, type PlotSelection } from '../context/PraxisContext';
import { BinanceBookingModal } from '../components/BinanceBookingModal';

interface PlotItem {
  id: string;
  sectorKey: 'A' | 'B' | 'C' | 'D';
  sector: string;
  col: number;
  row: number;
  status: 'available' | 'reserved';
  reservedBy?: string;
  sqm: number;
  priceUsd: number;
}

const claimedNames = [
  'E. Vance',
  'M. Thorne',
  'A. Chen',
  'S. Lindqvist',
  'C. Vonnegut',
  'M. Alvarez',
  'Fellowship House',
  'K. Takahashi',
  'R. Sterling',
  'N. Rostova',
  'D. Mercer',
  'L. Laurent',
];

const build120Plots = (): PlotItem[] => {
  const sectors: { key: 'A' | 'B' | 'C' | 'D'; name: string; baseSqm: number; basePrice: number }[] = [
    { key: 'A', name: 'Waterfront Promenade', baseSqm: 440, basePrice: 390000 },
    { key: 'B', name: 'Agora Colonnade', baseSqm: 320, basePrice: 285000 },
    { key: 'C', name: 'Cypress Gardens', baseSqm: 510, basePrice: 445000 },
    { key: 'D', name: 'Sovereign Hills', baseSqm: 600, basePrice: 540000 },
  ];

  const all: PlotItem[] = [];
  sectors.forEach((sec, secIdx) => {
    for (let i = 1; i <= 30; i++) {
      const id = `${sec.key}-${String(i).padStart(2, '0')}`;
      const col = (i - 1) % 10;
      const row = Math.floor((i - 1) / 10);
      // Exact 60% booked (72 plots) and 40% available (48 plots), keeping A-04 available
      const isReserved = (i + secIdx * 2) % 5 < 3;
      const sqm = sec.baseSqm + ((i % 4) * 20);
      all.push({
        id,
        sectorKey: sec.key,
        sector: sec.name,
        col,
        row,
        status: isReserved ? 'reserved' : 'available',
        reservedBy: isReserved ? claimedNames[(i + sec.key.charCodeAt(0)) % claimedNames.length] : undefined,
        sqm,
        priceUsd: sec.basePrice + ((i % 4) * 18000),
      });
    }
  });
  return all;
};

const masterplanPlots: PlotItem[] = build120Plots();

const residenceStyles: PlotSelection['residenceStyle'][] = [
  'Limestone Villa',
  'Colonnade Townhouse',
  'Glass Pavilion',
  'Courtyard Atelier',
];

const facadeFinishes: PlotSelection['facadeFinish'][] = [
  'Honed Travertine',
  'Carrara Monochrome',
  'Basalt & Limestone',
];

const courtyardFeatures: PlotSelection['courtyardFeature'][] = [
  'Reflecting Pool',
  'Olive Grove',
  'Sculpture Atrium',
];

export const NeighborhoodPage: React.FC = () => {
  const { plotSelection, updatePlotSelection, bookings } = usePraxis();
  const [sectorFilter, setSectorFilter] = useState<'ALL' | 'A' | 'B' | 'C' | 'D'>('ALL');
  const [inviteEmail, setInviteEmail] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [exported, setExported] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  const visiblePlots = useMemo(
    () =>
      sectorFilter === 'ALL'
        ? masterplanPlots
        : masterplanPlots.filter((p) => p.sectorKey === sectorFilter),
    [sectorFilter]
  );

  const activePlot =
    masterplanPlots.find((p) => p.id === plotSelection.plotId) || masterplanPlots[3];

  const availableCount = masterplanPlots.filter((p) => p.status === 'available').length;
  const claimedCount = masterplanPlots.length - availableCount;

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    if (!plotSelection.invitedNeighbors.includes(inviteEmail.trim())) {
      updatePlotSelection({
        invitedNeighbors: [...plotSelection.invitedNeighbors, inviteEmail.trim()],
      });
    }
    setInviteEmail('');
  };

  const handleCopyInvite = () => {
    const url = `${window.location.origin}/neighborhood?neighborOf=${plotSelection.plotId}`;
    navigator.clipboard?.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleExportImage = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 1200, 720);

    ctx.strokeStyle = '#17191a';
    ctx.lineWidth = 2;
    ctx.strokeRect(32, 32, 1136, 656);

    ctx.fillStyle = '#777a7c';
    ctx.font = '14px monospace';
    ctx.fillText('PRAXIS · +COLONIA 120-PLOT MASTERPLAN · URUGUAY', 72, 92);

    ctx.fillStyle = '#17191a';
    ctx.font = '46px Georgia, serif';
    ctx.fillText(plotSelection.ownerLabel || `Plot ${activePlot.id}`, 72, 154);

    ctx.fillStyle = '#565b5e';
    ctx.font = '18px monospace';
    ctx.fillText(
      `PLOT ${activePlot.id}  |  ${activePlot.sector.toUpperCase()}  |  ${activePlot.sqm} SQM  |  $${activePlot.priceUsd.toLocaleString()}`,
      72,
      195
    );

    ctx.fillStyle = '#fafbfb';
    ctx.fillRect(72, 235, 480, 320);
    ctx.strokeStyle = '#dedfe0';
    ctx.strokeRect(72, 235, 480, 320);

    const specs = [
      ['RESIDENCE TYPOLOGY', plotSelection.residenceStyle],
      ['FACADE MATERIAL', plotSelection.facadeFinish],
      ['COURTYARD FEATURE', plotSelection.courtyardFeature],
      ['ESTIMATED LAND PHASE', 'Late 2027 · +Colonia'],
      ['INVITED NEIGHBORS', `${plotSelection.invitedNeighbors.length} Pending`],
    ];

    specs.forEach(([label, val], idx) => {
      const yPos = 285 + idx * 54;
      ctx.fillStyle = '#777a7c';
      ctx.font = '12px monospace';
      ctx.fillText(label, 98, yPos);
      ctx.fillStyle = '#17191a';
      ctx.font = '20px Georgia, serif';
      ctx.fillText(val, 98, yPos + 24);
    });

    ctx.fillStyle = '#777a7c';
    ctx.font = '13px monospace';
    ctx.fillText('praxisnation.com/neighborhood · 120-Plot Sovereign Masterplan', 72, 635);

    const link = document.createElement('a');
    link.download = `praxis-plot-${activePlot.id}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  return (
    <div className="min-h-[calc(100vh-94px)] bg-[#fafbfb] px-[4.5%] py-14 text-[#17191a]">
      {/* Hookful Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#dedfe0] pb-8 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="eyebrow">
            WORLD NO. 1 NEOSTATE · 120 SOVEREIGN COASTAL PLOTS (+COLONIA, URUGUAY)
          </div>
          <h1 className="section-heading mt-2 text-3xl sm:text-5xl">
            CLAIM YOUR LAND BEFORE PHASE I SELLS OUT.
          </h1>
          <p className="mt-4 font-serif-garamond text-2xl leading-snug text-[#565b5e]">
            Own an elite oceanfront or Agora parcel in a peaceful environment protected by 24/7 high security. Lock any available plot out of 120 parcels in seconds via encrypted Binance Pay.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 font-mono-chivo text-[11px] uppercase tracking-wider text-[#17191a]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              {availableCount} Available / {claimedCount} Claimed (120 Total)
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              Encrypted Deed Reservation · Binance Pay
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="inline-flex items-center gap-2.5 bg-[#17191a] px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-white shadow-md hover:bg-[#000000] cursor-pointer"
          >
            <Wallet className="h-4 w-4 text-[#F0B90B]" />
            <span>Lock Plot {activePlot.id} (Binance Pay) →</span>
          </button>
          <button
            type="button"
            onClick={handleExportImage}
            className="inline-flex items-center gap-2.5 border border-[#17191a] bg-white px-5 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#17191a] hover:bg-[#17191a] hover:text-white cursor-pointer"
          >
            {exported ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
            <span>{exported ? 'Exported PNG' : 'Export PNG'}</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* 120-Plot Interactive Masterplan */}
        <div className="border border-[#dedfe0] bg-white p-6 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {[
                { key: 'ALL', label: 'All 120 Plots' },
                { key: 'A', label: 'Waterfront (30)' },
                { key: 'B', label: 'Agora (30)' },
                { key: 'C', label: 'Cypress (30)' },
                { key: 'D', label: 'Hills (30)' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setSectorFilter(tab.key as typeof sectorFilter)}
                  className={`border px-3 py-1.5 font-mono-chivo text-[10px] uppercase tracking-wider cursor-pointer ${
                    sectorFilter === tab.key
                      ? 'border-[#17191a] bg-[#17191a] text-white'
                      : 'border-[#dedfe0] bg-[#fafbfb] text-[#565b5e] hover:border-[#17191a]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 font-mono-chivo text-[10px] uppercase tracking-wider text-[#565b5e]">
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 bg-[#17191a]" />
                Selected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 border border-[#17191a] bg-white" />
                Available
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 border border-[#dedfe0] bg-[#f1f2f3]" />
                Claimed
              </span>
            </div>
          </div>

          <div className="border border-[#dedfe0] bg-[#fafaf8] p-4">
            <div className="mb-3 border-b border-[#dedfe0] bg-[#f1f3f4] py-2 text-center font-mono-chivo text-[10px] uppercase tracking-[0.28em] text-[#777a7c]">
              RÍO DE LA PLATA · WATERFRONT PROMENADE · 120-PLOT MASTERPLAN
            </div>

            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {visiblePlots.map((plot) => {
                const isSelected = plot.id === plotSelection.plotId;
                const isReserved = plot.status === 'reserved' && !isSelected;

                return (
                  <button
                    key={plot.id}
                    type="button"
                    disabled={isReserved}
                    onClick={() => updatePlotSelection({ plotId: plot.id })}
                    title={
                      isReserved
                        ? `${plot.id} · Claimed by ${plot.reservedBy}`
                        : `${plot.id} · ${plot.sector} · ${plot.sqm} m² · $${plot.priceUsd.toLocaleString()}`
                    }
                    className={`flex flex-col items-center justify-center border py-2.5 px-1 transition-all ${
                      isSelected
                        ? 'border-[#17191a] bg-[#17191a] text-white shadow-sm cursor-pointer'
                        : isReserved
                        ? 'border-[#dedfe0] bg-[#f1f2f3] text-[#929597] cursor-not-allowed'
                        : 'border-[#777a7c]/50 bg-white text-[#17191a] hover:border-[#17191a] hover:bg-[#fafbfb] cursor-pointer'
                    }`}
                  >
                    <span className="font-mono-chivo text-[11px] font-semibold">{plot.id}</span>
                    <span className="font-mono-chivo text-[9px] opacity-75">
                      {isReserved ? 'Claimed' : `${plot.sqm}m²`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#565b5e]">
            <div className="flex items-center gap-2 font-mono-chivo">
              <Compass className="h-4 w-4 text-[#17191a]" />
              <span>
                Selected: <strong className="text-[#17191a]">{activePlot.id}</strong> ({activePlot.sector} · {activePlot.sqm} m² · ${activePlot.priceUsd.toLocaleString()})
              </span>
            </div>
            <span className="font-mono-chivo text-[11px] text-[#777a7c]">
              Dedicated Land Purchases Slated Late 2027
            </span>
          </div>
        </div>

        {/* Customization & Booking Sidebar */}
        <div className="space-y-6 lg:col-span-4">
          <div className="border border-[#dedfe0] bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#dedfe0] pb-3">
              <span className="eyebrow">Customize Plot {activePlot.id}</span>
              <span className="font-mono-chivo text-xs font-semibold text-[#17191a]">
                ${activePlot.priceUsd.toLocaleString()}
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Residence Name
                </label>
                <input
                  type="text"
                  value={plotSelection.ownerLabel}
                  onChange={(e) => updatePlotSelection({ ownerLabel: e.target.value })}
                  className="mt-1.5 w-full border border-[#dedfe0] bg-[#fafbfb] px-3.5 py-2 text-sm text-[#17191a] focus:border-[#17191a] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Architectural Typology
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {residenceStyles.map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => updatePlotSelection({ residenceStyle: style })}
                      className={`border px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                        plotSelection.residenceStyle === style
                          ? 'border-[#17191a] bg-[#17191a] text-white'
                          : 'border-[#dedfe0] bg-white text-[#565b5e] hover:border-[#17191a]'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Stone Facade Finish
                </label>
                <select
                  value={plotSelection.facadeFinish}
                  onChange={(e) =>
                    updatePlotSelection({
                      facadeFinish: e.target.value as PlotSelection['facadeFinish'],
                    })
                  }
                  className="mt-1.5 w-full border border-[#dedfe0] bg-[#fafbfb] px-3.5 py-2 text-sm text-[#17191a] focus:border-[#17191a] focus:outline-none"
                >
                  {facadeFinishes.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono-chivo text-[10px] uppercase tracking-widest text-[#777a7c]">
                  Courtyard Feature
                </label>
                <select
                  value={plotSelection.courtyardFeature}
                  onChange={(e) =>
                    updatePlotSelection({
                      courtyardFeature: e.target.value as PlotSelection['courtyardFeature'],
                    })
                  }
                  className="mt-1.5 w-full border border-[#dedfe0] bg-[#fafbfb] px-3.5 py-2 text-sm text-[#17191a] focus:border-[#17191a] focus:outline-none"
                >
                  {courtyardFeatures.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="mt-2 flex w-full items-center justify-center gap-2 bg-[#17191a] py-3.5 font-mono-chivo text-[11px] uppercase tracking-[0.16em] text-white hover:bg-[#000000] cursor-pointer"
              >
                <Wallet className="h-4 w-4 text-[#F0B90B]" />
                <span>Reserve Plot {activePlot.id} Now →</span>
              </button>
            </div>
          </div>

          <div className="border border-[#dedfe0] bg-white p-6">
            <div className="flex items-center gap-2 eyebrow">
              <UserPlus className="h-3.5 w-3.5" />
              <span>Invite Neighbors</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#565b5e]">
              Invite friends or co-founders to claim adjacent plots in {activePlot.sector}.
            </p>

            <form onSubmit={handleInvite} className="mt-4 flex gap-2">
              <input
                type="text"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                placeholder="friend@prx.city"
                className="flex-1 border border-[#dedfe0] bg-[#fafbfb] px-3 py-2 text-xs text-[#17191a] focus:border-[#17191a] focus:outline-none"
              />
              <button
                type="submit"
                className="border border-[#17191a] px-3.5 py-2 font-mono-chivo text-xs uppercase text-[#17191a] hover:bg-[#17191a] hover:text-white cursor-pointer"
              >
                Invite
              </button>
            </form>

            {plotSelection.invitedNeighbors.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {plotSelection.invitedNeighbors.map((n) => (
                  <span
                    key={n}
                    className="border border-[#dedfe0] bg-[#fafbfb] px-2.5 py-1 font-mono-chivo text-[10px] text-[#565b5e]"
                  >
                    {n}
                  </span>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleCopyInvite}
              className="mt-4 flex w-full items-center justify-center gap-2 border border-[#dedfe0] py-2 font-mono-chivo text-[11px] uppercase tracking-wider text-[#17191a] hover:border-[#17191a] cursor-pointer"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedLink ? 'Invite Link Copied' : 'Copy Neighbor Invite Link'}</span>
            </button>
          </div>

          {bookings.length > 0 && (
            <div className="border border-[#dedfe0] bg-white p-6">
              <div className="eyebrow">Your Plot Reservations</div>
              <div className="mt-3 space-y-2.5">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="border border-[#dedfe0] bg-[#fafbfb] p-3 font-mono-chivo text-[11px]"
                  >
                    <div className="flex justify-between text-[#17191a]">
                      <span>Plot {b.plotId} ({b.amountUsdt.toLocaleString()} USDT)</span>
                      <span>{b.status}</span>
                    </div>
                    <div className="mt-1 text-[10px] text-[#777a7c]">
                      {b.paymentMethod} · Ref: {b.binanceTxId}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <BinanceBookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        plotId={activePlot.id}
        sector={activePlot.sector}
        sqm={activePlot.sqm}
      />
    </div>
  );
};
