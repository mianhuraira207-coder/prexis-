import React, { useState } from 'react';

type CityView = 'The city' | 'Center' | 'Beach' | 'Hills';

export const CityMapCanvas: React.FC = () => {
  const [activeView, setActiveView] = useState<CityView>('The city');
  const [planMode, setPlanMode] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [videoKey, setVideoKey] = useState(0);

  const handleSelectView = (view: CityView) => {
    setActiveView(view);
    setPlanMode(false);
    if (view === 'The city') {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else if (view === 'Center') {
      setZoom(1.22);
      setPan({ x: 0, y: -2 });
    } else if (view === 'Beach') {
      setZoom(1.18);
      setPan({ x: -4, y: 3 });
    } else if (view === 'Hills') {
      setZoom(1.16);
      setPan({ x: 4, y: -3 });
    }
  };

  return (
    <div className="border border-[#e3e5e6] bg-[#17191a] shadow-sm">
      <div className="relative h-[440px] w-full overflow-hidden sm:h-[540px]">
        <video
          key={videoKey}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-hills.jpg"
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            planMode ? 'contrast-110 saturate-110' : ''
          }`}
          style={{
            transform: `scale(${zoom}) translate(${pan.x}%, ${pan.y}%)`,
          }}
        >
          <source src="/videos/hero-city.mp4" type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

        <div className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-3 font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-white/90 drop-shadow">
          <span>Praxis Sovereign City · {activeView}</span>
          <span className="opacity-60">·</span>
          <span>4K Aerial Concept</span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e3e5e6] bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="City views">
          {(['The city', 'Center', 'Beach', 'Hills'] as CityView[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => handleSelectView(v)}
              className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                activeView === v
                  ? 'bg-[#272c29] text-white'
                  : 'border border-[#e3e5e6] bg-white text-[#17191a] hover:border-[#17191a]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5" aria-label="City video controls">
          <button
            type="button"
            onClick={() => setPlanMode((p) => !p)}
            className={`border px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] cursor-pointer ${
              planMode
                ? 'border-[#17191a] bg-[#17191a] text-white'
                : 'border-[#e3e5e6] text-[#17191a] hover:border-[#17191a]'
            }`}
          >
            Enhance
          </button>
          <button
            type="button"
            onClick={() => setVideoKey((k) => k + 1)}
            className="border border-[#e3e5e6] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#17191a] hover:border-[#17191a] cursor-pointer"
          >
            Replay
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}
            aria-label="Zoom in"
            className="border border-[#e3e5e6] px-2.5 py-1.5 font-mono-chivo text-xs text-[#17191a] hover:border-[#17191a] cursor-pointer"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.1).toFixed(2)))}
            aria-label="Zoom out"
            className="border border-[#e3e5e6] px-2.5 py-1.5 font-mono-chivo text-xs text-[#17191a] hover:border-[#17191a] cursor-pointer"
          >
            −
          </button>
        </div>
      </div>
    </div>
  );
};
