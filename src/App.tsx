import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PraxisProvider } from './context/PraxisContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AgentPage } from './pages/AgentPage';
import { NeighborhoodPage } from './pages/NeighborhoodPage';
import { UruguayPage } from './pages/UruguayPage';
import { PraxisAppPage } from './pages/PraxisAppPage';
import { AuthPage } from './pages/AuthPage';
import { BlogPage } from './pages/BlogPage';
import { AgreementPage } from './pages/AgreementPage';
import { PrexisCountryBookingPage } from './pages/PrexisCountryBookingPage';

gsap.registerPlugin(ScrollTrigger);

const routeTitles: Record<string, string> = {
  '/': 'PRAXIS — World No. 1 Neostate | 0% Tax Elite Paradise, Homes & 7-Star Bookings',
  '/neighborhood': '120-Plot Sovereign Masterplan | Claim +Colonia Land — PRAXIS',
  '/blog': 'PRAXIS Journal | World No. 1 Neostate, +Colonia Estates & 7-Star Living',
  '/uruguay': '+Colonia, Uruguay Charter & 2027 Settlement Timeline — PRAXIS',
  '/agent': 'AI Admissions Agent | Apply for Praxis Citizenship — PRAXIS',
  '/login': 'Create Account or Sign In — PRAXIS (app.prx.city)',
  '/app': 'Praxis Private Member Network (app.prx.city) — PRAXIS',
};

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title =
      routeTitles[pathname] ||
      (pathname.startsWith('/blog/')
        ? 'PRAXIS Journal | Sovereign Living & +Colonia Estates'
        : routeTitles['/']);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
};

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <PraxisProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className="flex min-h-screen flex-col bg-white text-[#17191a]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/agent" element={<AgentPage />} />
              <Route path="/neighborhood" element={<NeighborhoodPage />} />
              <Route path="/uruguay" element={<UruguayPage />} />
              <Route path="/app" element={<PraxisAppPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPage />} />
              <Route path="/agreement" element={<AgreementPage />} />
              <Route path="/reserve" element={<PrexisCountryBookingPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </PraxisProvider>
  );
}

export default App;
