<<<<<<< HEAD
import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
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
    primary: '/src/assets/images/hero_freight_highway_1797397012720.jpg',
    secondary:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=85',
    fallback:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=80',
  },
  aboutHeroBanner: {
    primary: '/src/assets/images/fleet_container_32ft_1797397014422_2.jpg',
    secondary:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=85',
    fallback:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1400&q=80',
  },
  fleetHeroBanner: {
    primary: '/src/assets/images/fleet_heavy_flatbed_1797397012288_2.jpg',
    secondary:
      'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1600&q=85',
    fallback:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=80',
  },
  industriesHeroBanner: {
    primary:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=85',
    secondary: '/src/assets/images/fleet_pharma_reefer_1797397011508_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
  },
  industryPharmaShowcase: {
    primary:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=85',
    secondary: '/src/assets/images/fleet_pharma_reefer_1797397011508_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
  },
  industryManufacturingShowcase: {
    primary:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=85',
    secondary: '/src/assets/images/fleet_heavy_flatbed_1797397012288_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=1000&q=80',
  },
  industryAutoShowcase: {
    primary:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/fleet_container_32ft_1797397014422_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80',
  },
  industryChemicalShowcase: {
    primary:
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/hero_freight_highway_1797397012720_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
  industryFmcgShowcase: {
    primary:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/fleet_light_feeder_1797397013760.jpg',
    fallback:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80',
  },
  industrySolarInfraShowcase: {
    primary:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/fleet_heavy_flatbed_1797397012288.jpg',
    fallback:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
  },
  industryTextileShowcase: {
    primary:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/fleet_container_32ft_1797397014422.jpg',
    fallback:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80',
  },
  industryMetalsPipesShowcase: {
    primary:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/fleet_heavy_flatbed_1797397012288_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=900&q=80',
  },
  industryPaperPackagingShowcase: {
    primary:
      'https://images.unsplash.com/photo-1607166452427-7e4477079cb9?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/fleet_light_feeder_1797397013760_3.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
  industryAgroFertilizerShowcase: {
    primary:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=85',
    secondary: '/src/assets/images/hero_freight_highway_1797397012720.jpg',
    fallback:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80',
  },
  networkHeroBanner: {
    primary: '/src/assets/images/fleet_light_feeder_1797397013760.jpg',
    secondary:
      'https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?auto=format&fit=crop&w=1600&q=85',
    fallback:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=80',
  },
  contactHeroBanner: {
    primary:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1600&q=85',
    secondary: '/src/assets/images/hero_freight_highway_1797397012720_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80',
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
  welcomeHubDock: {
    primary:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
    secondary: '/src/assets/images/fleet_container_32ft_1797397014422.jpg',
    fallback:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
  },
  welcomePharmaLine: {
    primary: '/src/assets/images/fleet_pharma_reefer_1797397011508.jpg',
    secondary:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
    fallback:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
  },
  missionLogisticsHub: {
    primary:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80',
    secondary: '/src/assets/images/fleet_container_32ft_1797397014422_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
  missionHighwayFleet: {
    primary:
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=80',
    secondary: '/src/assets/images/hero_freight_highway_1797397012720_2.jpg',
    fallback:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
  },
  missionCargoLoading: {
    primary: '/src/assets/images/fleet_light_feeder_1797397013760_3.jpg',
    secondary:
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=900&q=80',
    fallback:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
  missionHeavyTrailer: {
    primary:
      'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=900&q=80',
    secondary: '/src/assets/images/fleet_heavy_flatbed_1797397012288.jpg',
    fallback:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
  },
};

const FleetPhoto = memo(function FleetPhoto({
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
      {...({ fetchpriority: eager ? 'high' : 'auto' } as React.ImgHTMLAttributes<HTMLImageElement>)}
      onError={() => {
        if (step === 0) setStep(1);
        else if (step === 1) setStep(2);
      }}
    />
  );
});

const IndiaNetworkMapSVG = memo(function IndiaNetworkMapSVG({
  variant = 'home',
}: {
  variant?: 'home' | 'network';
}) {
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
});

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
  const [homePillarTab, setHomePillarTab] = useState<'fleet' | 'pharma' | 'network'>('fleet');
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
        document.body.classList.add('dark');
      } else {
        setTheme('light');
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
      }
    } catch {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const nextTheme = prev === 'dark' ? 'light' : 'dark';
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
      }
      try {
        localStorage.setItem('sankalp-theme', nextTheme);
      } catch {
        // ignore storage errors
      }
      return nextTheme;
    });
  }, []);

  // Scroll listener for Back-to-Top button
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

  const scrollToElement = useCallback((elementId: string, pageForOffset: PageId) => {
    const el = document.getElementById(elementId);
    if (!el) return;
    const yOffset = pageForOffset !== 'home' ? -160 : -120;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }, []);

  const navigateTo = useCallback(
    (
      pageName: PageId,
      targetSectionId: string | null = null,
      presetFleetValue: string | null = null,
      focusForm = false,
      isBackAction = false
    ) => {
      const targetPage: PageId = VALID_PAGES.includes(pageName) ? pageName : 'home';

      setCurrentActivePage((prevPage) => {
        if (!isBackAction && (targetPage !== prevPage || targetSectionId)) {
          navHistoryRef.current.push({
            page: prevPage,
            scrollY: window.scrollY,
          });
        }
        return targetPage;
      });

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
          }, 50);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    [scrollToElement]
  );

  const goBack = useCallback(() => {
    if (navHistoryRef.current.length > 0) {
      const prev = navHistoryRef.current.pop()!;
      navigateTo(prev.page, null, null, false, true);
      setTimeout(() => {
        window.scrollTo({ top: prev.scrollY || 0, behavior: 'smooth' });
      }, 45);
    } else {
      navigateTo('home', null, null, false, true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [navigateTo]);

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
    <div
      className={`${theme === 'dark' ? 'dark ' : ''}min-h-screen w-full max-w-full flex flex-col bg-[#F4F6F9] text-slate-900 dark:bg-[#070B14] dark:text-slate-100 antialiased selection:bg-orange-500 selection:text-white overflow-x-hidden transition-colors duration-200 pt-28`}
    >
      {/* ===================================================================== */}
      {/* 1. ENTERPRISE CORPORATE HEADER (TOP UTILITY BAR + CORPORATE BLUE BAR) */}
      {/* ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full shadow-md transition-colors duration-200">
        {/* Top Utility Info Strip */}
        <div className="bg-slate-100 dark:bg-[#070B14] border-b border-slate-200 dark:border-slate-800 text-[#1D5B96] dark:text-slate-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] sm:text-xs font-bold">
            <div className="flex items-center gap-2 truncate">
              <MapPin className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span className="truncate">
                Bangalore, Karnataka — 560001 • All 28 States &amp; All Districts Road Access
              </span>
            </div>
            <a
              href="tel:+91XXXXXXXXXX"
              className="inline-flex items-center gap-1.5 text-[#1D5B96] dark:text-orange-400 hover:underline shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 XXXXX XXXXX</span>
            </a>
          </div>
        </div>

        {/* Main Corporate Brand & Navigation Bar */}
        <div className="bg-[#1D5B96] dark:bg-[#0B1120] border-b border-[#16497A] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Brand Logo Card */}
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="flex items-center gap-3 bg-white dark:bg-[#11192E] px-3.5 sm:px-4 py-2.5 rounded-r-2xl rounded-l-lg shadow-sm text-left group focus:outline-none touch-manipulation"
              >
                <div className="w-9 h-9 rounded-lg bg-[#1D5B96] dark:bg-orange-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-sm sm:text-lg font-extrabold tracking-tight text-[#1D5B96] dark:text-white block leading-none">
                    SANKALP <span className="text-orange-600 dark:text-orange-500">FREIGHTWAYS</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 mt-1 block">
                    Pan-India Road Logistics
                  </span>
                </div>
              </button>

              {/* Center 6 Enterprise Navigation Links */}
              <nav className="hidden md:flex items-center h-20 gap-1 lg:gap-2" aria-label="Primary Navigation">
                {VALID_PAGES.map((pageId) => {
                  const isActive = currentActivePage === pageId;
                  return (
                    <button
                      key={pageId}
                      type="button"
                      onClick={() => navigateTo(pageId)}
                      className={
                        isActive
                          ? 'h-full px-3 lg:px-3.5 inline-flex items-center text-xs font-extrabold uppercase tracking-wider text-white border-b-[3px] border-orange-400 transition-colors cursor-pointer touch-manipulation'
                          : 'h-full px-3 lg:px-3.5 inline-flex items-center text-xs font-bold uppercase tracking-wider text-white/85 hover:text-white border-b-[3px] border-transparent hover:border-white/50 transition-colors cursor-pointer touch-manipulation'
                      }
                    >
                      {PAGE_LABELS[pageId]}
                    </button>
                  );
                })}
              </nav>

              {/* Right Controls: Theme Toggle + CTA Button ("Book a Fleet") + Mobile Menu */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle Light or Dark Theme"
                  title="Switch Light / Dark Theme"
                  className="p-2.5 rounded-lg bg-white/15 hover:bg-white/25 dark:bg-[#162038] dark:hover:bg-slate-800 text-white dark:text-amber-300 border border-white/25 dark:border-slate-700 transition-colors cursor-pointer touch-manipulation"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer touch-manipulation"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span className="hidden xs:inline sm:inline">Book a Fleet</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-label="Toggle Menu"
                  className="md:hidden p-2.5 rounded-lg bg-white/15 dark:bg-[#162038] text-white border border-white/25 dark:border-slate-700 cursor-pointer touch-manipulation"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu (All 6 Pages) */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#172033] border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-5 space-y-2 shadow-xl">
            {VALID_PAGES.map((pageId) => {
              const isActive = currentActivePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => navigateTo(pageId)}
                  className={
                    isActive
                      ? 'w-full text-left block px-4 py-3 rounded-xl text-sm font-bold bg-[#1D5B96]/15 text-[#1D5B96] dark:text-orange-400 border border-[#1D5B96]/30 touch-manipulation'
                      : 'w-full text-left block px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1E293B] touch-manipulation'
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
                className="w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-4 py-3.5 rounded-xl shadow-md touch-manipulation"
              >
                Book a Fleet Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* FIXED SECONDARY BACK BAR (Always visible below navbar on secondary pages) */}
      {currentActivePage !== 'home' && (
        <div className="fixed top-28 left-0 right-0 z-40 w-full bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-md shadow-orange-500/20 transition-all cursor-pointer touch-manipulation"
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
      <main className={`flex-1 w-full ${currentActivePage !== 'home' ? 'pt-12' : ''}`}>
        {/* =================================================================== */}
        {/* PAGE 1: HOME                                                        */}
        {/* =================================================================== */}
        {currentActivePage === 'home' && (
          <section className="block w-full">
            {/* Full-Width Left-Aligned Highway Truck Hero Banner */}
            <div className="relative w-full min-h-[480px] sm:min-h-[550px] lg:min-h-[610px] flex items-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.heroHighway}
                alt="Sankalp Freightways Commercial Cargo Fleet on Indian Highway"
                className="absolute inset-0 w-full h-full object-cover object-center lg:object-[75%_50%]"
                eager
              />
              {/* Directional dark gradient on the left so left-aligned text is razor-sharp while truck remains visible on the right */}
              <div className="absolute inset-0 bg-[#07111F]/70 lg:bg-gradient-to-r lg:from-[#07111F]/85 lg:via-[#07111F]/40 lg:to-transparent" />

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                <div className="max-w-2xl lg:mr-auto text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091526]/70 backdrop-blur-sm border border-white/25 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-6">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>8 Years Expertise • 1,400+ Clients • All 28 States &amp; All Districts</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white leading-[1.12] tracking-tight drop-shadow-[0_3px_16px_rgba(0,0,0,0.65)]">
                    Reliable Road Logistics &amp; Dedicated Fleet Solutions Across All India
                  </h1>

                  <p className="text-base sm:text-xl text-slate-100/95 max-w-2xl mx-auto lg:mx-0 mt-5 leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                    Deploying <strong className="text-white">6ft to 32ft &amp; 48ft trucks</strong>{' '}
                    carrying <strong className="text-white">0 to 70 tons</strong> for Manufacturing &amp;
                    Pharmaceuticals across every state and district connected by road in India.
                  </p>

                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <button
                      type="button"
                      onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                      className="min-w-[210px] inline-flex items-center justify-center gap-2.5 bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold px-8 py-4 rounded-md shadow-xl border border-white/20 transition-all text-base cursor-pointer touch-manipulation"
                    >
                      <span>Contact Us</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateTo('fleet')}
                      className="min-w-[210px] inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-4 rounded-md shadow-xl transition-all text-base cursor-pointer touch-manipulation"
                    >
                      <Truck className="w-4 h-4" />
                      <span>Explore 6ft–48ft Fleet</span>
                    </button>
                  </div>

                  <div className="mt-10 pt-6 border-t border-white/20 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 text-xs sm:text-sm font-bold text-white/95">
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      Pharma &amp; Factory Safe
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-orange-400" />
                      All 28 States &amp; All Districts
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Scale className="w-4 h-4 text-sky-400" />
                      0 – 70 Tons Load Capacity
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Quick Vehicle Length & Tonnage Selector Strip */}
            <div className="bg-white dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      Quick Fleet Placement • 6ft – 32ft &amp; 48ft
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                      Select Vehicle Length &amp; Tonnage to Book Instantly
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('contact', 'quote-form-card', chosenFleetPreset, true)
                    }
                    className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-sm transition-all self-start lg:self-auto"
                  >
                    <span>Book Selected Fleet</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-3.5">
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
                            ? 'w-full text-left p-4 rounded-xl border-2 border-[#1D5B96] dark:border-orange-500 bg-[#F8FAFC] dark:bg-[#17223B] flex items-center justify-between transition-all shadow-sm'
                            : 'w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0D1426] hover:border-slate-400 dark:hover:border-slate-600 flex items-center justify-between transition-all'
                        }
                      >
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">
                            {opt.title}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                            {opt.desc}
                          </p>
                        </div>
                        <span
                          className={
                            isSelected
                              ? 'text-xs font-extrabold text-white bg-[#1D5B96] dark:bg-orange-600 px-2.5 py-1 rounded ml-2 shrink-0'
                              : 'text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-200/80 dark:bg-slate-800 px-2.5 py-1 rounded ml-2 shrink-0'
                          }
                        >
                          {opt.badge}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Enterprise KPI Strip */}
            <div className="bg-[#0F172A] text-white border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
                  <div className="px-4 py-3 text-center">
                    <p className="text-2xl sm:text-3xl font-extrabold text-orange-400">1,400+</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                      Existing Manufacturing &amp; Pharma Clients
                    </p>
                  </div>
                  <div className="px-4 py-3 text-center">
                    <p className="text-2xl sm:text-3xl font-extrabold text-white">8 Years</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                      Of Road Logistics Expertise
                    </p>
                  </div>
                  <div className="px-4 py-3 text-center">
                    <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                      6ft – 48ft
                    </p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                      Complete Vehicle Length Range
                    </p>
                  </div>
                  <div className="px-4 py-3 text-center">
                    <p className="text-2xl sm:text-3xl font-extrabold text-sky-400">0 – 70 Tons</p>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                      Load Capacity Across All States
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* OUR FREIGHT SERVICES (3 PHOTO CARDS + LEARN MORE BUTTONS) */}
            <div className="py-16 sm:py-20 bg-white dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
                    Our Freight <span className="text-[#1D5B96] dark:text-orange-400">Services</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-2.5">
                    Dedicated 6ft to 48ft road transport solutions tailored for Manufacturing,
                    Pharmaceuticals, and Bulk Cargo across all 28 states &amp; districts in India.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                  {/* Card 1: Regional & All-India Interstate */}
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="h-52 bg-[#0F172A] overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.lightFeeder}
                          alt="Pan-India Regional and Interstate LCV Fleet"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-xl font-extrabold text-[#0B2C52] dark:text-white">
                          Pan-India <span className="text-[#1D5B96] dark:text-orange-400">Regional</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                          Learn more about the wide range of 6ft–14ft LCV &amp; interstate road
                          logistics services our experienced team at Sankalp Freightways provides
                          across all 28 states &amp; districts.
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => navigateTo('network')}
                        className="w-full py-3 rounded-md bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold text-sm transition-colors"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>

                  {/* Card 2: Pharma & Sensitive Freight */}
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="h-52 bg-[#0F172A] overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.pharmaReefer}
                          alt="Pharma and Sensitive Freight Closed Containers"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-xl font-extrabold text-[#0B2C52] dark:text-white">
                          Pharma &amp; <span className="text-[#1D5B96] dark:text-orange-400">Sensitive Freight</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                          We are fully equipped with sanitized 17ft–32ft closed containers to ensure
                          your pharmaceutical formulations, APIs, and sensitive cargo arrive
                          undamaged and sealed.
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => navigateTo('industries')}
                        className="w-full py-3 rounded-md bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold text-sm transition-colors"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>

                  {/* Card 3: Heavy Haulage & Dedicated Fleet */}
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
                    <div>
                      <div className="h-52 bg-[#0F172A] overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.heavyFlatbed}
                          alt="Heavy Machinery and 48ft Multi-Axle Fleet"
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="text-xl font-extrabold text-[#0B2C52] dark:text-white">
                          Heavy <span className="text-[#1D5B96] dark:text-orange-400">Fleet (Up to 70T)</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                          Sankalp Freightways deploys 24ft–48ft multi-axle trucks and flatbed/low-bed
                          trailers up to 70 tons with dedicated plant gate-in and real-time transit
                          visibility.
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => navigateTo('fleet')}
                        className="w-full py-3 rounded-md bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold text-sm transition-colors"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WELCOME TO SANKALP FREIGHTWAYS (NAVY SPLIT + 4 UNIQUE IMAGE COLLAGE) */}
            <div className="bg-[#09325C] dark:bg-[#081224] text-white py-16 sm:py-20 border-b border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left 2x2 Photo Grid (4 Completely Unique Logistics Images) */}
                  <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-4">
                    <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                      <FleetPhoto
                        sources={IMAGES.heroHighway}
                        alt="Pan-India Highway Fleet"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                      <FleetPhoto
                        sources={IMAGES.welcomeHubDock}
                        alt="32ft High-Cube Industrial Container Yard"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                      <FleetPhoto
                        sources={IMAGES.welcomePharmaLine}
                        alt="Sanitized Pharmaceutical Container Dispatch"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                      <FleetPhoto
                        sources={IMAGES.heavyFlatbed}
                        alt="48ft Heavy Machinery Trailer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Right Welcome Copy + Call CTA */}
                  <div className="lg:col-span-6 space-y-5">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                      Welcome to <span className="text-[#38BDF8]">Sankalp Freightways</span>
                    </h2>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      Sankalp Freightways is a dedicated Indian road logistics partner with{' '}
                      <strong className="text-white">8 years of proven expertise</strong>{' '}
                      transporting manufacturing, pharmaceutical, and heavy industrial cargo across
                      all 28 states and all districts connected by road in India.
                    </p>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      Headquartered in <strong className="text-white">Bangalore, Karnataka</strong>{' '}
                      and trusted by <strong className="text-white">1,400+ existing clients</strong>,
                      we operate scheduled factory gate-in and point-to-point highway dispatches so
                      you always know when your consignment is loaded and delivered.
                    </p>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      Our versatile fleet spans{' '}
                      <strong className="text-white">6ft to 32ft &amp; 48ft vehicles</strong>{' '}
                      carrying <strong className="text-white">0 to 70 tons</strong>—from nimble
                      pharma LCVs and sealed containers to heavy multi-axle and low-bed trailers.
                    </p>
                    <div className="pt-2 flex flex-wrap gap-3.5">
                      <a
                        href="tel:+91XXXXXXXXXX"
                        className="inline-flex items-center justify-center gap-2 bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-bold text-sm px-7 py-3.5 rounded-md shadow-lg transition-all"
                      >
                        <PhoneCall className="w-4 h-4" />
                        <span>Give Us a Call</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                        className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-7 py-3.5 rounded-md shadow-lg transition-all"
                      >
                        <span>Book a Fleet</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 6-CARD CORPORATE FEATURE ICON GRID */}
            <div className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-[#070B14] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200/90 dark:border-slate-800 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 mx-auto mb-4 text-[#0B2C52] dark:text-orange-400 flex items-center justify-center">
                      <MapPin className="w-10 h-10 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B2C52] dark:text-white">
                      Delivery Areas
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      All 28 States &amp; All Districts (780+ Districts): Karnataka, Maharashtra,
                      Gujarat, Tamil Nadu, Telangana, Andhra Pradesh, Delhi NCR, Himachal (Baddi),
                      Uttarakhand, West Bengal, Odisha, Assam, Sikkim &amp; North-East.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200/90 dark:border-slate-800 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 mx-auto mb-4 text-[#0B2C52] dark:text-orange-400 flex items-center justify-center">
                      <Truck className="w-10 h-10 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B2C52] dark:text-white">
                      Fixed Service Schedule
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      Our scheduled factory gate-in and direct interstate highway dispatches mean
                      your goods are placed and delivered on time across every route, regardless of
                      load size from 0 to 70 tons.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200/90 dark:border-slate-800 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 mx-auto mb-4 text-[#0B2C52] dark:text-orange-400 flex items-center justify-center">
                      <UserCheck className="w-10 h-10 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B2C52] dark:text-white">
                      Experienced Team
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      With 8 years of dedicated road logistics expertise and 1,400+ active
                      manufacturing and pharmaceutical clients, our dispatch supervisors and KYC
                      highway drivers deliver safely nationwide.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200/90 dark:border-slate-800 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 mx-auto mb-4 text-[#0B2C52] dark:text-orange-400 flex items-center justify-center">
                      <Factory className="w-10 h-10 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B2C52] dark:text-white">
                      Dedicated Plant Fleets
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      Sankalp Freightways provides monthly dedicated 6ft–32ft vehicle attachments and
                      point-to-point FTL dispatch systems integrated with your plant and C&amp;F
                      warehouse schedules.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200/90 dark:border-slate-800 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 mx-auto mb-4 text-[#0B2C52] dark:text-orange-400 flex items-center justify-center">
                      <Pill className="w-10 h-10 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B2C52] dark:text-white">
                      Pharma &amp; Sensitive Cargo
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      We maintain sanitized, moisture-checked, tamper-evident closed containers
                      (14ft–32ft) specifically inspected for pharmaceutical formulations, APIs, and
                      precision equipment across India.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200/90 dark:border-slate-800 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 mx-auto mb-4 text-[#0B2C52] dark:text-orange-400 flex items-center justify-center">
                      <ShieldCheck className="w-10 h-10 stroke-[1.75]" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B2C52] dark:text-white">
                      Compliance &amp; Zero-Mix Transit
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                      Care and cargo safety are paramount at Sankalp Freightways—100% National
                      Permit &amp; E-Way Bill compliance, zero hub transshipment, and fast digital
                      &amp; physical PODs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* INDUSTRIES / SERVICES DUAL WING CARDS */}
            <div className="py-16 sm:py-20 bg-white dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
                    Industries / <span className="text-[#1D5B96] dark:text-orange-400">Services</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
                    Sankalp Freightways offers a complete road freight management solution across
                    all 28 states and all districts in India. We provide a single-window dispatch
                    desk managing 6ft to 48ft fleets (0 to 70 tons) from factory loading gate to
                    destination unloading.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                    We are specialists in Manufacturing, Heavy Engineering, and Pharmaceutical cargo
                    movement—committed to reliable gate-in reporting and stress-free interstate
                    delivery.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Wing Card: Industries */}
                  <div className="relative bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-b-4 border-b-[#1D5B96] rounded-md shadow-md hover:shadow-xl transition-all overflow-hidden p-8 flex items-center justify-between">
                    <div className="relative z-10 space-y-4">
                      <button
                        type="button"
                        onClick={() => navigateTo('industries')}
                        className="text-left group focus:outline-none"
                      >
                        <h3 className="text-2xl font-extrabold text-[#0B2C52] dark:text-white group-hover:text-[#1D5B96] dark:group-hover:text-orange-400 transition-colors">
                          Industries
                        </h3>
                      </button>
                      <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 font-medium">
                        {[
                          'Pharmaceuticals & Healthcare Supply.',
                          'Manufacturing & Heavy Engineering.',
                          'Automotive & Tier-1/Tier-2 Ancillaries.',
                          'Chemicals, Polymers & Industrial Packaging.',
                          'FMCG, Electricals, Solar & Infrastructure.',
                        ].map((item) => (
                          <li key={item}>
                            <button
                              type="button"
                              onClick={() => navigateTo('industries')}
                              className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-orange-400 transition-colors group"
                            >
                              <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-orange-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                              <span>{item}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => navigateTo('industries')}
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1D5B96] dark:text-orange-400 hover:underline"
                        >
                          <span>Explore All Industries</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <svg
                      viewBox="0 0 140 240"
                      className="hidden sm:block w-28 h-52 shrink-0 text-[#1D5B96] dark:text-[#1D5B96]/80 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 100 0 L 140 0 L 140 240 L 100 240 C 100 175 65 130 0 120 C 65 110 100 65 100 0 Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>

                  {/* Right Wing Card: Services */}
                  <div className="relative bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-b-4 border-b-[#1D5B96] rounded-md shadow-md hover:shadow-xl transition-all overflow-hidden p-8 flex items-center justify-between">
                    <div className="relative z-10 space-y-4">
                      <button
                        type="button"
                        onClick={() => navigateTo('fleet')}
                        className="text-left group focus:outline-none"
                      >
                        <h3 className="text-2xl font-extrabold text-[#0B2C52] dark:text-white group-hover:text-[#1D5B96] dark:group-hover:text-orange-400 transition-colors">
                          Services
                        </h3>
                      </button>
                      <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 font-medium">
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateTo('fleet')}
                            className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-orange-400 transition-colors group"
                          >
                            <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-orange-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                            <span>6ft – 14ft Regional &amp; Feeder LCVs (0–5T).</span>
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateTo('fleet')}
                            className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-orange-400 transition-colors group"
                          >
                            <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-orange-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                            <span>17ft – 32ft Sealed Pharma Containers (5–25T).</span>
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateTo('fleet')}
                            className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-orange-400 transition-colors group"
                          >
                            <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-orange-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                            <span>24ft – 32ft Multi-Axle Open Trucks (16–40T).</span>
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateTo('fleet')}
                            className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-orange-400 transition-colors group"
                          >
                            <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-orange-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                            <span>40ft – 48ft Heavy Trailers &amp; ODC (25–70T).</span>
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateTo('network')}
                            className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-orange-400 transition-colors group"
                          >
                            <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-orange-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                            <span>All 28 States &amp; All Districts Direct FTL.</span>
                          </button>
                        </li>
                      </ul>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => navigateTo('fleet')}
                          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1D5B96] dark:text-orange-400 hover:underline"
                        >
                          <span>Explore 6ft–48ft Fleet &amp; Services</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <svg
                      viewBox="0 0 140 240"
                      className="hidden sm:block w-28 h-52 shrink-0 text-[#1D5B96] dark:text-[#1D5B96]/80 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path
                        d="M 100 0 L 140 0 L 140 240 L 100 240 C 100 175 65 130 0 120 C 65 110 100 65 100 0 Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* OUR MISSION SPLIT SECTION + 4 DISTINCT PHOTO COLLAGE */}
            <div className="py-16 sm:py-20 bg-[#F4F6F9] dark:bg-[#070B14] border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  {/* Left Mission Copy */}
                  <div className="lg:col-span-6 space-y-4">
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
                      Our <span className="text-[#1D5B96] dark:text-orange-400">Mission</span>
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Our mission is to provide the most dependable road logistics experience across
                      India. By having the right fleet lineup (6ft to 48ft, 0 to 70 tons),
                      experienced dispatch people, and strict safety processes in place, we deliver
                      a freight service trusted by over 1,400+ manufacturing and pharmaceutical
                      clients. We offer a comprehensive range of commercial trucks and direct
                      interstate solutions to meet every plant and warehouse schedule—anywhere,
                      anytime across all 28 states &amp; districts.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('about')}
                        className="inline-flex items-center gap-2 bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold text-sm px-6 py-3 rounded-md transition-all"
                      >
                        <span>Read Our 8-Year Story</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Right 2x2 Fleet Collage (4 Distinct Non-Repeating Images) */}
                  <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-4">
                    <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                      <FleetPhoto
                        sources={IMAGES.missionLogisticsHub}
                        alt="Automated Industrial & Pharma Warehouse Racks"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                      <FleetPhoto
                        sources={IMAGES.missionHighwayFleet}
                        alt="Long-Haul Interstate Commercial Truck"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                      <FleetPhoto
                        sources={IMAGES.missionCargoLoading}
                        alt="Factory Gate-In & Palletized Loading Operations"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                      <FleetPhoto
                        sources={IMAGES.missionHeavyTrailer}
                        alt="48ft Multi-Axle Heavy Freight Corridor"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Service Pillars Matrix */}
            <div className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                    End-to-End Logistics Architecture
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1.5">
                    Core Fleet &amp; Supply Chain Capabilities
                  </h2>
                </div>
                <div className="inline-flex rounded-lg bg-white dark:bg-[#11192E] p-1 border border-slate-200 dark:border-slate-800 shadow-sm">
                  {[
                    { id: 'fleet' as const, label: '6ft–48ft Fleet Lineup' },
                    { id: 'pharma' as const, label: 'Pharma & Factory SOP' },
                    { id: 'network' as const, label: '28 States Coverage' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setHomePillarTab(tab.id)}
                      className={
                        homePillarTab === tab.id
                          ? 'px-3.5 py-2 rounded-md text-xs font-bold bg-[#0F172A] dark:bg-orange-600 text-white transition-all'
                          : 'px-3.5 py-2 rounded-md text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all'
                      }
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {homePillarTab === 'fleet' && (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-orange-500 rounded-xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                          6ft – 14ft • 0 – 5 Tons
                        </span>
                        <Truck className="w-4 h-4 text-slate-400" />
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                        Light &amp; Regional LCVs
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Rapid plant-to-depot and pharma distributor vehicles for urgent carton
                        loads, medical boxes, and industrial spares.
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">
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

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-600 rounded-xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          17ft – 32ft • 5 – 25 Tons
                        </span>
                        <ShieldCheck className="w-4 h-4 text-slate-400" />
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
                      <span className="text-xs font-semibold text-slate-500">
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

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-emerald-600 rounded-xl p-6 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                          24ft – 48ft • 16 – 70 Tons
                        </span>
                        <Scale className="w-4 h-4 text-slate-400" />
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
                      <span className="text-xs font-semibold text-slate-500">Up to 70 Tons Haul</span>
                      <button
                        type="button"
                        onClick={() => navigateTo('fleet')}
                        className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                      >
                        Specs <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {homePillarTab === 'pharma' && (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-emerald-600 rounded-xl p-6 shadow-sm">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      480+ Pharma Clients
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
                      Sanitized Dry-Box Formulations Transit
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Zero-moisture, odor-checked 14ft–32ft closed containers with numbered door
                      seals for APIs, tablets, and healthcare supplies.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-orange-500 rounded-xl p-6 shadow-sm">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      620+ Manufacturing Plants
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
                      JIT Factory Gate-In &amp; Heavy Machinery
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Scheduled shift reporting and heavy 40ft–48ft trailer haulage up to 70 tons
                      for steel, automotive, and engineering units.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-600 rounded-xl p-6 shadow-sm">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      300+ Bulk &amp; C&amp;F Shippers
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
                      Direct Point-to-Point Depot Replenishment
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Zero hub transshipment or cargo mixing from factory loading dock straight to
                      regional C&amp;F warehouses across India.
                    </p>
                  </div>
                </div>
              )}

              {homePillarTab === 'network' && (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-orange-500 rounded-xl p-6 shadow-sm">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      All 28 States &amp; 8 UTs
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
                      780+ Districts Connected by Road
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Direct highway coverage from Baddi, Delhi NCR, and Gujarat to Hyderabad,
                      Bangalore, Chennai, Kolkata, Sikkim, and Guwahati.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-emerald-600 rounded-xl p-6 shadow-sm">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      &lt; 2 Hrs Dispatch Desk
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
                      Rapid Vehicle Placement &amp; E-Way Support
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Immediate vehicle registration, KYC driver details, and National Permit
                      verification shared prior to gate-in.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-600 rounded-xl p-6 shadow-sm">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      99.4% Safe Delivery
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-2">
                      24/7 Control Tower &amp; Digital POD
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      Live transit milestone tracking and instant Proof of Delivery submission for
                      your ERP and billing reconciliation.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Enterprise Dispatch Standards on Home */}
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
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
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

                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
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

                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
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

                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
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

                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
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

                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6">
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
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 2: ABOUT US                                                    */}
        {/* =================================================================== */}
        {currentActivePage === 'about' && (
          <section className="block w-full">
            {/* Dedicated Full-Width About Us Hero Banner (Left-Aligned Layout) */}
            <div className="relative w-full min-h-[340px] sm:min-h-[410px] flex items-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.aboutHeroBanner}
                alt="Sankalp Freightways 8 Years Road Logistics Excellence"
                className="absolute inset-0 w-full h-full object-cover object-center"
                eager
              />
              <div className="absolute inset-0 bg-[#07111F]/75 lg:bg-gradient-to-r lg:from-[#07111F]/90 lg:via-[#07111F]/60 lg:to-[#07111F]/25" />

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
                <div className="max-w-3xl mr-auto text-left">
                  <div className="inline-flex items-center gap-2 text-xs text-slate-300 mb-4 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/15">
                    <button
                      type="button"
                      onClick={() => navigateTo('home')}
                      className="hover:text-white font-semibold"
                    >
                      Home
                    </button>
                    <span>/</span>
                    <span className="text-orange-400 font-bold">About Us</span>
                  </div>

                  <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-orange-400 mb-2">
                    Company Profile • 8 Years Road Logistics Legacy
                  </span>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight drop-shadow-md">
                    8 Years of Road Logistics Expertise for Manufacturing &amp; Pharma.
                  </h1>

                  <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mt-4 leading-relaxed">
                    Trusted by over <strong className="text-white">1,400+ existing clients</strong>{' '}
                    across India, Sankalp Freightways provides reliable, compliant, and scalable
                    road transport for factories, pharmaceutical companies, and bulk supply chains.
                  </p>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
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
                    <div className="p-4 rounded-xl bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-orange-500">8+ Yrs</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Industry Expertise
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-slate-900 dark:text-white">1,400+</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Existing Clients
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                        6ft–48ft
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Truck Sizes</p>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800">
                      <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">0–70T</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Load Capacity
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg">
                    <FleetPhoto
                      sources={IMAGES.container32ft}
                      alt="Sankalp Freightways Industrial Truck Fleet"
                      className="w-full h-64 sm:h-72 object-cover"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-500 shrink-0">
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
                    <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500 shrink-0">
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
              <div className="grid sm:grid-cols-3 gap-6 mb-14">
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-emerald-500 rounded-xl p-6">
                  <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                    480+
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                    Pharmaceutical &amp; API Manufacturers
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Formulation plants, bulk drug units, and healthcare distributors relying on our
                    sealed 14ft–32ft closed containers.
                  </p>
                </div>
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-orange-500 rounded-xl p-6">
                  <span className="text-2xl font-extrabold text-orange-500">620+</span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                    Manufacturing &amp; Engineering Units
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Steel, auto-component, electrical, and heavy machinery manufacturers shipping up
                    to 70 tons across Indian states.
                  </p>
                </div>
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-600 rounded-xl p-6">
                  <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                    300+
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2">
                    FMCG, Chemical &amp; Packaging Brands
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    Regional warehouses and C&amp;F networks scheduling daily 6ft–32ft point-to-point
                    highway dispatches.
                  </p>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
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
                  className="shrink-0 bg-orange-600 hover:bg-orange-700 text-white font-bold px-7 py-4 rounded-lg shadow-sm transition-all"
                >
                  Contact Dispatch Desk
                </button>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 3: OUR FLEET (6ft – 48ft Vehicles, 0 – 70 Tons Capacity)       */}
        {/* =================================================================== */}
        {currentActivePage === 'fleet' && (
          <section className="block w-full">
            {/* Dedicated Full-Width Our Fleet Hero Banner (Right-Side Text Alignment) */}
            <div className="relative w-full min-h-[340px] sm:min-h-[410px] flex items-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.fleetHeroBanner}
                alt="Sankalp Freightways 6ft to 48ft Commercial Truck Lineup"
                className="absolute inset-0 w-full h-full object-cover object-left lg:object-[25%_50%]"
                eager
              />
              <div className="absolute inset-0 bg-[#07111F]/70 lg:bg-gradient-to-l lg:from-[#07111F]/90 lg:via-[#07111F]/55 lg:to-transparent" />

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
                <div className="max-w-3xl ml-auto text-right flex flex-col items-end">
                  <div className="inline-flex items-center gap-2 text-xs text-slate-300 mb-4 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/15">
                    <button
                      type="button"
                      onClick={() => navigateTo('home')}
                      className="hover:text-white font-semibold"
                    >
                      Home
                    </button>
                    <span>/</span>
                    <span className="text-orange-400 font-bold">Our Fleet</span>
                  </div>

                  <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-orange-400 mb-2">
                    6ft – 32ft &amp; 48ft Vehicle Lineup • Pan-India Permit Ready
                  </span>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight drop-shadow-md">
                    Commercial Fleet Lineup (0 – 70 Tons Capacity)
                  </h1>

                  <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mt-4 leading-relaxed">
                    From nimble <strong className="text-white">6ft light commercial vehicles</strong>{' '}
                    to <strong className="text-white">48ft heavy-duty trailers</strong> capable of
                    hauling up to <strong className="text-white">70 tons</strong> across all 28
                    states &amp; districts.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                      className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-lg transition-all cursor-pointer touch-manipulation"
                    >
                      <span>Book 6ft – 48ft Fleet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              {/* Detailed 4-Category Fleet Grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-14">
                {/* Fleet Card 1: 6ft - 14ft */}
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.lightFeeder}
                        alt="6ft to 14ft Light Commercial Vehicles"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-orange-600 text-white shadow">
                          Length: 6ft – 14ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 0 – 5 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        Light Commercial Vehicles (LCVs &amp; Mini Trucks)
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Compact, high-agility vehicles engineered for rapid intra-city and regional
                        factory-to-depot dispatches, pharma distributor drops, and urgent spare
                        parts.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 block">Available Lengths</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            6ft, 7ft, 8ft, 10ft, 14ft
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Payload Range</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            0.5 Ton up to 5 Tons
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
                      className="w-full py-3.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book 6ft – 14ft Fleet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fleet Card 2: 17ft - 32ft Closed Containers */}
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.pharmaReefer}
                        alt="17ft to 32ft Closed Container Trucks"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-blue-600 text-white shadow">
                          Length: 17ft – 32ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 5 – 25 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        Closed Containers (17ft, 20ft, 24ft &amp; 32ft SXL/MXL)
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        All-weather, lockable steel containers designed for moisture-sensitive
                        pharmaceutical consignments, finished consumer products, and high-value
                        electronics.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 block">Available Lengths</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            17ft, 20ft, 24ft, 32ft
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Payload Range</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            5 Tons up to 25 Tons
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
                      className="w-full py-3.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book 17ft – 32ft Container</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fleet Card 3: 24ft - 32ft Multi-Axle Heavy Open Trucks */}
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.container32ft}
                        alt="24ft to 32ft Multi-Axle Open Body Trucks"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-emerald-600 text-white shadow">
                          Length: 24ft – 32ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 16 – 40 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        Heavy Multi-Axle &amp; Open-Body Trucks
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        High-payload 10, 12, 14, and 16-wheeler trucks built for heavy manufacturing
                        raw materials, chemical drums, bagged commodities, and crane-loaded goods.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 block">Available Lengths</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            24ft, 28ft, 32ft Open/Taurus
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Payload Range</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            16 Tons up to 40 Tons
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
                      className="w-full py-3.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book Multi-Axle Fleet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Fleet Card 4: 40ft - 48ft Heavy Trailers (Up to 70 Tons) */}
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.heavyFlatbed}
                        alt="40ft to 48ft Heavy Flatbed and Low-Bed Trailers"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-purple-600 text-white shadow">
                          Length: 40ft – 48ft
                        </span>
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-[#0F172A]/90 text-white border border-slate-700">
                          Capacity: 25 – 70 Tons
                        </span>
                      </div>
                    </div>
                    <div className="p-7">
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                        48ft Flatbed, Semi-Bed &amp; Low-Bed Trailers
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        Extra-long 40ft to 48ft heavy-duty trailers engineered for oversized factory
                        machinery, structural steel, turbines, transformers, and heavy project cargo
                        up to 70 tons.
                      </p>
                      <div className="grid grid-cols-2 gap-3 mt-5 pt-5 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <div>
                          <span className="text-slate-500 block">Available Lengths</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            40ft &amp; 48ft Long Trailers
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Payload Range</span>
                          <strong className="text-slate-900 dark:text-white text-sm">
                            25 Tons up to 70 Tons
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
                      className="w-full py-3.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Book 48ft Heavy Trailer</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 6ft - 48ft Vehicle Length & Load Capacity Reference Chart */}
              <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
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
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#070B14]/50">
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
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#070B14]/50">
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
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#070B14]/50">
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
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#070B14]/50">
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
                      <tr className="hover:bg-slate-50 dark:hover:bg-[#070B14]/50">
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
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 4: INDUSTRIES WE SERVE                                         */}
        {/* =================================================================== */}
        {currentActivePage === 'industries' && (
          <section className="block w-full">
            {/* Dedicated Full-Width Industries We Serve Hero Banner (Right-Aligned Layout) */}
            <div className="relative w-full min-h-[340px] sm:min-h-[410px] flex items-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.industriesHeroBanner}
                alt="Manufacturing and Pharmaceutical Supply Chain Logistics"
                className="absolute inset-0 w-full h-full object-cover object-left lg:object-[25%_50%]"
                eager
              />
              <div className="absolute inset-0 bg-[#07111F]/70 lg:bg-gradient-to-l lg:from-[#07111F]/90 lg:via-[#07111F]/60 lg:to-transparent" />

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
                <div className="max-w-3xl ml-auto text-right flex flex-col items-end">
                  <div className="inline-flex items-center gap-2 text-xs text-slate-300 mb-4 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/15">
                    <button
                      type="button"
                      onClick={() => navigateTo('home')}
                      className="hover:text-white font-semibold"
                    >
                      Home
                    </button>
                    <span>/</span>
                    <span className="text-emerald-400 font-bold">Industries We Serve</span>
                  </div>

                  <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-400 mb-2">
                    Sector Specialization • 1,400+ Active B2B Clients
                  </span>

                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight drop-shadow-md">
                    Manufacturing, Pharmaceuticals &amp; Industrial Goods.
                  </h1>

                  <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mt-4 leading-relaxed">
                    Serving <strong className="text-white">1,400+ clients</strong> with specialized
                    road logistics tailored to strict factory production schedules and
                    pharmaceutical handling standards across all 28 states &amp; districts.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                      className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-lg transition-all cursor-pointer touch-manipulation"
                    >
                      <span>Request Sector Fleet Support</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              {/* Core 2 Specialties: Pharmaceuticals & Manufacturing with Dedicated Visual Showcases */}
              <div className="grid lg:grid-cols-2 gap-8 mb-14">
                {/* Core Specialty #1: Pharmaceuticals & Healthcare */}
                <div className="bg-white dark:bg-[#11192E] border-2 border-emerald-500/40 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.industryPharmaShowcase}
                        alt="Pharmaceuticals and Healthcare Sanitized Closed Container Logistics"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#091526]/85 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded bg-emerald-600 text-white shadow">
                          Core Specialty #1
                        </span>
                        <span className="text-xs font-bold px-3 py-1 rounded bg-[#0F172A]/90 text-emerald-300 border border-emerald-500/40">
                          480+ Pharma Clients
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-2.5 text-white">
                        <Pill className="w-5 h-5 text-emerald-400 shrink-0" />
                        <span className="text-xs sm:text-sm font-bold">
                          Sanitized 14ft – 32ft Closed Dry-Box Containers (0 – 25 Tons)
                        </span>
                      </div>
                    </div>

                    <div className="p-7 sm:p-8">
                      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        Pharmaceuticals &amp; Healthcare Supply
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                        Dedicated sanitized closed containers (14ft to 32ft) for Active
                        Pharmaceutical Ingredients (APIs), formulations, medical devices, and
                        hospital supplies moving from pharma hubs to C&amp;F agents nationwide.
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
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Zero-mix
                          dedicated FTL transit straight to C&amp;F depots &amp; hospitals
                        </li>
                      </ul>
                      <div className="mt-5 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-emerald-700 dark:text-emerald-300 block mb-1">
                          Pharmaceutical Cargo Handled:
                        </strong>
                        Tablets, Capsules, Injectables, Syrups, Bulk APIs, Excipients, Surgical &amp;
                        Diagnostic Kits, Nutraceuticals, and Hospital Consumables (480+ Active
                        Pharma Clients).
                      </div>
                      <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                        <strong className="text-slate-900 dark:text-white block">
                          How We Execute Pharma Dispatches:
                        </strong>
                        <p>
                          1. Cleanroom-grade floor inspection &amp; zero-odor clearance before gate-in.
                        </p>
                        <p>
                          2. Tamper-evident numbered door seals logged on LR &amp; E-Way Bill.
                        </p>
                        <p>
                          3. Direct non-stop plant-to-C&amp;F transit with zero hub transshipment.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="px-7 sm:px-8 pb-7">
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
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
                </div>

                {/* Core Specialty #2: Manufacturing & Heavy Engineering */}
                <div className="bg-white dark:bg-[#11192E] border-2 border-orange-500/40 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.industryManufacturingShowcase}
                        alt="Manufacturing and Heavy Engineering Industrial Plant Fleet"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#091526]/85 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded bg-orange-600 text-white shadow">
                          Core Specialty #2
                        </span>
                        <span className="text-xs font-bold px-3 py-1 rounded bg-[#0F172A]/90 text-orange-300 border border-orange-500/40">
                          620+ Mfg Plants
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-2.5 text-white">
                        <Factory className="w-5 h-5 text-orange-400 shrink-0" />
                        <span className="text-xs sm:text-sm font-bold">
                          14ft – 48ft Multi-Axle &amp; Heavy Trailers (Up to 70 Tons)
                        </span>
                      </div>
                    </div>

                    <div className="p-7 sm:p-8">
                      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        Manufacturing &amp; Heavy Engineering
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                        End-to-end inbound raw material and outbound finished goods transport for
                        manufacturing plants using 14ft to 48ft multi-axle trucks and heavy trailers
                        up to 70 tons.
                      </p>
                      <ul className="space-y-2.5 mt-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> JIT
                          (Just-In-Time) factory gate placement to prevent line stoppages
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> Heavy
                          machinery, steel coils, castings &amp; plant equipment up to 70T
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> Dedicated
                          monthly contract fleets &amp; on-demand FTL support
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" /> Overhead
                          EOT crane-compatible open decks, flatbed &amp; low-bed trailers
                        </li>
                      </ul>
                      <div className="mt-5 p-4 rounded-xl bg-orange-500/5 border border-orange-500/20 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-orange-700 dark:text-orange-300 block mb-1">
                          Manufacturing &amp; Industrial Cargo Handled:
                        </strong>
                        CNC Machines, Transformers, Boilers, Turbines, Structural Steel, HR/CR
                        Coils, Foundry Castings, Industrial Valves, Motors &amp; Factory Assemblies
                        (620+ Mfg Plants).
                      </div>
                      <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                        <strong className="text-slate-900 dark:text-white block">
                          How We Execute Factory &amp; Heavy Dispatches:
                        </strong>
                        <p>
                          1. Shift-aligned gate-in reporting so production &amp; crane bays stay on schedule.
                        </p>
                        <p>
                          2. Heavy wooden chocks, steel-chain lashing &amp; double waterproof tarpaulins.
                        </p>
                        <p>
                          3. Multi-axle &amp; 48ft trailer route clearance up to 70 tons across all 28 states.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="px-7 sm:px-8 pb-7">
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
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
              </div>

              {/* Other Goods & Industrial Sectors We Serve (With Distinct Photos & Explanations) */}
              <div className="mb-14">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      Multi-Industry Road Capability
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Other Goods &amp; Industrial Sectors We Serve
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    300+ Additional Commercial &amp; Industrial Clients
                  </span>
                </div>

                {/* Top 4 Visual Sector Cards with Unique Photos */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industryAutoShowcase}
                          alt="Automotive and Tier-1 Component Road Transport"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-blue-600 text-white">
                          14ft – 32ft SXL/MXL
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Cog className="w-5 h-5 text-blue-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Automotive &amp; Ancillaries
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Tier-1 &amp; Tier-2 component milk-runs, engine assemblies, tyres, and
                          sheet-metal parts across Pune, Chennai, NCR, Sanand, and Bangalore auto
                          clusters.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 2 – 25 Tons • JIT Shift Reporting
                      </p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industryChemicalShowcase}
                          alt="Chemicals Polymers and Industrial Packaging Fleet"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-purple-600 text-white">
                          17ft – 32ft Multi-Axle
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <FlaskConical className="w-5 h-5 text-purple-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Chemicals, Polymers &amp; Packaging
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Safe palletized resins, HDPE drums, adhesives, paints, and industrial
                          packaging rolls transported with trained commercial drivers and lashing.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 5 – 40 Tons • Spill-Safe Deck
                      </p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industryFmcgShowcase}
                          alt="FMCG and Consumer Goods Closed Container Transport"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-amber-600 text-white">
                          6ft – 32ft Closed Box
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <ShoppingBag className="w-5 h-5 text-amber-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            FMCG &amp; Consumer Goods
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          High-volume 6ft–32ft weatherproof closed containers for packaged foods,
                          beverages, personal care, and home appliances moving to regional hubs.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 0.5 – 25 Tons • High-Cube Load
                      </p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industrySolarInfraShowcase}
                          alt="Electricals Solar Modules and Heavy Infrastructure Trailers"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-cyan-600 text-white">
                          24ft – 48ft Trailers
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Cpu className="w-5 h-5 text-cyan-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Electricals, Solar &amp; Infra
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          HT/LT cable drums, switchgear panels, solar PV modules, inverters, and
                          substation equipment delivered across India up to 70 tons.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 10 – 70 Tons • Project ODC Ready
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom 4 Additional Specialized Industry Cards (Each with Unique Image & Detailed Explanation) */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industryTextileShowcase}
                          alt="Textiles Yarn and Garments Closed Container Transport"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-600 text-white">
                          17ft – 32ft High-Cube
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Layers className="w-5 h-5 text-emerald-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Textiles, Yarn &amp; Garments
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Moisture-protected closed-body dispatches for cotton bales, yarn cones,
                          woven fabrics, and export apparel from Surat, Tiruppur, Ludhiana, and
                          Ichalkaranji mills across India.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 5 – 25 Tons • High-Cube Sealed
                      </p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industryMetalsPipesShowcase}
                          alt="Metals Aluminium Coils and Industrial Pipes Heavy Trailer"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-orange-600 text-white">
                          32ft – 48ft Trailers
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Scale className="w-5 h-5 text-orange-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Metals, Aluminium &amp; Pipes
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Long-length MS/GI pipes, aluminium extrusions, ingots, TMT bars, and
                          rolled sheets secured with steel chocks and heavy chain lashing from
                          smelters to project sites.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-orange-600 dark:text-orange-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 20 – 70 Tons • Open &amp; Flatbed
                      </p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industryPaperPackagingShowcase}
                          alt="Paper Printing Rolls and Corrugated Cartons Transport"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-indigo-600 text-white">
                          14ft – 32ft Closed
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <FileSpreadsheet className="w-5 h-5 text-indigo-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Paper, Printing &amp; Cartons
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Duplex board rolls, kraft paper reels, pharma monocartons, and FMCG
                          corrugated boxes delivered crush-free and dry to converting &amp;
                          packaging plants.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 3 – 25 Tons • Zero-Moisture Deck
                      </p>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                        <FleetPhoto
                          sources={IMAGES.industryAgroFertilizerShowcase}
                          alt="Agro Processing Seeds and Fertilizers Multi-Axle Transport"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-rose-600 text-white">
                          10ft – 32ft Multi-Axle
                        </span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Truck className="w-5 h-5 text-rose-500 shrink-0" />
                          <h4 className="text-base font-bold text-slate-900 dark:text-white">
                            Agro-Processing &amp; Fertilizers
                          </h4>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          Bulk bagged seeds, crop protection inputs, drip irrigation pipes, and
                          processed food ingredients connected directly to district hubs across all
                          28 states.
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 pt-3 border-t border-slate-200 dark:border-slate-800">
                        Capacity: 3 – 40 Tons • Direct District Reach
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cargo Handling & Industrial Clusters Matrix */}
              <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      Cargo Handling Standards &amp; Industrial Corridors
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Recommended Fleet &amp; Safety Protocol by Industry
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                    className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all"
                  >
                    <span>Book Industry Fleet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-5 text-xs">
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                      Pharma &amp; Formulations
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      14ft – 32ft Closed Containers (0–25T)
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Sanitized dry-box containers with tamper-evident door seals, zero-moisture
                      check, and direct C&amp;F depot delivery from Baddi, Ahmedabad, Hyderabad,
                      Haridwar &amp; Sikkim.
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                      Factory Raw &amp; Finished Goods
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      17ft – 32ft SXL/MXL &amp; Taurus (7–40T)
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Palletized, drummed, or crated industrial goods moved with heavy-duty
                      tarpaulins, corner protectors, and scheduled factory gate-in across MIDC,
                      GIDC, and SIPCOT estates.
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#070B14] border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                      Heavy Machinery &amp; Steel
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      40ft – 48ft Flatbed &amp; Low-Bed (25–70T)
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      Crane-accessible open trailers with steel-chain lashing, wooden chocks, and
                      interstate ODC route clearance up to 70 tons across all 28 states.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 5: OUR NETWORK (Full India Map & All-State Road Coverage)      */}
        {/* =================================================================== */}
        {currentActivePage === 'network' && (
          <section className="block w-full">
            {/* Dedicated Full-Width Our Network Hero Banner (Centered Highway & Map Layout) */}
            <div className="relative w-full min-h-[340px] sm:min-h-[410px] flex items-center justify-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.networkHeroBanner}
                alt="Pan-India National Highway Freight Network Across All 28 States"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
                eager
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#07111F]/80 via-[#07111F]/70 to-[#07111F]/90" />

              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
                <div className="inline-flex items-center gap-2 text-xs text-slate-300 mb-4 bg-white/10 backdrop-blur-sm px-3.5 py-1 rounded-full border border-white/15">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="hover:text-white font-semibold"
                  >
                    Home
                  </button>
                  <span>/</span>
                  <span className="text-sky-400 font-bold">Our Network</span>
                </div>

                <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-sky-400 mb-2">
                  Pan-India Road Connectivity • 28 States &amp; 780+ Districts
                </span>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight drop-shadow-md">
                  All-State Road Access Across Every Corner of India.
                </h1>

                <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto mt-4 leading-relaxed">
                  If your manufacturing plant, warehouse, or pharma customer has road access
                  anywhere in India, our <strong className="text-white">6ft–48ft fleet</strong>{' '}
                  delivers directly to their doorstep.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                        Pan-India National Highway Network
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        28 States • All Districts (780+ Districts) • Direct Point-to-Point Road Service
                      </p>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-[#070B14] rounded-xl p-3 border border-slate-200 dark:border-slate-800">
                    <IndiaNetworkMapSVG variant="network" />
                  </div>
                </div>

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
                            ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 text-white shadow-sm'
                            : 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#11192E] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }
                      >
                        {z.label}
                      </button>
                    ))}
                  </div>

                  {(networkZone === 'all' || networkZone === 'south') && (
                    <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                        South India Hub &amp; Corridors
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Karnataka (Bangalore, Hubli, Belgaum &amp; all districts), Tamil Nadu
                        (Chennai, Coimbatore, Hosur &amp; all districts), Telangana (Hyderabad
                        Pharma City &amp; all districts), Andhra Pradesh (Vizag, Sri City &amp; all
                        districts), Kerala (Kochi &amp; all districts).
                      </p>
                    </div>
                  )}

                  {(networkZone === 'all' || networkZone === 'west') && (
                    <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                        West &amp; Central Industrial Belt
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Maharashtra (Mumbai, Pune, Aurangabad, Nagpur &amp; all districts), Gujarat
                        (Ahmedabad, Vadodara, Ankleshwar, Vapi, Rajkot &amp; all districts), Madhya
                        Pradesh (Indore, Pithampur &amp; all districts), Chhattisgarh, Goa.
                      </p>
                    </div>
                  )}

                  {(networkZone === 'all' || networkZone === 'north') && (
                    <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                        North India &amp; Pharma Clusters
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Delhi NCR, Haryana (Gurugram, Manesar, Panipat &amp; all districts),
                        Himachal Pradesh (Baddi, Parwanoo), Uttarakhand (Haridwar, Rudrapur),
                        Punjab, Rajasthan, Uttar Pradesh, Jammu &amp; Kashmir.
                      </p>
                    </div>
                  )}

                  {(networkZone === 'all' || networkZone === 'east') && (
                    <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1.5">
                        East &amp; North-East Connectivity (7 Sisters + Sikkim)
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        West Bengal (Kolkata, Durgapur, Siliguri &amp; all districts), Odisha,
                        Jharkhand (Jamshedpur), Bihar, Sikkim (Rangpo Pharma Hub), Assam (Guwahati),
                        and all North-Eastern districts.
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm py-3.5 rounded-lg transition-all"
                  >
                    Check Fleet Availability for Your Route
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =================================================================== */}
        {/* PAGE 6: CONTACT US                                                  */}
        {/* =================================================================== */}
        {currentActivePage === 'contact' && (
          <section className="block w-full">
            {/* 1. Full-Bleed Dark Highway Hero Banner ("Get in Touch With Our Logistics Team") */}
            <div className="relative w-full min-h-[290px] sm:min-h-[350px] flex items-center justify-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.contactHeroBanner}
                alt="Sankalp Freightways Pan-India Highway Dispatch"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-50"
                eager
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070E1A]/80 via-[#070E1A]/75 to-[#070E1A]/90" />
              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
                  Get in Touch With Our Logistics Team
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-3 font-medium">
                  24/7 Pan-India Fleet Placement • Manufacturing &amp; Pharma Dispatch Desk (6ft – 48ft | 0 – 70 Tons)
                </p>
              </div>
            </div>

            {/* 2. "We Want to Hear From You!" Intro Band */}
            <div className="bg-[#F4F6F9] dark:bg-[#0B1120] border-b border-slate-200 dark:border-slate-800 py-10 sm:py-12 px-4 text-center">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
                  We Want to Hear <span className="text-[#1D5B96] dark:text-orange-400">From You!</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                  Need additional fleet details or have a shipment requirement across any of India’s
                  28 states &amp; districts? Leave a message or call our dispatch desk, and we’ll
                  get back to you as soon as possible.
                </p>
              </div>
            </div>

            {/* 3. Split Address, Dispatch Hours & Fleet Photo Showcase */}
            <div className="bg-white dark:bg-[#070B14] py-14 sm:py-16 border-b border-slate-200 dark:border-slate-800">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-12 gap-10 items-center">
                  {/* Left Column: Address, Mail, Phone & Dispatch Hours */}
                  <div className="md:col-span-6 space-y-6">
                    <div>
                      <h3 className="text-2xl font-extrabold text-[#0B2C52] dark:text-white mb-3">
                        Address:
                      </h3>
                      <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">
                        Bangalore, Karnataka — 560001
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        Pan-India Road Operations — All 28 States &amp; All Districts
                      </p>

                      <div className="mt-4 space-y-1.5 text-sm">
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="text-[#0B2C52] dark:text-white">Mail:</strong>{' '}
                          <a
                            href="mailto:dispatch@sankalpfreightways.in"
                            className="text-[#1D5B96] dark:text-orange-400 font-bold hover:underline"
                          >
                            dispatch@sankalpfreightways.in
                          </a>
                        </p>
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="text-[#0B2C52] dark:text-white">Phone:</strong>{' '}
                          <a
                            href="tel:+91XXXXXXXXXX"
                            className="text-[#1D5B96] dark:text-orange-400 font-bold hover:underline"
                          >
                            +91 XXXXX XXXXX
                          </a>
                        </p>
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="text-[#0B2C52] dark:text-white">WhatsApp:</strong>{' '}
                          <a
                            href="https://wa.me/910000000000?text=Hello%20Sankalp%20Freightways,%20I%20need%20a%20fleet%20for%20our%20shipment."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                          >
                            Chat with Fleet Desk (+91 XXXXX XXXXX)
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="pt-2">
                      <h3 className="text-2xl font-extrabold text-[#0B2C52] dark:text-white mb-3">
                        Dispatch &amp; Office Hours
                      </h3>
                      <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 max-w-xs">
                        <div className="flex justify-between">
                          <span className="font-medium">24/7 Highway Dispatch</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            Open 24 Hours
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Mon – Sat (Office Desk)</span>
                          <span>9:00 am – 8:00 pm</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium">Fleet Coverage</span>
                          <span>6ft – 48ft (0–70T)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Clean Framed Fleet / Corridor Photo */}
                  <div className="md:col-span-6">
                    <div className="rounded-lg overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 h-72 sm:h-80 bg-[#0F172A]">
                      <FleetPhoto
                        sources={IMAGES.container32ft}
                        alt="Sankalp Freightways 32ft High-Cube Fleet Hub"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Full-Width Deep Navy Contact Form Section */}
            <div
              id="quote-form-card"
              className="bg-[#09325C] dark:bg-[#081224] text-white py-16 sm:py-20"
            >
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    Contact <span className="text-[#38BDF8]">Form</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-200 mt-2">
                    Share your pickup/destination state and vehicle size (6ft – 48ft | 0 – 70 Tons)
                    for immediate fleet placement.
                  </p>
                </div>

                {selectedFleetBanner && !submittedRef && (
                  <div className="mb-6 p-3.5 rounded-md bg-white/10 border border-white/25 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-4 h-4 text-orange-400 shrink-0" />
                      <span className="text-xs sm:text-sm font-extrabold text-white">
                        Selected Fleet: {selectedFleetBanner}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#09325C] bg-white px-3 py-1.5 rounded"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-orange-600" />
                      <span>Back</span>
                    </button>
                  </div>
                )}

                {!submittedRef ? (
                  <form onSubmit={handleQuoteSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="block text-xs font-bold text-white mb-1.5"
                        >
                          Your Name <span className="text-rose-400">*</span>
                        </label>
                        <input
                          ref={clientNameInputRef}
                          type="text"
                          id="client-name"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Rajesh Sharma"
                          className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="company-name"
                          className="block text-xs font-bold text-white mb-1.5"
                        >
                          Company / Plant Name <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="company-name"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Apex Pharma / Steel Pvt Ltd"
                          className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="phone-number"
                          className="block text-xs font-bold text-white mb-1.5"
                        >
                          Phone / WhatsApp <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone-number"
                          required
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="industry-select"
                          className="block text-xs font-bold text-white mb-1.5"
                        >
                          Industry / Goods Type <span className="text-rose-400">*</span>
                        </label>
                        <select
                          id="industry-select"
                          value={industrySelect}
                          onChange={(e) => setIndustrySelect(e.target.value)}
                          className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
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

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="pickup-city"
                          className="block text-xs font-bold text-white mb-1.5"
                        >
                          Pickup City &amp; State <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="pickup-city"
                          required
                          value={pickupCity}
                          onChange={(e) => setPickupCity(e.target.value)}
                          placeholder="e.g. Bangalore, Karnataka"
                          className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="drop-city"
                          className="block text-xs font-bold text-white mb-1.5"
                        >
                          Destination City &amp; State <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="drop-city"
                          required
                          value={dropCity}
                          onChange={(e) => setDropCity(e.target.value)}
                          placeholder="e.g. Hyderabad / Baddi / Mumbai"
                          className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="fleet-type-select"
                        className="block text-xs font-bold text-white mb-1.5"
                      >
                        Vehicle Size &amp; Load Capacity (6ft – 48ft | 0 – 70 Tons)
                      </label>
                      <select
                        id="fleet-type-select"
                        value={fleetTypeSelect}
                        onChange={(e) => setFleetTypeSelect(e.target.value)}
                        className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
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
                        className="block text-xs font-bold text-white mb-1.5"
                      >
                        Message / Cargo Notes
                      </label>
                      <textarea
                        id="cargo-notes"
                        rows={4}
                        value={cargoNotes}
                        onChange={(e) => setCargoNotes(e.target.value)}
                        placeholder="Exact weight (0–70 tons), loading date, or number of trucks required..."
                        className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold py-4 rounded-sm shadow-lg transition-all flex items-center justify-center gap-2 text-sm sm:text-base border border-white/15 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  <div className="p-8 rounded-lg bg-white text-slate-900 text-center space-y-3 shadow-xl">
                    <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h3 className="text-xl font-extrabold text-[#0B2C52]">
                      Fleet Enquiry Received!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-xl mx-auto">
                      Reference ID: <strong>{submittedRef.refId}</strong> — Thank you,{' '}
                      <strong>{submittedRef.name}</strong> ({submittedRef.company}). Our dispatch
                      desk is verifying{' '}
                      <strong className="text-[#1D5B96]">{submittedRef.fleetType}</strong>{' '}
                      availability for{' '}
                      <strong>
                        {submittedRef.pickup} → {submittedRef.drop}
                      </strong>
                      .
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                      <a
                        href="tel:+91XXXXXXXXXX"
                        className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-5 py-2.5 rounded-md"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>Call Dispatch Now (+91 XXXXX XXXXX)</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetQuoteForm}
                        className="text-xs font-bold text-[#1D5B96] hover:underline px-3 py-2"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 5. Bottom White Callout Strip */}
            <div className="bg-white dark:bg-[#0B1120] py-8 px-4 text-center border-b border-slate-200 dark:border-slate-800">
              <p className="text-sm sm:text-base font-bold tracking-wide text-slate-800 dark:text-slate-200 uppercase">
                CALL SANKALP FREIGHTWAYS TODAY ON{' '}
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="text-[#1D5B96] dark:text-orange-400 font-extrabold hover:underline"
                >
                  +91 XXXXX XXXXX
                </a>{' '}
                AND LET US TAKE CARE OF YOUR FREIGHT.
              </p>
            </div>
          </section>
        )}
      </main>

      {/* ===================================================================== */}
      {/* FULL 4-COLUMN CORPORATE FOOTER (ALL 6 PAGES LINKED)                   */}
      {/* ===================================================================== */}
      <footer className="bg-[#0B1120] border-t border-slate-800 text-slate-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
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
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white">Pages</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {VALID_PAGES.map((p, idx) => (
                  <li key={p}>
                    <button
                      type="button"
                      onClick={() => navigateTo(p)}
                      className="hover:text-orange-400 transition-colors"
                    >
                      {idx + 1}. {PAGE_LABELS[p]}
                    </button>
                  </li>
                ))}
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

      {/* LEGAL MODAL */}
      {legalModalType && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLegalModalType(null);
          }}
        >
          <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[85vh] flex flex-col">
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
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#070B14] dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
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
                </>
              )}
            </div>
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-all"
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
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-orange-600 hover:bg-orange-700 text-white shadow-xl transition-all hover:scale-105"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
=======
import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import ContactDispatchSection from './components/ContactDispatchSection';
import FaqSection from './components/FaqSection';
import FleetSection from './components/FleetSection';
import IndiaConnectivityMap from './components/IndiaConnectivityMap';
import ResilientImage from './components/ResilientImage';
import { SECTOR_CAPABILITIES } from './data/logisticsData';

