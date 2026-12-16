import React, { useState, useEffect, useRef } from 'react';
import {
  Truck,
  Moon,
  Sun,
  CalendarCheck,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Scale,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Radar,
  Layers,
  UserCheck,
  FileSpreadsheet,
  Award,
  FileCheck2,
  Pill,
  Factory,
  Cog,
  FlaskConical,
  ShoppingBag,
  Cpu,
  PhoneCall,
  Briefcase,
  MessageCircle,
  Mail,
  Phone,
  Zap,
  Send,
  CheckCircle,
} from 'lucide-react';

type PageId = 'home' | 'about' | 'fleet' | 'industries' | 'network' | 'contact';
type NetworkZone = 'all' | 'south' | 'west' | 'north' | 'east';

interface NavHistoryEntry {
  page: PageId;
  scrollY: number;
}

const VALID_PAGES: PageId[] = ['home', 'about', 'fleet', 'industries', 'network', 'contact'];

const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  about: 'About Us',
  fleet: 'Our Fleet',
  industries: 'Industries We Serve',
  network: 'Our Network',
  contact: 'Contact Us',
};

const IMAGES = {
  heroHighway: {
    primary: '/src/assets/images/hero_freight_highway_1797397012720_2.jpg',
    secondary: '/src/assets/images/hero_freight_highway_1797397012720.jpg',
    fallback:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80',
  },
  container32ft: {
    primary: '/src/assets/images/fleet_container_32ft_1797397014422_2.jpg',
    secondary: '/src/assets/images/fleet_container_32ft_1797397014422.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  },
  lightFeeder: {
    primary: '/src/assets/images/fleet_light_feeder_1797397013760.jpg',
    secondary: '/src/assets/images/fleet_light_feeder_1797397013760_3.jpg',
    fallback:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=80',
  },
  pharmaReefer: {
    primary: '/src/assets/images/fleet_pharma_reefer_1797397011508_2.jpg',
    secondary: '/src/assets/images/fleet_pharma_reefer_1797397011508.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  },
  heavyFlatbed: {
    primary: '/src/assets/images/fleet_heavy_flatbed_1797397012288_2.jpg',
    secondary: '/src/assets/images/fleet_heavy_flatbed_1797397012288.jpg',
    fallback:
      'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1000&q=80',
  },
};

function FleetPhoto({
  sources,
  alt,
  className,
  eager = false,
}: {
  sources: { primary: string; secondary: string; fallback: string };
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const src = step === 0 ? sources.primary : step === 1 ? sources.secondary : sources.fallback;

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => {
        if (step === 0) setStep(1);
        else if (step === 1) setStep(2);
      }}
    />
  );
}

function IndiaNetworkMapSVG({ variant = 'home' }: { variant?: 'home' | 'network' }) {
  const gradId = `indiaMapFill-${variant}`;
  return (
    <svg
      viewBox="0 0 680 720"
      className={`w-full h-auto ${variant === 'home' ? 'max-h-[470px]' : 'max-h-[540px]'}`}
      role="img"
      aria-label="Complete Map of India showing Pan-India Road Connectivity"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.24" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.24" />
        </linearGradient>
      </defs>

      {/* Latitude / Longitude Grid */}
      <g stroke="#94A3B8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="4 4">
        <line x1="40" y1="140" x2="640" y2="140" />
        <line x1="40" y1="280" x2="640" y2="280" />
        <line x1="40" y1="420" x2="640" y2="420" />
        <line x1="40" y1="560" x2="640" y2="560" />
        <line x1="200" y1="20" x2="200" y2="700" />
        <line x1="400" y1="20" x2="400" y2="700" />
      </g>

      {/* Complete India Silhouette */}
      <path
        d="M 225 32 L 258 26 L 295 36 L 325 56 L 315 84 L 292 104 L 306 126 L 332 142 L 352 164 L 378 182 L 415 194 L 456 202 L 494 205 L 516 196 L 522 184 L 548 176 L 584 166 L 622 174 L 642 192 L 630 218 L 614 236 L 604 264 L 592 292 L 574 294 L 566 266 L 552 276 L 542 252 L 516 244 L 498 228 L 484 242 L 492 272 L 474 298 L 444 316 L 424 344 L 392 372 L 356 404 L 328 438 L 304 476 L 288 518 L 274 564 L 258 608 L 242 648 L 228 666 L 214 644 L 196 604 L 178 556 L 162 504 L 148 452 L 138 402 L 132 356 L 114 344 L 84 348 L 62 332 L 74 310 L 56 294 L 78 278 L 112 278 L 122 254 L 106 232 L 132 204 L 164 176 L 184 148 L 194 122 L 182 96 L 196 72 L 208 48 Z"
        fill={`url(#${gradId})`}
        stroke="#F97316"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Islands */}
      <g fill="#F97316" opacity="0.85">
        <circle cx="132" cy="592" r="3" />
        <circle cx="138" cy="612" r="2.5" />
        <circle cx="134" cy="630" r="3" />
        <ellipse cx="556" cy="545" rx="3.5" ry="18" />
        <ellipse cx="558" cy="575" rx="3" ry="12" />
        <ellipse cx="566" cy="625" rx="3" ry="11" />
        <ellipse cx="572" cy="650" rx="3.5" ry="14" />
      </g>

      {/* Highway Corridors */}
      <g stroke="#F97316" strokeWidth="2" fill="none" opacity="0.9">
        <path d="M 244 76 L 242 182 L 246 312 L 254 426 L 232 542 L 228 656" />
        <path d="M 242 182 L 172 248 L 138 386 L 214 536 L 266 544" />
        <path d="M 242 182 L 342 224 L 468 292 L 552 224" />
        <path d="M 138 386 L 282 344 L 468 292" strokeDasharray="5 4" />
        <path d="M 124 294 L 254 426 L 348 412" strokeDasharray="5 4" />
      </g>

      {/* Hub Markers */}
      <g fontFamily="Inter, sans-serif" fontSize="11" fontWeight="700">
        <circle cx="244" cy="76" r="4.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="254" y="80" fill="currentColor">
          Jammu &amp; Kashmir
        </text>

        <circle cx="242" cy="118" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="252" y="122" fill="currentColor">
          Baddi / Himachal
        </text>

        <circle cx="242" cy="182" r="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
        <text x="253" y="185" fill="currentColor">
          Delhi NCR
        </text>

        {variant === 'network' && (
          <>
            <circle cx="172" cy="248" r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="118" y="244" fill="currentColor">
              Jaipur
            </text>
          </>
        )}

        <circle cx="124" cy="294" r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="62" y="274" fill="currentColor">
          Ahmedabad
        </text>

        <circle cx="138" cy="386" r="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
        <text x="56" y="390" fill="currentColor">
          Mumbai / Pune
        </text>

        <circle cx="208" cy="316" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="217" y="319" fill="currentColor">
          Indore
        </text>

        <circle cx="282" cy="344" r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="291" y="348" fill="currentColor">
          Nagpur
        </text>

        {variant === 'network' && (
          <>
            <circle cx="342" cy="224" r="5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="351" y="228" fill="currentColor">
              Lucknow
            </text>
          </>
        )}

        <circle cx="468" cy="292" r="6" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
        <text x="415" y="282" fill="currentColor">
          Kolkata
        </text>

        <circle cx="552" cy="224" r="5.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="515" y="212" fill="currentColor">
          {variant === 'network' ? 'Guwahati (NE)' : 'Guwahati'}
        </text>

        <circle cx="254" cy="426" r="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
        <text x="265" y="430" fill="currentColor">
          Hyderabad
        </text>

        {variant === 'network' && (
          <>
            <circle cx="348" cy="412" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="358" y="416" fill="currentColor">
              Vizag
            </text>
          </>
        )}

        <circle cx="214" cy="536" r="6.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
        <text x="142" y="534" fill="currentColor">
          Bangalore
        </text>

        <circle cx="266" cy="544" r="5.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="1.5" />
        <text x="275" y="548" fill="currentColor">
          Chennai
        </text>

        {variant === 'network' && (
          <>
            <circle cx="204" cy="612" r="4.5" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.5" />
            <text x="146" y="616" fill="currentColor">
              Kochi
            </text>
          </>
        )}
      </g>
    </svg>
  );
}

