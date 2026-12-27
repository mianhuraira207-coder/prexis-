import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePraxis } from '../context/PraxisContext';

const WavingPraxisFlag: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;
    const cols = 24;
    const rows = 14;

    const draw = () => {
      t += 0.045;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const v = r / (rows - 1);

          // Traveling cloth wave ripple
          const waveY =
            Math.sin(u * 4.2 - t) * 4.2 * (0.25 + u * 0.75) +
            Math.cos(v * 2.5 - t * 0.8) * 1.1;
          const waveX = Math.cos(u * 3.4 - t) * 1.4 * u;

          const x = 10 + u * (w - 20) + waveX;
          const y = 10 + v * (h - 20) + waveY;

          // Praxis cross + diagonal X emblem inside the stippled field
          const dx = Math.abs(u - 0.5);
          const dy = Math.abs(v - 0.5);
          const isDiagonal = Math.abs(dx - dy) < 0.095;
          const isCross = dx < 0.07 || dy < 0.085;
          const isEmblem = isDiagonal || isCross;

          ctx.beginPath();
          ctx.arc(x, y, isEmblem ? 1.55 : 0.95, 0, Math.PI * 2);
          ctx.fillStyle = isEmblem
            ? 'rgba(15, 17, 18, 0.92)'
            : `rgba(23, 25, 26, ${0.32 + 0.16 * Math.sin(u * 4.2 - t)})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={112}
      height={72}
      className="h-[56px] w-[88px] mix-blend-multiply"
      aria-hidden="true"
    />
  );
};

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const { isAuthenticated, currentUser, signOut } = usePraxis();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const solidBg = !isHome || scrolled || menuOpen;

  return (
    <header
      className={`${
        isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-50 transition-colors duration-300 ${
        solidBg ? 'bg-white border-b border-[#dedfe0]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[94px] w-full items-center justify-between px-[4.5%]">
        {/* Left: Solid Black MENU / CLOSE */}
        <div className="flex w-1/3 items-center">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#000000] transition-opacity hover:opacity-65 cursor-pointer"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>

        {/* Center: Live Waving Stippled Praxis Flag */}
        <div className="flex w-1/3 justify-center">
          <Link to="/" aria-label="Praxis home" className="block">
            <WavingPraxisFlag />
          </Link>
        </div>

        {/* Right: SIGN IN + JOIN PRAXIS */}
        <div className="flex w-1/3 items-center justify-end gap-6">
          {isAuthenticated && currentUser ? (
            <>
              <Link
                to="/app"
                className="hidden sm:inline-block text-[12px] font-medium uppercase tracking-[0.16em] text-[#000000] transition-opacity hover:opacity-65"
              >
                {currentUser.firstName}
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="border border-[#000000] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#000000] transition-colors hover:bg-[#000000] hover:text-white cursor-pointer"
              >
                SIGN OUT
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login?mode=signin"
                className="hidden sm:inline-block text-[12px] font-medium uppercase tracking-[0.16em] text-[#000000] transition-opacity hover:opacity-65"
              >
                SIGN IN
              </Link>
              <Link
                to="/login"
                className="border border-[#000000] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#000000] transition-colors hover:bg-[#000000] hover:text-white"
              >
                JOIN PRAXIS
              </Link>
            </>
          )}
        </div>
      </div>

      {/* 3-Column Full-Width White Dropdown Drawer */}
      {menuOpen && (
        <div className="border-t border-[#dedfe0] bg-white px-[4.5%] py-10 shadow-sm">
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-3.5 text-[14px] text-[#17191a]">
              <Link to="/" className="hover:opacity-60">Home</Link>
              <a href="/#digital-nation" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Neostate</a>
              <Link to="/neighborhood" className="hover:opacity-60">City &amp; Neighborhood Builder</Link>
              <a href="/#governments" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Embassies</a>
              <a href="/#residences" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Residences</a>
              <a href="/#bookings" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Bookings &amp; 7-Star Hotel</a>
            </div>
            <div className="flex flex-col gap-3.5 text-[14px] text-[#17191a]">
              <a href="/#nation" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Superintelligence for collective action</a>
              <a href="/#people" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Life in Praxis</a>
              <a href="/#membership" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Membership</a>
              <a href="/#development" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Development</a>
              <a href="/#governments" onClick={() => setMenuOpen(false)} className="hover:opacity-60">Governments</a>
            </div>
            <div className="flex flex-col gap-3.5 text-[14px] text-[#17191a]">
              <Link to="/uruguay" className="hover:opacity-60">Uruguay (+Colonia Dossier)</Link>
              <Link to="/agent" className="hover:opacity-60">AI Admissions Agent (/agent)</Link>
              <Link to="/app" className="font-medium hover:opacity-60">Praxis App (app.prx.city) →</Link>
              <a href="/#news" onClick={() => setMenuOpen(false)} className="hover:opacity-60">News</a>
              <Link to="/blog" className="hover:opacity-60">Journal &amp; Blog</Link>
              <Link to="/reserve" className="font-medium hover:opacity-60">Prexis Country 24h Booking →</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