const CLIENT_CASE_STUDIES = [
  {
    client: 'MedAxis Formulations Ltd.',
    corridor: 'Baddi, Himachal Pradesh to Hyderabad & Bengaluru',
    fleetUsed: '32ft GDP Refrigerated Containers · 16 Tons',
    outcome:
      'Maintained uninterrupted 2°C–8°C thermal compliance across 420+ interstate dispatches over 36 months with zero temperature excursions.',
  },
  {
    client: 'Vardhman Precision Forgings Pvt. Ltd.',
    corridor: 'Pune Chakan, Maharashtra to Chennai & Jamshedpur',
    fleetUsed: '48ft Multi-Axle Flatbed Trailers · 58 Tons',
    outcome:
      'Executed multi-state plant machinery and CNC press transfers across 1,850 km highway corridors with scheduled gate-to-bay crane coordination.',
  },
  {
    client: 'Navkar API & Intermediates',
    corridor: 'Ankleshwar, Gujarat to Visakhapatnam & Sikkim',
    fleetUsed: '14ft Feeders & 32ft SXL Closed Containers',
    outcome:
      'Unified short-haul feeder pickups and long-haul interstate line-haul under a single dispatch desk serving 14 regional pharma depots.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [preselectedOriginState, setPreselectedOriginState] = useState('');
  const [preselectedVehicleLength, setPreselectedVehicleLength] = useState('');

  const scrollToContact = (originState?: string, vehicleLength?: string) => {
    if (originState) setPreselectedOriginState(originState);
    if (vehicleLength) setPreselectedVehicleLength(vehicleLength);
    setMobileMenuOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-slate-900"
          >
            Sankalp Freightways
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              href="#fleet"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              Fleet
            </a>
            <a
              href="#sectors"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              Sectors
            </a>
            <a
              href="#network"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              India Network
            </a>
            <a
              href="#track-record"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              Track Record
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-slate-900 hover:underline hover:underline-offset-4"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToContact()}
              className="whitespace-nowrap shrink-0 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              Request Fleet
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-slate-200 bg-white px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a
                href="#fleet"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Fleet
              </a>
              <a
                href="#sectors"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Sectors
              </a>
              <a
                href="#network"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                India Network
              </a>
              <a
                href="#track-record"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Track Record
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-slate-900"
              >
                Contact
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {/* Hero Section: 2-Column Split + Full-Width KPI Strip */}
        <section className="bg-white pt-10 pb-16 lg:pt-14 lg:pb-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
                  <span className="font-semibold text-sky-700">
                    Manufacturing &amp; Pharma Road Logistics
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>28 States &amp; 8 Union Territories</span>
                </div>

                <h1
                  className="mt-4 font-display font-bold tracking-tight text-slate-900"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                    lineHeight: 1.06,
                    textWrap: 'balance',
                  }}
                >
                  Pan-India road connectivity for manufacturing and pharma cargo.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  From 6ft urban feeders to 32ft closed containers and 48ft heavy trailers carrying up to 70 tons, we move industrial machinery, raw materials, and temperature-sensitive pharmaceuticals to every Indian state by road.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                  >
                    <span className="whitespace-nowrap">
                      Schedule Dispatch Inquiry
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>

                  <a
                    href="#network"
                    className="whitespace-nowrap text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-900 hover:decoration-slate-900"
                  >
                    Inspect India Connectivity Map
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[320px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 lg:min-h-[460px]">
                  <ResilientImage
                    src="/src/assets/images/hero_freight_highway_1797397012720.jpg"
                    alt="Heavy-duty multi-axle commercial container freight truck operating on an Indian national expressway at dawn"
                    fallbackLabel="Pan-India Highway Freight Fleet"
                    className="h-full w-full object-cover lg:h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent p-6 text-white">
                    <p className="font-mono text-xs text-sky-300">
                      National Expressway Line-Haul
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-100">
                      6ft – 32ft Closed Containers &amp; 48ft Heavy Trailers · Direct State-to-State Dispatch
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Proof & Capacity Strip */}
            <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-6 divide-y divide-slate-200 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                <div className="pt-2 sm:pt-0 lg:pr-6">
                  <p className="font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    1,400+
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Existing Enterprise Clients
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Manufacturing plants &amp; pharma shippers
                  </p>
                </div>

                <div className="pt-2 sm:pt-0 lg:px-6">
                  <p className="font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    8 Years
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Road Freight Expertise
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Interstate corridor &amp; compliance operations
                  </p>
                </div>

                <div className="pt-4 sm:pt-0 lg:px-6">
                  <p className="font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    6ft – 48ft
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Vehicle Length Range
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    6ft – 32ft containers &amp; 48ft trailers
                  </p>
                </div>

                <div className="pt-4 sm:pt-0 lg:pl-6">
                  <p className="font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                    0 – 70 Tons
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    Certified Payload Capacity
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Micro-batches to heavy multi-axle cargo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fleet Showcase (6ft-32ft, 48ft, 0-70 Tons) */}
        <FleetSection
          onSelectFleetForInquiry={(vehicleLength) =>
            scrollToContact(undefined, vehicleLength)
          }
        />

        {/* Manufacturing & Pharma Sector Capabilities */}
        <section
          id="sectors"
          className="border-t border-slate-200 bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-sky-700">
                Industry Focus
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Purpose-built road operations for manufacturing and pharma
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Every lane is engineered around factory dock schedules, cleanroom protocols, and interstate border clearances across India.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {SECTOR_CAPABILITIES.map((item) => (
                <div
                  key={item.index}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                      <span className="font-semibold text-sky-700">
                        {item.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.sector}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900">
                      {item.headline}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-sm text-slate-700">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-slate-900"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive All-India Road Connectivity Map */}
        <IndiaConnectivityMap
          onSelectLaneForInquiry={(originState) =>
            scrollToContact(originState, undefined)
          }
        />

        {/* Track Record & Client Proof (Adjacent to Claims) */}
        <section
          id="track-record"
          className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-wider text-sky-700">
                  Operational Track Record
                </p>
                <h2
                  className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Trusted by 1,400+ manufacturing and pharmaceutical enterprises
                </h2>
              </div>
              <p className="font-mono text-xs text-slate-500">
                8 Years Pan-India Road Execution · Zero Subcontract Blind Spots
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {CLIENT_CASE_STUDIES.map((cs) => (
                <article
                  key={cs.client}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
                >
                  <div>
                    <p className="font-mono text-xs text-sky-700">
                      {cs.fleetUsed}
                    </p>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900">
                      {cs.client}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {cs.corridor}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {cs.outcome}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => scrollToContact()}
                      className="text-xs font-semibold text-slate-900 transition-colors hover:text-sky-700"
                    >
                      Inquire for similar lane coverage
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Operational FAQ */}
        <FaqSection onScrollToContact={() => scrollToContact()} />

        {/* Contact & Dispatch Inquiry */}
        <ContactDispatchSection
          preselectedOriginState={preselectedOriginState}
          preselectedVehicleLength={preselectedVehicleLength}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-10 text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="font-display text-base font-bold text-white">
              Sankalp Freightways
            </p>
            <p className="mt-1 text-xs text-slate-400">
              All-India Manufacturing &amp; Pharmaceutical Road Logistics · Brand crest ready for official logo update
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#fleet" className="hover:text-white">
              Fleet (6ft–48ft)
            </a>
            <a href="#network" className="hover:text-white">
              India Connectivity
            </a>
            <a href="#track-record" className="hover:text-white">
              1,400+ Clients
            </a>
            <a href="#faq" className="hover:text-white">
              FAQ
            </a>
            <a href="#contact" className="hover:text-white">
              Dispatch Desk
            </a>
            <span className="text-slate-500">
              © {new Date().getFullYear()} Sankalp Freightways
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
>>>>>>> origin/main