export default function App() {
  const [currentActivePage, setCurrentActivePage] = useState<PageId>('home');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [chosenFleetPreset, setChosenFleetPreset] = useState(
    '6ft – 14ft LCV / Mini Truck (0 – 5 Tons)'
  );
  const [selectedFleetBanner, setSelectedFleetBanner] = useState<string | null>(null);
  const [networkZone, setNetworkZone] = useState<NetworkZone>('all');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  // Enquiry Form State
  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [industrySelect, setIndustrySelect] = useState('Pharmaceuticals & Healthcare');
  const [pickupCity, setPickupCity] = useState('');
  const [dropCity, setDropCity] = useState('');
  const [fleetTypeSelect, setFleetTypeSelect] = useState(
    '6ft – 14ft LCV / Mini Truck (0 – 5 Tons)'
  );
  const [cargoNotes, setCargoNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<{
    refId: string;
    name: string;
    company: string;
    fleetType: string;
    pickup: string;
    drop: string;
  } | null>(null);

  const navHistoryRef = useRef<NavHistoryEntry[]>([]);
  const clientNameInputRef = useRef<HTMLInputElement | null>(null);

  // Theme Initialization
  useEffect(() => {
    try {
      const saved = localStorage.getItem('sankalp-theme');
      if (saved === 'dark') {
        setTheme('dark');
        document.documentElement.classList.add('dark');
      } else {
        setTheme('light');
        document.documentElement.classList.remove('dark');
      }
    } catch {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('sankalp-theme', nextTheme);
    } catch {
      // ignore storage errors
    }
  };

  // Scroll listener for Back-to-Top button (throttled with requestAnimationFrame + passive)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 360);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync URL Hash on Load / Hash Change
  useEffect(() => {
    const syncFromHash = () => {
      const hashPage = window.location.hash.replace('#', '').toLowerCase() as PageId;
      if (VALID_PAGES.includes(hashPage)) {
        setCurrentActivePage(hashPage);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const scrollToElement = (elementId: string, pageForOffset: PageId) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    const yOffset = pageForOffset !== 'home' ? -135 : -96;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  };

  const navigateTo = (
    pageName: PageId,
    targetSectionId: string | null = null,
    presetFleetValue: string | null = null,
    focusForm = false,
    isBackAction = false
  ) => {
    const targetPage: PageId = VALID_PAGES.includes(pageName) ? pageName : 'home';

    if (!isBackAction && (targetPage !== currentActivePage || targetSectionId)) {
      navHistoryRef.current.push({
        page: currentActivePage,
        scrollY: window.scrollY,
      });
    }

    setCurrentActivePage(targetPage);
    setMobileMenuOpen(false);

    if (window.location.hash !== '#' + targetPage) {
      try {
        window.history.replaceState(null, '', '#' + targetPage);
      } catch {
        // ignore history errors
      }
    }

    if (presetFleetValue) {
      setFleetTypeSelect(presetFleetValue);
      setSelectedFleetBanner(presetFleetValue);
      setSubmittedRef(null);
    } else if (targetPage === 'contact' && !focusForm) {
      setSelectedFleetBanner(null);
    }

    if (!isBackAction) {
      if (targetSectionId) {
        setTimeout(() => {
          scrollToElement(targetSectionId, targetPage);
          if (focusForm && clientNameInputRef.current) {
            clientNameInputRef.current.focus({ preventScroll: true });
          }
        }, 70);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const goBack = () => {
    if (navHistoryRef.current.length > 0) {
      const prev = navHistoryRef.current.pop()!;
      navigateTo(prev.page, null, null, false, true);
      setTimeout(() => {
        window.scrollTo({ top: prev.scrollY || 0, behavior: 'smooth' });
      }, 60);
    } else {
      navigateTo('home', null, null, false, true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = 'SF-' + Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef({
      refId,
      name: clientName.trim(),
      company: companyName.trim(),
      fleetType: fleetTypeSelect,
      pickup: pickupCity.trim(),
      drop: dropCity.trim(),
    });
    setSelectedFleetBanner(null);
  };

  const resetQuoteForm = () => {
    setClientName('');
    setCompanyName('');
    setPhoneNumber('');
    setPickupCity('');
    setDropCity('');
    setCargoNotes('');
    setSubmittedRef(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#090E1A] dark:text-slate-100 antialiased selection:bg-orange-500 selection:text-white overflow-x-hidden transition-colors duration-300 pt-20">
      {/* ===================================================================== */}
      {/* 1. FIXED HEADER NAVIGATION (NO PHONE NUMBERS, THEME TOGGLE, 6 PAGES) */}
      {/* ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/90 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 text-left group focus:outline-none"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white block leading-none">
                  SANKALP <span className="text-orange-500">FREIGHTWAYS</span>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Pan-India Road Logistics
                </span>
              </div>
            </button>

            {/* Center 6 Navigation Tabs */}
            <nav
              className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-[#090E1A]/90 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800"
              aria-label="Primary Navigation"
            >
              {VALID_PAGES.map((pageId) => {
                const isActive = currentActivePage === pageId;
                return (
                  <button
                    key={pageId}
                    type="button"
                    onClick={() => navigateTo(pageId)}
                    className={
                      isActive
                        ? 'px-2.5 lg:px-3.5 py-2 rounded-lg text-xs font-bold bg-orange-500 text-white shadow-md transition-all'
                        : 'px-2.5 lg:px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#1E293B] transition-all'
                    }
                  >
                    {PAGE_LABELS[pageId]}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls: Theme Toggle + CTA Button ("Book a Fleet") + Mobile Menu */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle Light or Dark Theme"
                title="Switch Light / Dark Theme"
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#1E293B] dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 transition-all"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/25 transition-all"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Fleet</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className="md:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-[#1E293B] text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu (All 6 Pages) */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#172033] border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-5 space-y-2">
            {VALID_PAGES.map((pageId) => {
              const isActive = currentActivePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => navigateTo(pageId)}
                  className={
                    isActive
                      ? 'w-full text-left block px-4 py-3 rounded-xl text-sm font-bold bg-orange-500/15 text-orange-600 dark:text-orange-400 border border-orange-500/30'
                      : 'w-full text-left block px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1E293B]'
                  }
                >
                  {PAGE_LABELS[pageId]}
                </button>
              );
            })}
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                className="w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-4 py-3.5 rounded-xl shadow-md"
              >
                Book a Fleet Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* FIXED SECONDARY BACK BAR (Always visible below navbar on secondary pages) */}
      {currentActivePage !== 'home' && (
        <div className="fixed top-20 left-0 right-0 z-40 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-md shadow-orange-500/20 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="hidden sm:inline">Current Page:</span>
              <span className="font-bold text-slate-900 dark:text-white">
                {PAGE_LABELS[currentActivePage]}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MAIN CONTENT AREA (6 SEPARATE DEDICATED PAGE VIEWS)                   */}
      {/* ===================================================================== */}
      <main className={`flex-1 ${currentActivePage !== 'home' ? 'pt-12' : ''}`}>
        {/* =================================================================== */}
        {/* PAGE 1: HOME                                                        */}
        {/* =================================================================== */}
        {currentActivePage === 'home' && (
          <section className="block">
            {/* Hero Section */}
            <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800/80">
              <div className="absolute -top-28 -right-28 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-10 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 relative z-10">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left Hero Copy */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1E293B]/90 border border-slate-200 dark:border-slate-700/80 text-xs font-semibold text-orange-600 dark:text-orange-400 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>All-India Road Access • Manufacturing &amp; Pharma Specialists</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl lg:text-[3.3rem] font-extrabold text-slate-900 dark:text-white leading-[1.12] tracking-tight">
                      Dedicated Road Fleets for{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                        Manufacturing &amp; Pharma
                      </span>{' '}
                      Across India.
                    </h1>

                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                      With{' '}
                      <strong className="text-slate-900 dark:text-white">
                        8 years of road logistics expertise
                      </strong>{' '}
                      and{' '}
                      <strong className="text-slate-900 dark:text-white">
                        1,400+ existing clients
                      </strong>
                      , we deploy{' '}
                      <strong className="text-slate-900 dark:text-white">
                        6ft to 32ft &amp; 48ft trucks
                      </strong>{' '}
                      carrying{' '}
                      <strong className="text-slate-900 dark:text-white">0 to 70 tons</strong>{' '}
                      directly to any state connected by road in India.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                        className="inline-flex items-center justify-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-4 rounded-xl shadow-xl shadow-orange-500/25 transition-all text-base"
                      >
                        <span>Request Fleet Placement</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('fleet')}
                        className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 dark:bg-[#1E293B] dark:hover:bg-slate-800 text-slate-900 dark:text-white font-semibold px-7 py-4 rounded-xl border border-slate-300 dark:border-slate-700 transition-all text-base shadow-sm"
                      >
                        <Truck className="w-5 h-5 text-orange-500" />
                        <span>Explore 6ft–48ft Fleet</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                          Pharma &amp; Factory Safe
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                          All Indian States
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
                          <Scale className="w-5 h-5" />
                        </div>
                        <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                          0 – 70 Tons Load
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Hero Card */}
                  <div className="lg:col-span-5">
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                      <div className="relative h-48 sm:h-52 bg-[#0F172A] overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.heroHighway}
                          alt="Commercial cargo transport trucks on Indian highway"
                          className="w-full h-full object-cover opacity-90"
                          eager
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090E1A] via-[#090E1A]/35 to-transparent" />
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-400 block">
                              6ft – 32ft &amp; 48ft Fleet
                            </span>
                            <h2 className="text-base font-bold text-white">
                              Select Vehicle Length &amp; Tonnage
                            </h2>
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 backdrop-blur-sm">
                            Pan-India Ready
                          </span>
                        </div>
                      </div>

                      <div className="p-6">
                        <div className="space-y-2.5">
                          {[
                            {
                              label: '6ft – 14ft LCV / Mini Truck (0 – 5 Tons)',
                              title: '6ft – 14ft LCV / Mini Trucks',
                              desc: '0 – 5 Tons • Pharma cartons, spares & regional hubs',
                              badge: '0–5T',
                            },
                            {
                              label: '17ft – 32ft Closed Container (5 – 25 Tons)',
                              title: '17ft – 32ft Closed Containers (SXL/MXL)',
                              desc: '5 – 25 Tons • Weatherproof pharma & FMCG transit',
                              badge: '5–25T',
                            },
                            {
                              label: '32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)',
                              title: '32ft – 48ft Heavy Trailers & Multi-Axle',
                              desc: '25 – 70 Tons • Industrial machinery, steel & bulk',
                              badge: '25–70T',
                            },
                          ].map((opt) => {
                            const isSelected = chosenFleetPreset === opt.label;
                            return (
                              <button
                                key={opt.label}
                                type="button"
                                onClick={() => setChosenFleetPreset(opt.label)}
                                className={
                                  isSelected
                                    ? 'w-full text-left p-3 rounded-xl border border-orange-500 bg-orange-500/10 flex items-center justify-between transition-all'
                                    : 'w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0F172A]/70 hover:border-slate-400 dark:hover:border-slate-600 flex items-center justify-between transition-all'
                                }
                              >
                                <div>
                                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                                    {opt.title}
                                  </p>
                                  <p className="text-xs text-slate-600 dark:text-slate-400">
                                    {opt.desc}
                                  </p>
                                </div>
                                <span
                                  className={
                                    isSelected
                                      ? 'text-xs font-bold text-orange-600 dark:text-orange-400 bg-orange-500/15 px-2.5 py-1 rounded-lg'
                                      : 'text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-800 px-2.5 py-1 rounded-lg'
                                  }
                                >
                                  {opt.badge}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                          <span>
                            Selected:{' '}
                            <strong className="text-slate-900 dark:text-white">
                              {chosenFleetPreset}
                            </strong>
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo('contact', 'quote-form-card', chosenFleetPreset, true)
                            }
                            className="text-orange-600 dark:text-orange-400 hover:underline font-bold inline-flex items-center gap-1 shrink-0 ml-2"
                          >
                            Book This Fleet <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Statistics Bar */}
            <div className="bg-white dark:bg-[#0F172A] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#172033]/90 border border-slate-200 dark:border-slate-800">
                    <p className="text-2xl sm:text-3xl font-extrabold text-orange-500">1,400+</p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                      Existing Manufacturing &amp; Pharma Clients
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#172033]/90 border border-slate-200 dark:border-slate-800">
                    <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                      8 Years
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                      Of Road Logistics Expertise
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#172033]/90 border border-slate-200 dark:border-slate-800">
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                      6ft – 48ft
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                      Complete Vehicle Length Range
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#172033]/90 border border-slate-200 dark:border-slate-800">
                    <p className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                      0 – 70 Tons
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-medium">
                      Load Capacity Across All States
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Fleet Capabilities at a Glance */}
            <div className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                    Fleet Highlights
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
                    Core Fleet Capabilities at a Glance
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('fleet')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 dark:text-orange-400 hover:underline"
                >
                  <span>Explore Detailed 6ft – 48ft Fleet Lineup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:-translate-y-1 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-orange-500/15 text-orange-600 dark:text-orange-400">
                        6ft – 14ft
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        0 – 5 Tons
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Light &amp; Regional LCVs
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Rapid plant-to-depot and pharma distributor vehicles for urgent carton loads,
                      medical boxes, and industrial spares.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Closed Box &amp; Open
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('fleet')}
                      className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline inline-flex items-center gap-1"
                    >
                      Specs <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:-translate-y-1 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400">
                        17ft – 32ft
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        5 – 25 Tons
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Weatherproof Closed Containers
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Tamper-evident SXL &amp; MXL steel containers built for pharmaceutical
                      formulations, APIs, and palletized factory goods.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Pharma Grade Sealed
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('fleet')}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                    >
                      Specs <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:-translate-y-1 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-400">
                        24ft – 48ft
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        16 – 70 Tons
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Multi-Axle &amp; 48ft Heavy Trailers
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      High-capacity open-body trucks and 40ft–48ft flatbed/low-bed trailers for
                      heavy plant machinery, steel, and bulk raw materials.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Up to 70 Tons Haul
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('fleet')}
                      className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline inline-flex items-center gap-1"
                    >
                      Specs <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* All-India Road Connectivity Map Preview on Home */}
            <div className="py-16 bg-slate-100/80 dark:bg-[#0F172A]/60 border-t border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-6">
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-orange-500">
                            All-India Road Coverage
                          </span>
                          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                            Complete India Road Network
                          </h3>
                        </div>
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          28 States • All Districts
                        </span>
                      </div>

                      <div className="relative bg-slate-50 dark:bg-[#090E1A] rounded-2xl p-2 border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                        <IndiaNetworkMapSVG variant="home" />
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      Pan-India Reach
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                      If It’s Connected by Road in India, Our Fleet Reaches It.
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                      From major pharmaceutical clusters in Baddi, Ahmedabad, Hyderabad, and Sikkim
                      to heavy manufacturing belts in Pune, Chennai, Jamshedpur, and Bangalore—we
                      provide direct point-to-point road transport across every Indian state.
                    </p>

                    <div className="grid grid-cols-2 gap-3.5 pt-1">
                      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800">
                        <p className="text-lg sm:text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                          99.4%
                        </p>
                        <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                          Damage-Free Delivery Record
                        </p>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800">
                        <p className="text-lg sm:text-xl font-extrabold text-orange-500">
                          &lt; 2 Hrs
                        </p>
                        <p className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                          Dispatch Vehicle Allocation
                        </p>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
                      <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                          All 28 States &amp; All Districts Covered
                        </span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                          Direct Factory-to-District Delivery
                        </span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                          Direct Factory-to-State Delivery
                        </span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                          North-East &amp; Hill-State Permit Ready
                        </span>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                          Zero Transshipment Damage Policy
                        </span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('network')}
                        className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-orange-500 dark:hover:bg-orange-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all"
                      >
                        <span>Explore State-by-State Network Coverage</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enterprise Dispatch Standards & Verified Case Studies on Home */}
            <div className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                  Enterprise Dispatch Standards
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-2">
                  Why 1,400+ Plants &amp; Pharma Companies Rely on Our Fleet
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3">
                  Built over 8 years to eliminate factory loading delays, protect sensitive
                  pharmaceutical cargo, and maintain uninterrupted interstate highway transit.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <div className="w-11 h-11 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-500 mb-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Scheduled Gate-In Reporting
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Vehicles report strictly aligned to your plant shift timings so loading bays
                    stay productive without production bottlenecks.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mb-4">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Sanitized Pharma-Ready Containers
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Every 14ft to 32ft closed container undergoes pre-trip floor inspection,
                    moisture check, and odor clearance before factory placement.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-500 mb-4">
                    <Radar className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    24/7 Control Tower &amp; GPS Updates
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Proactive transit milestone alerts from loading gate to destination unloading
                    point across all 28 states and 8 union territories.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-500 mb-4">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Flexible 6ft to 48ft Multi-Fleet
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Scale seamlessly from small 6ft LCV drops up to 48ft heavy trailers hauling 70
                    tons under one unified dispatch desk.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500 mb-4">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    KYC-Verified Highway Crew
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Experienced interstate drivers trained in pharma seal protocols, tarpaulin
                    lashing, and heavy ODC highway safety.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-500 mb-4">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Fast Digital &amp; Hard-Copy POD
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Instant scanned Proof of Delivery upon consignee sign-off followed by clean
                    physical docket submission for your ERP records.
                  </p>
                </div>
              </div>

              {/* Corridor Case Studies */}
              <div className="mt-16 pt-16 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      Verified Execution Track Record
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                      Recent Manufacturing &amp; Pharma Corridor Case Studies
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    1,400+ Enterprise Clients • Zero Subcontract Blind Spots
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-14">
                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        32ft Closed Containers • 16 Tons
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-3">
                        Baddi (HP) → Hyderabad &amp; Bengaluru Pharma Supply
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Executed 420+ consecutive sealed formulation dispatches across 2,200+ km with
                        cleanroom floor hygiene, numbered door seals, and zero moisture exposure.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">Pharma Formulation</span>
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo(
                            'contact',
                            'quote-form-card',
                            '17ft – 32ft Closed Container (5 – 25 Tons)',
                            true
                          )
                        }
                        className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        Request Lane →
                      </button>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-400">
                        48ft Heavy Trailers • 58 Tons
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-3">
                        Pune Chakan → Chennai &amp; Jamshedpur Plant Transfer
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Moved multi-ton CNC press machinery and structural steel assemblies across
                        1,850 km highway corridors with synchronized crane gate-in scheduling.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">Heavy Engineering</span>
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo(
                            'contact',
                            'quote-form-card',
                            '32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)',
                            true
                          )
                        }
                        className="font-bold text-purple-600 dark:text-purple-400 hover:underline"
                      >
                        Request Lane →
                      </button>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400">
                        14ft Feeders &amp; 32ft SXL • 5–18 Tons
                      </span>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-white mt-3">
                        Ankleshwar &amp; Vapi → Visakhapatnam &amp; Rangpo (Sikkim)
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Unified short-haul factory feeder pickups and long-haul interstate line-haul
                        under a single dispatch desk serving 14 regional pharma &amp; chemical depots.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">API &amp; Chemicals</span>
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo(
                            'contact',
                            'quote-form-card',
                            '17ft – 32ft Closed Container (5 – 25 Tons)',
                            true
                          )
                        }
                        className="font-bold text-orange-600 dark:text-orange-400 hover:underline"
                      >
                        Request Lane →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Operational FAQs */}
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-5">
                    Frequently Asked Questions — Fleet Placement &amp; Pan-India Transit
                  </h3>
                  <div className="grid md:grid-cols-2 gap-5 text-xs sm:text-sm">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                      <h4 className="font-extrabold text-slate-900 dark:text-white">
                        What vehicle sizes and tonnage capacities can we book?
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        We supply every commercial configuration from 6ft, 7ft, 8ft, 10ft, and 14ft
                        LCVs (0–5 tons) to 17ft–32ft SXL/MXL closed containers (5–25 tons),
                        multi-axle open trucks (16–40 tons), and 40ft–48ft flatbed/low-bed trailers
                        up to 70 tons.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                      <h4 className="font-extrabold text-slate-900 dark:text-white">
                        Do you deliver to North-Eastern states, Sikkim, and hill industrial belts?
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Yes. Every state and union territory connected by road in India—including
                        Baddi (HP), Haridwar/Rudrapur (UK), Rangpo (Sikkim), Guwahati (Assam), and
                        all 7 North-Eastern states—is covered directly without hub transshipment.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                      <h4 className="font-extrabold text-slate-900 dark:text-white">
                        How do you protect pharmaceutical and moisture-sensitive cargo?
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        All 14ft–32ft closed containers undergo a 6-point pre-dispatch inspection for
                        roof leak-proofing, swept clean floors, zero chemical odor, and numbered
                        tamper-evident door sealing at your plant gate.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                      <h4 className="font-extrabold text-slate-900 dark:text-white">
                        Can manufacturing plants attach dedicated monthly vehicles?
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Yes. Alongside on-demand point-to-point FTL dispatches, we station dedicated
                        monthly 6ft–32ft vehicles at factories and C&amp;F depots for daily shift
                        loading.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 2: ABOUT US                                                    */}
        {/* =================================================================== */}
        {currentActivePage === 'about' && (
          <section className="block">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-slate-900 dark:hover:text-white"
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">
                    About Us
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                  Company Profile
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
                  8 Years of Road Logistics Expertise for Manufacturing &amp; Pharma.
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-3xl mt-3">
                  Trusted by over 1,400+ existing clients across India, Sankalp Freightways provides
                  reliable, compliant, and scalable road transport for factories, pharmaceutical
                  companies, and bulk supply chains.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-10 items-center mb-16">
                <div className="lg:col-span-6 space-y-5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                    Built Around Reliability, Safety, and Nationwide Road Reach.
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    Over the past{' '}
                    <strong className="text-slate-900 dark:text-white">8 years</strong>, Sankalp
                    Freightways has grown into a dedicated B2B road fleet partner for{' '}
                    <strong className="text-slate-900 dark:text-white">
                      1,400+ manufacturing and pharmaceutical businesses
                    </strong>{' '}
                    across India.
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                    Whether a client needs a compact{' '}
                    <strong className="text-slate-900 dark:text-white">6ft LCV</strong> for urgent
                    pharma replenishment or a{' '}
                    <strong className="text-slate-900 dark:text-white">
                      48ft heavy trailer carrying up to 70 tons
                    </strong>{' '}
                    of industrial equipment across state borders, our operations team delivers
                    dependable vehicle placement wherever Indian highways reach.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-orange-500">8+ Yrs</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Industry Expertise
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-slate-900 dark:text-white">1,400+</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Existing Clients
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        6ft–48ft
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Truck Sizes</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">0–70T</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Load Capacity
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg">
                    <FleetPhoto
                      sources={IMAGES.container32ft}
                      alt="Sankalp Freightways Industrial Truck Fleet"
                      className="w-full h-64 sm:h-72 object-cover"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-500 shrink-0">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          1,400+ Enterprise Clients
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          Long-term dispatch relationships with pharma &amp; industrial shippers.
                        </p>
                      </div>
                    </div>
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500 shrink-0">
                        <FileCheck2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          100% Statutory Compliance
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                          Verified drivers, National Permits, E-Way Bill &amp; GST documentation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 1,400+ Client Portfolio Breakdown */}
              <div className="mb-14">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      1,400+ Existing Client Base
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Who Trusts Sankalp Freightways Across India
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    8 Years of Repeat Enterprise Shipments
                  </span>
                </div>

                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        480+
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        Pharma Clients
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Pharmaceutical &amp; API Manufacturers
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Formulation plants, bulk drug units, and healthcare distributors relying on
                      our sealed 14ft–32ft closed containers.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-extrabold text-orange-500">620+</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400">
                        Factory Plants
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Manufacturing &amp; Engineering Units
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Steel, auto-component, electrical, and heavy machinery manufacturers shipping
                      up to 70 tons across Indian states.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                        300+
                      </span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                        Bulk Shippers
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      FMCG, Chemical &amp; Packaging Brands
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Regional warehouses and C&amp;F networks scheduling daily 6ft–32ft
                      point-to-point highway dispatches.
                    </p>
                  </div>
                </div>
              </div>

              {/* 4-Step Operational Process */}
              <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 mb-14">
                <div className="text-center max-w-2xl mx-auto mb-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                    Our Operational Process
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
                    How We Execute Every Dispatch Across India
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-orange-500 text-white">
                      STEP 01
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-3">
                      Cargo &amp; Route Study
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Understanding pharma or industrial goods specs, weight (0–70T), and state
                      destination.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-blue-600 text-white">
                      STEP 02
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-3">
                      6ft–48ft Vehicle Match
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Assigning sanitized closed containers, LCVs, or multi-axle trailers with
                      verified crew.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-emerald-600 text-white">
                      STEP 03
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-3">
                      Direct Highway Transit
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Point-to-point movement across Indian national highways with GPS milestone
                      updates.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-md bg-purple-600 text-white">
                      STEP 04
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-3">
                      Safe Unloading &amp; POD
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Damage-free handover at plant or warehouse gate with instant digital &amp;
                      physical POD.
                    </p>
                  </div>
                </div>
              </div>

              {/* 8-Year Growth Journey & Testimonials */}
              <div className="grid lg:grid-cols-12 gap-8 mb-14">
                <div className="lg:col-span-6 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-8">
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                    8 Years of Excellence
                  </span>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 mb-6">
                    Our 8-Year Pan-India Growth Journey
                  </h2>
                  <div className="space-y-5 border-l-2 border-orange-500/40 pl-5 ml-2">
                    <div className="relative">
                      <span className="w-3 h-3 rounded-full bg-orange-500 absolute -left-[27px] top-1.5 ring-4 ring-white dark:ring-[#172033]" />
                      <span className="text-xs font-extrabold text-orange-600 dark:text-orange-400">
                        Year 1 – 2 • Foundation
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        Regional Manufacturing &amp; Industrial Dispatch
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Launched dedicated 6ft–20ft fleet operations serving industrial estates and
                        warehouse hubs across South &amp; West India.
                      </p>
                    </div>
                    <div className="relative">
                      <span className="w-3 h-3 rounded-full bg-emerald-500 absolute -left-[27px] top-1.5 ring-4 ring-white dark:ring-[#172033]" />
                      <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                        Year 3 – 5 • Pharma &amp; Container Expansion
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        24ft–32ft Closed Container Fleet for Pharma Hubs
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Expanded weatherproof container capacity connecting Baddi, Ahmedabad,
                        Hyderabad, and Sikkim pharma clusters nationwide.
                      </p>
                    </div>
                    <div className="relative">
                      <span className="w-3 h-3 rounded-full bg-blue-500 absolute -left-[27px] top-1.5 ring-4 ring-white dark:ring-[#172033]" />
                      <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400">
                        Year 6 – 8 • 1,400+ Clients &amp; 70-Ton Heavy Haulage
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        All-India 6ft–48ft Fleet Across 28 States &amp; 8 UTs
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Crossed 1,400+ active manufacturing and pharmaceutical clients with full 0–70
                        ton capability on every road-connected Indian state.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      Client Trust
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 mb-6">
                      What Supply Chain Heads Say
                    </h2>
                    <div className="space-y-4">
                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
                          “Sankalp Freightways has supported our formulation dispatches from
                          Ahmedabad and Baddi for 4 years. Their 24ft and 32ft closed containers
                          always arrive clean, dry, and sealed.”
                        </p>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <strong className="text-slate-900 dark:text-white">
                            Head of Logistics • Leading Pharma Formulation Co.
                          </strong>
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                            Pharma Sector
                          </span>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed">
                          “Whether we need a 14ft truck for urgent spares or a 48ft trailer carrying
                          55 tons of heavy plant machinery to Odisha, their team places vehicles
                          without excuses.”
                        </p>
                        <div className="mt-3 flex items-center justify-between text-xs">
                          <strong className="text-slate-900 dark:text-white">
                            Plant Operations Manager • Heavy Engineering Mfg.
                          </strong>
                          <span className="text-orange-600 dark:text-orange-400 font-bold">
                            Manufacturing Sector
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Governance & Enterprise SLA */}
              <div className="mb-14 grid md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                    Governance &amp; Compliance
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1.5">
                    Zero-Subcontract Accountability
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Every vehicle placed at your factory gate is verified for National Permit,
                    commercial fitness, pollution certificate, active GPS telemetry, and KYC-checked
                    driver credentials before reporting.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Pharma &amp; Clean-Cargo SOP
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1.5">
                    Batch Integrity &amp; Seal Protocol
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Dedicated dry-box containers are never mixed with hazardous or odor-emitting
                    commodities, ensuring pharmaceutical formulations and APIs reach C&amp;F
                    warehouses audit-ready.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Enterprise SLA
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-1.5">
                    Dedicated Key Account Supervisors
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Each of our 1,400+ enterprise accounts is assigned a single-point dispatch
                    coordinator who manages shift reporting, E-Way Bill validity, and rapid POD
                    closure.
                  </p>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] border border-slate-700 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                    Join 1,400+ Businesses Moving Goods With Sankalp Freightways
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base mt-1.5">
                    Connect with our dispatch desk to discuss your regular or project fleet
                    requirements.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                  className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-4 rounded-xl shadow-lg shadow-orange-500/25 transition-all"
                >
                  Contact Dispatch Desk
                </button>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 3: OUR FLEET                                                   */}
        {/* =================================================================== */}
        {currentActivePage === 'fleet' && (
          <section className="block">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-slate-900 dark:hover:text-white"
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">
                    Our Fleet
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                  6ft – 32ft &amp; 48ft Vehicle Lineup
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
                  Commercial Fleet Lineup (0 – 70 Tons Capacity)
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-3xl mt-3">
                  From nimble 6ft light commercial vehicles to 48ft heavy-duty trailers capable of
                  hauling up to 70 tons across all Indian states.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-14">
                {/* Fleet Card 1 */}
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.lightFeeder}
                        alt="6ft to 14ft Light Commercial Vehicles"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-orange-500 text-white shadow">
                          Length: 6ft – 14ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 0 – 5 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        Light Commercial Vehicles (LCVs &amp; Mini Trucks)
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Compact, high-agility vehicles engineered for rapid intra-city and regional
                        factory-to-depot dispatches, pharma distributor drops, and urgent spare
                        parts.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Available Lengths
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            6ft, 7ft, 8ft, 10ft, 14ft
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Payload Range
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            0.5 Ton up to 5 Tons
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Body Variants
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Closed Box &amp; Open Deck
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Best Suited For
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Pharma Boxes &amp; Light Goods
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-7 pb-7">
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo(
                          'contact',
                          'quote-form-card',
                          '6ft – 14ft LCV / Mini Truck (0 – 5 Tons)',
                          true
                        )
                      }
                      className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/20 transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book 6ft – 14ft Fleet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fleet Card 2 */}
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.pharmaReefer}
                        alt="17ft to 32ft Closed Container Trucks"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-blue-600 text-white shadow">
                          Length: 17ft – 32ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 5 – 25 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        Closed Containers (17ft, 20ft, 24ft &amp; 32ft SXL/MXL)
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        All-weather, lockable steel containers designed for moisture-sensitive
                        pharmaceutical consignments, finished consumer products, and high-value
                        electronics.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Available Lengths
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            17ft, 20ft, 24ft, 32ft
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Payload Range
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            5 Tons up to 25 Tons
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Body Variants
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Single Axle (SXL) &amp; Multi (MXL)
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Best Suited For
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Pharma, API &amp; Packaged Goods
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-7 pb-7">
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo(
                          'contact',
                          'quote-form-card',
                          '17ft – 32ft Closed Container (5 – 25 Tons)',
                          true
                        )
                      }
                      className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/20 transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book 17ft – 32ft Container</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fleet Card 3 */}
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.container32ft}
                        alt="24ft to 32ft Multi-Axle Open Body Trucks"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-emerald-600 text-white shadow">
                          Length: 24ft – 32ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 16 – 40 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        Heavy Multi-Axle &amp; Open-Body Trucks
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        High-payload 10, 12, 14, and 16-wheeler trucks built for heavy manufacturing
                        raw materials, chemical drums, bagged commodities, and crane-loaded goods.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Available Lengths
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            24ft, 28ft, 32ft Open/Taurus
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Payload Range
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            16 Tons up to 40 Tons
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Protection
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Heavy Waterproof Tarpaulin
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Best Suited For
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Raw Materials, Chemicals &amp; Bulk
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-7 pb-7">
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo(
                          'contact',
                          'quote-form-card',
                          '24ft – 32ft Multi-Axle Open Body (16 – 40 Tons)',
                          true
                        )
                      }
                      className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/20 transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book Multi-Axle Fleet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fleet Card 4 */}
                <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.heavyFlatbed}
                        alt="40ft to 48ft Heavy Flatbed and Low-Bed Trailers"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-purple-600 text-white shadow">
                          Length: 40ft – 48ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded-lg bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 25 – 70 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        48ft Flatbed, Semi-Bed &amp; Low-Bed Trailers
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Extra-long 40ft to 48ft heavy-duty trailers engineered for oversized factory
                        machinery, structural steel, turbines, transformers, and heavy project cargo
                        up to 70 tons.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Available Lengths
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            40ft &amp; 48ft Long Trailers
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Payload Range
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            25 Tons up to 70 Tons
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Deck Configurations
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Flatbed, Semi-Low &amp; Low-Bed
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 dark:text-slate-400 block">
                            Best Suited For
                          </span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            Heavy Machinery, Steel &amp; ODC
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-7 pb-7">
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo(
                          'contact',
                          'quote-form-card',
                          '32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)',
                          true
                        )
                      }
                      className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/20 transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book 48ft Heavy Trailer</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 6ft - 48ft Technical Reference Table */}
              <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      6ft – 48ft Technical Chart
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Vehicle Length &amp; Load Capacity Guide (0 – 70 Tons)
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    All-India Road Permit Enabled
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 uppercase text-[11px]">
                        <th className="py-3 px-4 font-bold">Vehicle Category</th>
                        <th className="py-3 px-4 font-bold">Deck Length</th>
                        <th className="py-3 px-4 font-bold">Load Capacity</th>
                        <th className="py-3 px-4 font-bold">Primary Cargo Use</th>
                        <th className="py-3 px-4 font-bold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#0F172A]/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Mini Trucks / Pickup LCV
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-orange-600 dark:text-orange-400">
                          6ft – 10ft
                        </td>
                        <td className="py-3.5 px-4 font-semibold">0 – 2.5 Tons</td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                          Pharma cartons, spare parts, local plant runs
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo(
                                'contact',
                                'quote-form-card',
                                '6ft – 14ft LCV / Mini Truck (0 – 5 Tons)',
                                true
                              )
                            }
                            className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#0F172A]/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Medium LCV / Eicher
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-orange-600 dark:text-orange-400">
                          14ft – 17ft
                        </td>
                        <td className="py-3.5 px-4 font-semibold">3 – 7 Tons</td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                          Regional distributor drops, packaged goods
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo(
                                'contact',
                                'quote-form-card',
                                '6ft – 14ft LCV / Mini Truck (0 – 5 Tons)',
                                true
                              )
                            }
                            className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#0F172A]/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Closed Container (SXL / MXL)
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-blue-600 dark:text-blue-400">
                          20ft – 32ft
                        </td>
                        <td className="py-3.5 px-4 font-semibold">7 – 25 Tons</td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                          Pharmaceutical formulations, APIs, FMCG, electronics
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo(
                                'contact',
                                'quote-form-card',
                                '17ft – 32ft Closed Container (5 – 25 Tons)',
                                true
                              )
                            }
                            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#0F172A]/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Multi-Axle Open / Taurus
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-emerald-600 dark:text-emerald-400">
                          24ft – 32ft
                        </td>
                        <td className="py-3.5 px-4 font-semibold">16 – 40 Tons</td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                          Industrial raw materials, chemical drums, bulk cargo
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo(
                                'contact',
                                'quote-form-card',
                                '24ft – 32ft Multi-Axle Open Body (16 – 40 Tons)',
                                true
                              )
                            }
                            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#0F172A]/50">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Heavy Flatbed &amp; Low-Bed Trailer
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-purple-600 dark:text-purple-400">
                          40ft – 48ft
                        </td>
                        <td className="py-3.5 px-4 font-semibold">25 – 70 Tons</td>
                        <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                          Heavy plant machinery, steel coils, transformers, ODC
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              navigateTo(
                                'contact',
                                'quote-form-card',
                                '32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)',
                                true
                              )
                            }
                            className="text-xs font-bold text-purple-600 dark:text-purple-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Engagement Models & 6-Point Inspection */}
              <div className="mt-14 grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-8">
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                    Flexible Deployment
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 mb-5">
                    How You Can Engage Our 6ft – 48ft Fleet
                  </h2>
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          1. Dedicated Monthly Fleet Attachment
                        </h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400">
                          Plants &amp; Depots
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Station dedicated 6ft–32ft vehicles exclusively at your manufacturing plant
                        or pharma warehouse for daily scheduled dispatches.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          2. On-Demand Pan-India FTL (Full Truck Load)
                        </h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400">
                          Interstate Routes
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Point-to-point direct vehicle placement across any Indian state without hub
                        transshipment or cargo mixing.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          3. Heavy Project &amp; ODC Trailer Movement (Up to 70T)
                        </h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-400">
                          40ft – 48ft
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        Specialized multi-axle flatbed and low-bed trailers for factory relocation,
                        transformers, boilers, and structural steel.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                      Quality Assurance
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1.5 mb-5">
                      6-Point Pre-Dispatch Fleet Inspection
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3.5 text-xs">
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 dark:text-white block">
                            Dry &amp; Leak-Proof Roof
                          </strong>
                          <span className="text-slate-600 dark:text-slate-400">
                            Zero water ingress for pharma &amp; cartons
                          </span>
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 dark:text-white block">
                            Clean &amp; Swept Deck
                          </strong>
                          <span className="text-slate-600 dark:text-slate-400">
                            No chemical residue, nails, or odor
                          </span>
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 dark:text-white block">
                            Valid National Permits
                          </strong>
                          <span className="text-slate-600 dark:text-slate-400">
                            Fitness, PUC, Insurance &amp; State tax verified
                          </span>
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 dark:text-white block">
                            Heavy Lashing &amp; Tarpaulin
                          </strong>
                          <span className="text-slate-600 dark:text-slate-400">
                            Double tarpaulin &amp; chains for open/trailer loads
                          </span>
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 dark:text-white block">
                            Tamper-Evident Door Locks
                          </strong>
                          <span className="text-slate-600 dark:text-slate-400">
                            Numbered seal support at loading dock
                          </span>
                        </div>
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-900 dark:text-white block">
                            Verified Driver Credentials
                          </strong>
                          <span className="text-slate-600 dark:text-slate-400">
                            Commercial license &amp; mobile tracking active
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Need help picking between 6ft–48ft?
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                      className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline"
                    >
                      Ask Our Fleet Advisor →
                    </button>
                  </div>
                </div>
              </div>

              {/* Internal Cargo Bay Dimensions & Axle Engineering */}
              <div className="mt-14 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      Dimensional &amp; Axle Engineering
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Internal Cargo Bay Dimensions &amp; Loading Compatibility (6ft – 48ft)
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Palletized • Forklift • Overhead Crane Compatible
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-orange-600 dark:text-orange-400">
                      6ft – 14ft LCV Deck
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Width: 5.5ft–6.5ft • Height: 6ft–7ft
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Ideal for 2 to 6 standard Euro/Industrial pallets, pharma shipper boxes, and
                      narrow industrial estate access gates.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-blue-600 dark:text-blue-400">
                      20ft – 32ft High-Cube Container
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Width: 8ft • Height: 8ft – 9.5ft HQ
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Dock-leveler compatible rear double doors supporting up to 16–20 pallets with
                      full weatherproof steel enclosure.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                      24ft – 32ft Multi-Axle Taurus
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      10 / 12 / 14 / 16 Wheeler Chassis
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Side-board &amp; top-open access for overhead EOT crane loading of steel
                      bundles, machinery, and 16–40 ton bulk loads.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-purple-600 dark:text-purple-400">
                      40ft – 48ft Heavy Trailers
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Flatbed / Semi-Bed / Low-Bed (Up to 70T)
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Reinforced multi-axle suspension engineered for tall transformers, boilers,
                      turbines, and 25–70 ton ODC machinery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 4: INDUSTRIES WE SERVE                                         */}
        {/* =================================================================== */}
        {currentActivePage === 'industries' && (
          <section className="block">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-slate-900 dark:hover:text-white"
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">
                    Industries We Serve
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                  Sector Specialization
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
                  Manufacturing, Pharmaceuticals &amp; Industrial Goods.
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-3xl mt-3">
                  Serving 1,400+ clients with specialized road logistics tailored to strict factory
                  production schedules and pharmaceutical handling standards.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 mb-12">
                {/* Pharma Specialty */}
                <div className="bg-white dark:bg-[#172033] border-2 border-emerald-500/40 rounded-3xl p-8 shadow-xl relative overflow-hidden">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <Pill className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      Core Specialty #1
                    </span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Pharmaceuticals &amp; Healthcare Supply
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    Dedicated sanitized closed containers (14ft to 32ft) for Active
                    Pharmaceutical Ingredients (APIs), formulations, medical devices, and hospital
                    supplies moving from pharma hubs to C&amp;F agents nationwide.
                  </p>
                  <ul className="space-y-2.5 mt-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Weather-sealed,
                      clean, odor-free closed container bodies
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Direct
                      connectivity from Baddi, Ahmedabad, Hyderabad &amp; Sikkim
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Tamper-evident
                      locking &amp; strict batch-integrity handling
                    </li>
                  </ul>
                  <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo(
                          'contact',
                          'quote-form-card',
                          '17ft – 32ft Closed Container (5 – 25 Tons)',
                          true
                        )
                      }
                      className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <span>Request Pharma Fleet Support</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Manufacturing Specialty */}
                <div className="bg-white dark:bg-[#172033] border-2 border-orange-500/40 rounded-3xl p-8 shadow-xl relative overflow-hidden">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-500">
                      <Factory className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400">
                      Core Specialty #2
                    </span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    Manufacturing &amp; Heavy Engineering
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                    End-to-end inbound raw material and outbound finished goods transport for
                    manufacturing plants using 14ft to 48ft multi-axle trucks and heavy trailers up
                    to 70 tons.
                  </p>
                  <ul className="space-y-2.5 mt-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> JIT
                      (Just-In-Time) factory gate placement to prevent line stoppages
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> Heavy machinery,
                      steel coils, castings &amp; plant equipment up to 70T
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> Dedicated
                      monthly contract fleets &amp; on-demand FTL support
                    </li>
                  </ul>
                  <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo(
                          'contact',
                          'quote-form-card',
                          '32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)',
                          true
                        )
                      }
                      className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 dark:text-orange-400 hover:underline"
                    >
                      <span>Request Manufacturing Fleet Support</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mb-12">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6">
                  Other Goods &amp; Industrial Sectors We Serve
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 mb-4">
                      <Cog className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      Automotive &amp; Ancillaries
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Tier-1 &amp; Tier-2 component movement across Pune, Chennai, NCR, and
                      Bangalore auto clusters.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500 mb-4">
                      <FlaskConical className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      Chemicals, Polymers &amp; Packaging
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Safe palletized and drummed industrial cargo transport with trained commercial
                      drivers.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-4">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      FMCG &amp; Consumer Goods
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      High-volume 20ft–32ft closed containers for regional distribution centers and
                      wholesalers.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
                    <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500 mb-4">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      Electricals, Solar &amp; Infra
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Cables, switchgear, solar modules, and heavy project equipment up to 70 tons.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sector-to-Fleet Cargo Handling Matrix */}
              <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      Cargo Handling Standards
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Recommended Fleet &amp; Safety Protocol by Industry
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
                  >
                    <span>Book Industry Fleet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-5 text-xs">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      Pharma &amp; Formulations
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      14ft – 32ft Closed Containers (0–25T)
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Sanitized dry-box containers with tamper-evident door seals, zero-moisture
                      check, and direct C&amp;F depot delivery across all states.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                      Factory Raw &amp; Finished Goods
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      17ft – 32ft SXL/MXL &amp; Taurus (7–40T)
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Palletized, drummed, or crated industrial goods moved with heavy-duty
                      tarpaulins, corner protectors, and scheduled factory gate-in.
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                      Heavy Machinery &amp; Steel
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      40ft – 48ft Flatbed &amp; Low-Bed (25–70T)
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Crane-accessible open trailers with steel-chain lashing, wooden chocks, and
                      interstate ODC route clearance up to 70 tons.
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Industrial & Pharma Clusters */}
              <div className="mt-14 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  Cluster-to-Cluster Expertise
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1 mb-6">
                  Key Industrial &amp; Pharmaceutical Belts We Serve Daily
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                      Baddi – Parwanoo – Haridwar Pharma Belt
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Daily 14ft to 32ft closed container placements for tablet, injectable, and
                      nutraceutical plants shipping to South, West &amp; East C&amp;F depots.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                      Ahmedabad – Ankleshwar – Vapi GIDC Corridor
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      API, specialty chemical, polymer, and packaging dispatches across 6ft–32ft
                      containers and multi-axle vehicles.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                      Pune Chakan – Aurangabad – Mumbai MIDC
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      JIT automotive component line-haul and 40ft–48ft heavy engineering machinery
                      transport up to 70 tons.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                      Hyderabad Genome Valley &amp; Vizag Pharma City
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Bulk drug and formulation dispatches connecting Telangana &amp; Andhra clusters
                      with every Indian state.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                      Bangalore Peenya – Hosur – Chennai Sriperumbudur
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Electronics, precision tooling, solar equipment, and industrial goods handled
                      with 6ft–48ft fleet flexibility.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm">
                      Jamshedpur – Rourkela – Durgapur Steel Belt
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                      Heavy structural steel, coils, castings, and industrial plant transfers on
                      multi-axle trucks and 48ft trailers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 5: OUR NETWORK                                                 */}
        {/* =================================================================== */}
        {currentActivePage === 'network' && (
          <section className="block">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-12">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-slate-900 dark:hover:text-white"
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">
                    Our Network
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                  Pan-India Road Connectivity
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
                  All-State Road Access Across Every Corner of India.
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-3xl mt-3">
                  If your manufacturing plant, warehouse, or pharma customer has road access
                  anywhere in India, our 6ft–48ft fleet delivers directly to their doorstep.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                        Pan-India National Highway Network
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        28 States • All Districts (780+ Districts) • Direct Point-to-Point Road Service
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1.5 text-orange-600 dark:text-orange-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> Industrial Hub
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Pharma Hub
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-[#090E1A] rounded-2xl p-3 border border-slate-200 dark:border-slate-800">
                    <IndiaNetworkMapSVG variant="network" />
                  </div>
                </div>

                {/* Right Column: Interactive Zone Filter */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'all' as NetworkZone, label: 'All 28 States & All Districts' },
                      { id: 'south' as NetworkZone, label: 'South' },
                      { id: 'west' as NetworkZone, label: 'West & Central' },
                      { id: 'north' as NetworkZone, label: 'North' },
                      { id: 'east' as NetworkZone, label: 'East & NE' },
                    ].map((z) => (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setNetworkZone(z.id)}
                        className={
                          networkZone === z.id
                            ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-500 text-white shadow-sm'
                            : 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#172033] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }
                      >
                        {z.label}
                      </button>
                    ))}
                  </div>

                  {(networkZone === 'all' || networkZone === 'south') && (
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          South India Hub &amp; Corridors
                        </h3>
                        <span className="text-xs font-bold text-orange-500">HQ Zone</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">
                          States Covered (All Districts):
                        </strong>{' '}
                        Karnataka (Bangalore, Hubli, Belgaum &amp; all districts), Tamil Nadu
                        (Chennai, Coimbatore, Hosur &amp; all districts), Telangana (Hyderabad Pharma
                        City &amp; all districts), Andhra Pradesh (Vizag, Sri City &amp; all
                        districts), Kerala (Kochi &amp; all districts).
                      </p>
                    </div>
                  )}

                  {(networkZone === 'all' || networkZone === 'west') && (
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          West &amp; Central Industrial Belt
                        </h3>
                        <span className="text-xs font-bold text-emerald-500">Pharma &amp; Auto</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">
                          States Covered (All Districts):
                        </strong>{' '}
                        Maharashtra (Mumbai, Pune, Aurangabad, Nagpur &amp; all districts), Gujarat
                        (Ahmedabad, Vadodara, Ankleshwar, Vapi, Rajkot &amp; all districts), Madhya
                        Pradesh (Indore, Pithampur &amp; all districts), Chhattisgarh (Raipur &amp;
                        all districts), Goa.
                      </p>
                    </div>
                  )}

                  {(networkZone === 'all' || networkZone === 'north') && (
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          North India &amp; Pharma Clusters
                        </h3>
                        <span className="text-xs font-bold text-blue-500">North Corridor</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">
                          States Covered (All Districts):
                        </strong>{' '}
                        Delhi NCR, Haryana (Gurugram, Manesar, Panipat &amp; all districts),
                        Himachal Pradesh (Baddi, Parwanoo &amp; all districts), Uttarakhand
                        (Haridwar, Rudrapur &amp; all districts), Punjab (Ludhiana &amp; all
                        districts), Rajasthan (Jaipur, Bhiwadi &amp; all districts), Uttar Pradesh
                        (all districts), Jammu &amp; Kashmir.
                      </p>
                    </div>
                  )}

                  {(networkZone === 'all' || networkZone === 'east') && (
                    <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                          East &amp; North-East Connectivity
                        </h3>
                        <span className="text-xs font-bold text-purple-500">
                          7 Sisters + Sikkim
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">
                          States Covered (All Districts):
                        </strong>{' '}
                        West Bengal (Kolkata, Durgapur, Siliguri &amp; all districts), Odisha
                        (Bhubaneswar, Rourkela &amp; all districts), Jharkhand (Jamshedpur &amp; all
                        districts), Bihar (Patna &amp; all districts), Sikkim (Rangpo Pharma Hub),
                        Assam (Guwahati &amp; all districts), and all North-Eastern districts.
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm py-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all"
                  >
                    Check Fleet Availability for Your Route
                  </button>
                </div>
              </div>

              {/* Trunk Corridors */}
              <div className="mt-14 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-9 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      High-Frequency Highway Lanes
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Major Manufacturing &amp; Pharma Trunk Corridors
                    </h2>
                  </div>
                  <span className="text-xs font-bold px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Direct Road Access • Zero Hub Mixing
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs sm:text-sm">
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-bold text-orange-500 mb-2">
                      <span>NORTH ↔ SOUTH CORRIDOR</span>
                      <span>NH-44</span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white">
                      Baddi / Delhi NCR ↔ Hyderabad / Bangalore / Chennai
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                      Daily 20ft–32ft closed containers &amp; multi-axle trucks connecting North
                      pharma/auto plants with South hubs.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-bold text-emerald-500 mb-2">
                      <span>WEST ↔ SOUTH CORRIDOR</span>
                      <span>NH-48</span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white">
                      Ahmedabad / Vapi / Mumbai / Pune ↔ Bangalore / Kochi
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                      High-frequency pharma, chemical, and engineering dispatches with 6ft to 48ft
                      vehicle availability.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs font-bold text-blue-500 mb-2">
                      <span>WEST ↔ EAST &amp; NE CORRIDOR</span>
                      <span>NH-53 / NH-27</span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 dark:text-white">
                      Gujarat / Maharashtra / Indore ↔ Kolkata / Sikkim / Guwahati
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                      Direct interstate road connectivity into Eastern industrial belts and all 7
                      North-Eastern states.
                    </p>
                  </div>
                </div>
              </div>

              {/* Complete 28 States & 8 UTs Coverage Directory */}
              <div className="mt-14 bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-9 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      Complete State &amp; District-Level Road Directory
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                      All 28 States, All Districts &amp; 8 Union Territories Connected by Road
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    6ft – 48ft • 0 – 70 Tons • Every District Doorstep
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-orange-500 uppercase">
                      North &amp; Hill States (8)
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Delhi NCR, Haryana, Punjab, Himachal Pradesh, Uttarakhand, Uttar Pradesh,
                      Rajasthan, Jammu &amp; Kashmir, Ladakh, Chandigarh.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-emerald-500 uppercase">
                      West &amp; Central States (6)
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Maharashtra, Gujarat, Madhya Pradesh, Chhattisgarh, Goa, Dadra &amp; Nagar
                      Haveli and Daman &amp; Diu (Silvassa / Vapi / Daman).
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-blue-500 uppercase">
                      South States &amp; UTs (6)
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, Kerala, Puducherry
                      (Pondicherry).
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-purple-500 uppercase">
                      East &amp; North-East (12)
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      West Bengal, Odisha, Jharkhand, Bihar, Sikkim, Assam, Meghalaya, Tripura,
                      Manipur, Mizoram, Nagaland, Arunachal Pradesh.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 6: CONTACT US                                                  */}
        {/* =================================================================== */}
        {currentActivePage === 'contact' && (
          <section className="block">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-8 mb-10">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-slate-900 dark:hover:text-white"
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span className="text-orange-600 dark:text-orange-400 font-semibold">
                    Contact Us
                  </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                  24/7 Dispatch &amp; Fleet Booking Desk
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mt-2">
                  Contact Our Fleet &amp; Dispatch Desk
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl mt-3">
                  Connect directly with our dispatch supervisors via phone, WhatsApp, or email—or
                  submit your fleet enquiry below.
                </p>
              </div>

              {/* 4 Direct Action Contact Cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="group bg-gradient-to-br from-orange-500/15 to-white dark:to-[#172033] border-2 border-orange-500/60 hover:border-orange-500 rounded-2xl p-6 transition-all shadow-lg"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
                      <PhoneCall className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live
                      24/7
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                    24/7 Dispatch Helpline
                  </p>
                  <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1 group-hover:text-orange-500 transition-colors">
                    +91 XXXXX XXXXX
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                    Immediate 6ft–48ft vehicle placement
                  </p>
                </a>

                <a
                  href="tel:+91XXXXXXXXXX"
                  className="group bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 rounded-2xl p-6 transition-all shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Briefcase className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      Mon–Sat • 9 AM – 8 PM
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Manufacturing &amp; Pharma Desk
                  </p>
                  <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1 group-hover:text-blue-500 transition-colors">
                    +91 XXXXX XXXXX
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                    Dedicated plant &amp; enterprise contracts
                  </p>
                </a>

                <a
                  href="https://wa.me/910000000000?text=Hello%20Sankalp%20Freightways,%20I%20need%20a%20fleet%20for%20our%20shipment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 rounded-2xl p-6 transition-all shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      Instant Reply
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    WhatsApp Fleet Desk
                  </p>
                  <p className="text-lg font-extrabold text-slate-900 dark:text-white mt-1 group-hover:text-emerald-500 transition-colors">
                    Chat on WhatsApp
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                    Share pickup/drop state &amp; tonnage
                  </p>
                </a>

                <a
                  href="mailto:dispatch@sankalpfreightways.in"
                  className="group bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 hover:border-purple-500/60 rounded-2xl p-6 transition-all shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                      <Mail className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      Enquiries &amp; POD
                    </span>
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    Official Dispatch Email
                  </p>
                  <p className="text-base font-extrabold text-slate-900 dark:text-white mt-1.5 group-hover:text-purple-500 transition-colors break-all">
                    dispatch@sankalpfreightways.in
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5">
                    For RFQs, vendor onboarding &amp; PODs
                  </p>
                </a>
              </div>

              {/* Two-Column Contact Directory & Fleet Enquiry Form */}
              <div className="grid lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-6">
                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 shadow-sm">
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      Head Office &amp; Regional Support
                    </h2>

                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0 mt-0.5">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Address
                        </p>
                        <p className="text-sm text-slate-900 dark:text-white font-semibold mt-1 leading-relaxed">
                          Bangalore, Karnataka — 560001
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                      <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 shrink-0 mt-0.5">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Phone &amp; Dispatch Desk
                        </p>
                        <p className="text-sm text-slate-900 dark:text-white font-bold mt-1">
                          +91 XXXXX XXXXX
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Available 24/7 for All-India Road Dispatches
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-slate-50 dark:bg-[#0F172A]/90 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-slate-500 block">Road Coverage</span>
                        <strong className="text-slate-900 dark:text-slate-200 font-semibold">
                          All 28 States &amp; 8 UTs
                        </strong>
                      </div>
                      <div className="bg-slate-50 dark:bg-[#0F172A]/90 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                        <span className="text-slate-500 block">Fleet Capability</span>
                        <strong className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          6ft–48ft • 0–70 Tons
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        What Happens After You Enquire?
                      </h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400">
                        Fast Turnaround
                      </span>
                    </div>
                    <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          1
                        </span>
                        <span>
                          <strong className="text-slate-900 dark:text-white">
                            Route &amp; Vehicle Verification:
                          </strong>{' '}
                          Our dispatch supervisor confirms exact 6ft–48ft truck availability at your
                          loading point.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          2
                        </span>
                        <span>
                          <strong className="text-slate-900 dark:text-white">
                            Driver &amp; Truck Details Shared:
                          </strong>{' '}
                          Vehicle registration number, driver mobile, and gate-in ETA sent via
                          WhatsApp &amp; email.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          3
                        </span>
                        <span>
                          <strong className="text-slate-900 dark:text-white">
                            Direct State-to-State Transit:
                          </strong>{' '}
                          Tracked movement from factory gate to destination unloading with digital
                          POD.
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Vendor Onboarding Card */}
                  <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3 shadow-sm">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Enterprise Vendor Registration
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                      Corporate &amp; Plant Vendor Onboarding
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      For annual transport contracts, monthly dedicated vehicle attachments, or
                      SAP/ERP vendor empanelment, share your RFQ with{' '}
                      <strong className="text-slate-900 dark:text-white">
                        dispatch@sankalpfreightways.in
                      </strong>{' '}
                      or call <strong className="text-slate-900 dark:text-white">+91 XXXXX XXXXX</strong>.
                    </p>
                  </div>
                </div>

                {/* Right Column: Fleet Enquiry Form */}
                <div className="lg:col-span-7">
                  <div
                    id="quote-form-card"
                    className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                          Request a Fleet / Enquiry Form
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                          Share your shipment details—our dispatch team will connect with you
                          shortly.
                        </p>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full">
                        <Zap className="w-3.5 h-3.5" /> Quick Response
                      </span>
                    </div>

                    {selectedFleetBanner && !submittedRef && (
                      <div className="mb-5 p-3.5 rounded-xl bg-orange-500/10 border border-orange-500/40 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-orange-500 text-white flex items-center justify-center shrink-0">
                            <Truck className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 block">
                              Selected Fleet
                            </span>
                            <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                              {selectedFleetBanner}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={goBack}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white bg-white dark:bg-[#0F172A] hover:bg-slate-100 dark:hover:bg-[#1E293B] px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5 text-orange-500" />
                          <span>Back</span>
                        </button>
                      </div>
                    )}

                    {!submittedRef ? (
                      <form onSubmit={handleQuoteSubmit} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="client-name"
                              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              Your Name *
                            </label>
                            <input
                              ref={clientNameInputRef}
                              type="text"
                              id="client-name"
                              required
                              value={clientName}
                              onChange={(e) => setClientName(e.target.value)}
                              placeholder="e.g. Rajesh Sharma"
                              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="company-name"
                              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              Company / Plant Name *
                            </label>
                            <input
                              type="text"
                              id="company-name"
                              required
                              value={companyName}
                              onChange={(e) => setCompanyName(e.target.value)}
                              placeholder="e.g. Apex Pharma / Steel Pvt Ltd"
                              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="phone-number"
                              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              Mobile / WhatsApp Number *
                            </label>
                            <input
                              type="tel"
                              id="phone-number"
                              required
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value)}
                              placeholder="+91 XXXXX XXXXX"
                              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="industry-select"
                              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              Industry / Goods Type *
                            </label>
                            <select
                              id="industry-select"
                              value={industrySelect}
                              onChange={(e) => setIndustrySelect(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                            >
                              <option value="Pharmaceuticals & Healthcare">
                                Pharmaceuticals &amp; Healthcare
                              </option>
                              <option value="Manufacturing & Industrial Goods">
                                Manufacturing &amp; Industrial Goods
                              </option>
                              <option value="Heavy Machinery & Steel (Up to 70T)">
                                Heavy Machinery &amp; Steel (Up to 70T)
                              </option>
                              <option value="Automotive & Engineering Parts">
                                Automotive &amp; Engineering Parts
                              </option>
                              <option value="Chemicals, Polymers & Packaging">
                                Chemicals, Polymers &amp; Packaging
                              </option>
                              <option value="FMCG & Bulk Distribution">
                                FMCG &amp; Bulk Distribution
                              </option>
                            </select>
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="pickup-city"
                              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              Pickup City &amp; State *
                            </label>
                            <input
                              type="text"
                              id="pickup-city"
                              required
                              value={pickupCity}
                              onChange={(e) => setPickupCity(e.target.value)}
                              placeholder="e.g. Bangalore, Karnataka"
                              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="drop-city"
                              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                            >
                              Destination City &amp; State *
                            </label>
                            <input
                              type="text"
                              id="drop-city"
                              required
                              value={dropCity}
                              onChange={(e) => setDropCity(e.target.value)}
                              placeholder="e.g. Hyderabad / Baddi / Mumbai"
                              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="fleet-type-select"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            Vehicle Size &amp; Load Capacity (6ft – 48ft | 0 – 70 Tons)
                          </label>
                          <select
                            id="fleet-type-select"
                            value={fleetTypeSelect}
                            onChange={(e) => setFleetTypeSelect(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-orange-500"
                          >
                            <option value="6ft – 14ft LCV / Mini Truck (0 – 5 Tons)">
                              6ft – 14ft LCV / Mini Truck (0 – 5 Tons)
                            </option>
                            <option value="17ft – 32ft Closed Container (5 – 25 Tons)">
                              17ft – 32ft Closed Container (5 – 25 Tons)
                            </option>
                            <option value="24ft – 32ft Multi-Axle Open Body (16 – 40 Tons)">
                              24ft – 32ft Multi-Axle Open Body (16 – 40 Tons)
                            </option>
                            <option value="32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)">
                              32ft – 48ft Heavy Trailers &amp; Multi-Axle (25 – 70 Tons)
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="cargo-notes"
                            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                          >
                            Cargo &amp; Dispatch Notes (Optional)
                          </label>
                          <textarea
                            id="cargo-notes"
                            rows={2}
                            value={cargoNotes}
                            onChange={(e) => setCargoNotes(e.target.value)}
                            placeholder="Exact weight (0–70 tons), loading date, or number of trucks required..."
                            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0F172A] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-orange-500"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 text-base"
                        >
                          <span>Submit Fleet Enquiry</span>
                          <Send className="w-4 h-4" />
                        </button>
                      </form>
                    ) : (
                      <div className="mt-4 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                        <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                          <CheckCircle className="w-7 h-7" />
                        </div>
                        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                          Fleet Enquiry Received!
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          Reference ID:{' '}
                          <strong className="text-slate-900 dark:text-white">
                            {submittedRef.refId}
                          </strong>
                          <br />
                          Thank you,{' '}
                          <strong className="text-slate-900 dark:text-white">
                            {submittedRef.name}
                          </strong>{' '}
                          ({submittedRef.company}). Our dispatch desk is verifying{' '}
                          <strong className="text-orange-600 dark:text-orange-400">
                            {submittedRef.fleetType}
                          </strong>{' '}
                          availability for{' '}
                          <strong className="text-slate-900 dark:text-white">
                            {submittedRef.pickup} → {submittedRef.drop}
                          </strong>
                          .
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                          <a
                            href="tel:+91XXXXXXXXXX"
                            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>Call Dispatch Now (+91 XXXXX XXXXX)</span>
                          </a>
                          <button
                            type="button"
                            onClick={resetQuoteForm}
                            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline px-3 py-2"
                          >
                            Submit Another Enquiry
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ===================================================================== */}
      {/* FULL 4-COLUMN CORPORATE FOOTER (ALL 6 PAGES LINKED)                   */}
      {/* ===================================================================== */}
      <footer className="bg-slate-900 dark:bg-[#090E1A] border-t border-slate-800 text-slate-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-md">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-lg font-extrabold tracking-tight text-white block leading-none">
                    SANKALP <span className="text-orange-500">FREIGHTWAYS</span>
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    Pan-India Road Logistics
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                8 years of road logistics expertise serving 1,400+ manufacturing and pharmaceutical
                clients across all Indian states with 6ft to 48ft fleets (0–70 tons capacity).
              </p>
              <div className="flex items-center gap-3 pt-1">
                <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-[#0F172A] border border-slate-800 text-emerald-400">
                  1,400+ Clients
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-[#0F172A] border border-slate-800 text-slate-300">
                  8 Years Expertise
                </span>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">Pages</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    1. Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('about')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    2. About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fleet')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    3. Our Fleet
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('industries')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    4. Industries We Serve
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('network')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    5. Our Network
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('contact')}
                    className="hover:text-orange-400 transition-colors"
                  >
                    6. Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">
                Fleet Range
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fleet')}
                    className="hover:text-orange-400 transition-colors text-left"
                  >
                    6ft – 14ft LCV (0–5T)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fleet')}
                    className="hover:text-orange-400 transition-colors text-left"
                  >
                    17ft – 32ft Containers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fleet')}
                    className="hover:text-orange-400 transition-colors text-left"
                  >
                    Multi-Axle Open Body
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fleet')}
                    className="hover:text-orange-400 transition-colors text-left"
                  >
                    48ft Trailers (Up to 70T)
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">
                Contact &amp; Dispatch
              </h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                  <span>Bangalore, Karnataka — 560001</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <PhoneCall className="w-4 h-4 text-orange-500 shrink-0" />
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="text-white font-semibold hover:text-orange-400 transition-colors"
                  >
                    +91 XXXXX XXXXX
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                  <a
                    href="mailto:dispatch@sankalpfreightways.in"
                    className="hover:text-orange-400 transition-colors"
                  >
                    dispatch@sankalpfreightways.in
                  </a>
                </li>
                <li className="pt-1">
                  <button
                    type="button"
                    onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
                  >
                    <span>Book a Fleet Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p className="text-center sm:text-left">
              @SANKALP FREIGHTWAYS . All rights reserved.
              <button
                type="button"
                onClick={() => setLegalModalType('privacy')}
                className="text-slate-300 hover:text-orange-400 no-underline ml-1.5 transition-colors"
              >
                Privacy Policy.
              </button>
              <button
                type="button"
                onClick={() => setLegalModalType('terms')}
                className="text-slate-300 hover:text-orange-400 no-underline ml-1.5 transition-colors"
              >
                Terms &amp; Conditions.
              </button>
            </p>
            <p className="text-slate-500">
              Pan-India Road Transport • Manufacturing &amp; Pharma Fleet Specialists
            </p>
          </div>
        </div>
      </footer>

      {/* LEGAL MODAL (PRIVACY POLICY & TERMS & CONDITIONS) */}
      {legalModalType && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLegalModalType(null);
          }}
        >
          <div className="bg-white dark:bg-[#172033] border border-slate-200 dark:border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {legalModalType === 'privacy'
                  ? 'Privacy Policy — Sankalp Freightways'
                  : 'Terms & Conditions — Sankalp Freightways'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                aria-label="Close Modal"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#0F172A] dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {legalModalType === 'privacy' ? (
                <>
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      1. Information We Collect:
                    </strong>{' '}
                    Sankalp Freightways collects business contact details including your name,
                    company/plant name, phone/WhatsApp number, pickup/destination states, and cargo
                    specifications strictly to coordinate road fleet placement across India.
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      2. How We Use Your Information:
                    </strong>{' '}
                    Your enquiry data is used solely for vehicle allocation (6ft–48ft), route
                    verification, dispatch communication, and Proof of Delivery (POD) documentation.
                    We never sell or rent client contact records to third parties.
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      3. Data Security &amp; Confidentiality:
                    </strong>{' '}
                    All manufacturing and pharmaceutical shipment details, dispatch schedules, and
                    consignee records are handled under strict operational confidentiality.
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">4. Contact Us:</strong> For
                    any privacy-related queries, reach our dispatch desk at{' '}
                    <span className="text-orange-500 font-semibold">
                      dispatch@sankalpfreightways.in
                    </span>{' '}
                    or call <span className="text-orange-500 font-semibold">+91 XXXXX XXXXX</span>.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      1. Scope of Road Transport Services:
                    </strong>{' '}
                    Sankalp Freightways provides commercial road fleet placement (6ft to 48ft
                    vehicles, 0 to 70 tons capacity) for manufacturing, pharmaceutical, and
                    industrial cargo across road-connected states in India.
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      2. Statutory Cargo Documentation:
                    </strong>{' '}
                    Consignors must provide valid GST invoices, E-Way Bills, and applicable permits
                    prior to vehicle dispatch from the loading gate.
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      3. Vehicle Placement &amp; Loading:
                    </strong>{' '}
                    Clients must ensure safe loading/unloading access within approved payload
                    limits (0–70 tons) and complete container sealing for pharmaceutical
                    consignments.
                  </p>
                  <p>
                    <strong className="text-slate-900 dark:text-white">
                      4. Proof of Delivery (POD):
                    </strong>{' '}
                    Digital and physical PODs are issued upon consignee sign-off at the destination
                    unloading point.
                  </p>
                </>
              )}
            </div>
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING BACK-TO-TOP BUTTON */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to Top"
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/30 transition-all hover:scale-105"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}