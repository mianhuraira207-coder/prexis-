import React, { useState } from 'react';

export const SteelVisaCard: React.FC = () => {
  const [flipped, setFlipped] = useState(false);
  const [enlarged, setEnlarged] = useState(false);
  const [tilt, setTilt] = useState({ x: 8, y: -12 });

  return (
    <div className="flex flex-col items-center">
      <div
        className={`perspective-1000 transition-transform duration-300 ${
          enlarged ? 'scale-110 my-4' : ''
        }`}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
          setTilt({ x: ny, y: nx });
        }}
        onMouseLeave={() => setTilt({ x: 8, y: -12 })}
      >
        <div
          className="preserve-3d relative h-[220px] w-[350px] sm:h-[245px] sm:w-[390px] transition-transform duration-500"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (flipped ? 180 : 0)}deg)`,
          }}
        >
          {/* Front: Brushed Steel Visa with Radial Sunburst */}
          <div
            className="backface-hidden absolute inset-0 overflow-hidden border border-[#b8bcbe] p-6 shadow-xl"
            style={{
              background:
                'repeating-conic-gradient(from 0deg at 50% 50%, #e4e6e7 0deg, #cfd3d5 4deg, #eceeef 8deg, #c6cacd 12deg)',
            }}
          >
            <div className="flex h-full flex-col justify-between text-[#17191a]">
              <div className="flex items-start justify-between">
                <span className="font-sans-futura text-[10px] uppercase tracking-[0.26em]">
                  PRAXIS STEEL VISA
                </span>
                <span className="font-serif-garamond text-xl">X</span>
              </div>

              <div className="flex items-center justify-center">
                <div className="h-14 w-14 rounded-full border border-[#17191a]/35 flex items-center justify-center">
                  <span className="font-serif-garamond text-2xl text-[#17191a]">X</span>
                </div>
              </div>

              <div className="flex items-end justify-between font-mono-chivo text-[10px] uppercase tracking-[0.18em] text-[#383b3d]">
                <span>CITIZEN CREDENTIAL</span>
                <span>PRX · 0001</span>
              </div>
            </div>
          </div>

          {/* Back */}
          <div
            className="backface-hidden absolute inset-0 overflow-hidden border border-[#b8bcbe] p-6 shadow-xl"
            style={{
              transform: 'rotateY(180deg)',
              background: 'linear-gradient(135deg, #d7dbdd 0%, #eff1f2 50%, #c8ccce 100%)',
            }}
          >
            <div className="flex h-full flex-col justify-between text-[#17191a]">
              <div className="h-7 w-full bg-[#17191a]" />
              <div className="font-serif-garamond text-sm italic text-[#383b3d]">
                “Creating new cultural, economic, and governance systems for the future of human civilization.”
              </div>
              <div className="flex justify-between font-mono-chivo text-[9px] uppercase tracking-widest text-[#565b5e]">
                <span>app.prx.city</span>
                <span>STEEL TIER</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="border border-[#dedfe0] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#17191a] hover:border-[#17191a] cursor-pointer"
        >
          Flip
        </button>
        <button
          type="button"
          onClick={() => {
            setFlipped(false);
            setEnlarged(false);
            setTilt({ x: 8, y: -12 });
          }}
          className="border border-[#dedfe0] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#17191a] hover:border-[#17191a] cursor-pointer"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={() => setEnlarged((e) => !e)}
          className="border border-[#dedfe0] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#17191a] hover:border-[#17191a] cursor-pointer"
        >
          {enlarged ? 'Normal' : 'Enlarge'}
        </button>
      </div>
      <p className="mt-3 text-[12px] text-[#777a7c]">
        Praxis Steel Visa. Included with Steel membership.
      </p>
    </div>
  );
};
