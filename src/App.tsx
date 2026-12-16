import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import indiaMap from '@svg-maps/india';
import HomePage from './components/HomePage';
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

interface MapHub {
  name: string;
  x: number;
  y: number;
  major?: boolean;
  labelX: number;
  labelY: number;
  labelW: number;
  networkOnly?: boolean;
}

const INDIA_MAP_HUBS: MapHub[] = [
  { name: 'Jammu & Kashmir', x: 148, y: 88, labelX: 160, labelY: 77, labelW: 112 },
  { name: 'Amritsar / Punjab', x: 146, y: 138, labelX: 20, labelY: 127, labelW: 114 },
  { name: 'Baddi / HP', x: 184, y: 146, labelX: 196, labelY: 135, labelW: 78 },
  { name: 'Delhi NCR', x: 190, y: 206, major: true, labelX: 204, labelY: 195, labelW: 76 },
  { name: 'Jaipur', x: 158, y: 234, labelX: 90, labelY: 223, labelW: 56, networkOnly: true },
  { name: 'Lucknow', x: 266, y: 238, labelX: 278, labelY: 227, labelW: 66, networkOnly: true },
  { name: 'Ahmedabad', x: 96, y: 326, labelX: 6, labelY: 315, labelW: 78 },
  { name: 'Indore', x: 176, y: 336, labelX: 188, labelY: 325, labelW: 56 },
  { name: 'Nagpur', x: 228, y: 370, labelX: 240, labelY: 359, labelW: 60 },
  { name: 'Mumbai / Pune', x: 102, y: 418, major: true, labelX: -4, labelY: 407, labelW: 94 },
  { name: 'Kolkata', x: 412, y: 352, major: true, labelX: 424, labelY: 341, labelW: 62 },
  { name: 'Guwahati', x: 486, y: 250, labelX: 498, labelY: 239, labelW: 72 },
  { name: 'Hyderabad', x: 204, y: 468, major: true, labelX: 216, labelY: 457, labelW: 78 },
  { name: 'Vizag', x: 300, y: 466, labelX: 312, labelY: 455, labelW: 52, networkOnly: true },
  { name: 'Bengaluru', x: 172, y: 566, major: true, labelX: 84, labelY: 555, labelW: 76 },
  { name: 'Chennai', x: 236, y: 566, labelX: 248, labelY: 555, labelW: 66 },
  { name: 'Kochi', x: 152, y: 624, labelX: 82, labelY: 613, labelW: 56, networkOnly: true },
];

const IndiaNetworkMapSVG = memo(function IndiaNetworkMapSVG({
  variant = 'home',
}: {
  variant?: 'home' | 'network';
}) {
  const visibleHubs =
    variant === 'network'
      ? INDIA_MAP_HUBS
      : INDIA_MAP_HUBS.filter((h) => !h.networkOnly);

  return (
    <svg
      viewBox="-14 0 640 704"
      className={`w-full h-auto ${variant === 'home' ? 'max-h-[470px]' : 'max-h-[560px]'}`}
      role="img"
      aria-label="Original Map of India showing Pan-India Road Connectivity across 28 States"
    >
      {/* Real India State-by-State Map (@svg-maps/india) */}
      <g>
        {indiaMap.locations.map((loc: { id: string; name: string; path: string }) => (
          <path
            key={loc.id}
            d={loc.path}
            aria-label={loc.name}
            className="fill-sky-200/85 dark:fill-sky-950/65 stroke-[#1D5B96]/65 dark:stroke-sky-400/40 hover:fill-sky-300/85 dark:hover:fill-sky-900/65 transition-colors"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* Curved & Direct National Highway Corridors */}
      <g fill="none" strokeLinecap="round">
        {/* Major Golden Quadrilateral & Spine Corridors */}
        <g className="stroke-[#0369A1] dark:stroke-sky-400" strokeWidth="2" strokeOpacity="0.9">
          {/* North Spine: Jammu -> Amritsar / Baddi -> Delhi */}
          <path d="M 148 88 L 146 138 L 190 206" />
          <path d="M 184 146 L 190 206" />
          {/* Delhi -> Jaipur -> Ahmedabad -> Mumbai */}
          <path d="M 190 206 Q 130 250 96 326" />
          <path d="M 96 326 Q 94 372 102 418" />
          <path d="M 190 206 L 158 234 L 102 418" strokeOpacity="0.65" />
          {/* Delhi -> Lucknow -> Kolkata -> Guwahati */}
          <path d="M 190 206 Q 315 262 412 352" />
          <path d="M 412 352 Q 454 300 486 250" />
          {/* Mumbai -> Hyderabad -> Bengaluru -> Chennai */}
          <path d="M 102 418 Q 160 426 204 468" />
          <path d="M 102 418 Q 130 495 172 566" />
          <path d="M 204 468 L 172 566" />
          <path d="M 172 566 Q 204 560 236 566" />
          {/* Kolkata -> Vizag -> Hyderabad -> Bengaluru */}
          <path d="M 412 352 Q 320 420 204 468" />
          <path d="M 300 466 L 236 566" strokeOpacity="0.65" />
          <path d="M 172 566 L 152 624" strokeOpacity="0.75" />
        </g>

        {/* Central Cross-Country Feeders */}
        <g className="stroke-[#1D5B96] dark:stroke-sky-500" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.8">
          <path d="M 190 206 L 176 336 L 228 370 L 204 468" />
          <path d="M 102 418 L 228 370 L 412 352" />
        </g>
      </g>

      {/* Concentric Hub Dots & Crisp Pill Labels */}
      <g fontFamily="Inter, sans-serif">
        {visibleHubs.map((hub) => (
          <g key={hub.name}>
            {hub.major && (
              <circle
                cx={hub.x}
                cy={hub.y}
                r="11.5"
                className="fill-[#1D5B96]/20 dark:fill-sky-400/20"
              />
            )}
            <circle
              cx={hub.x}
              cy={hub.y}
              r={hub.major ? 7.5 : 5.5}
              className="fill-[#1D5B96]/25 dark:fill-sky-400/25 stroke-[#1D5B96]/70 dark:stroke-sky-400/60"
              strokeWidth="1.1"
            />
            <circle
              cx={hub.x}
              cy={hub.y}
              r={hub.major ? 4.8 : 3.4}
              className="fill-[#1D5B96] dark:fill-sky-500"
              stroke="#FFFFFF"
              strokeWidth="1.6"
            />

            {/* Pill Label */}
            <rect
              x={hub.labelX}
              y={hub.labelY}
              width={hub.labelW}
              height="20"
              rx="5"
              className="fill-white dark:fill-slate-900/95 stroke-[#1D5B96]/35 dark:stroke-slate-700"
              strokeWidth="1.1"
            />
            <text
              x={hub.labelX + hub.labelW / 2}
              y={hub.labelY + 13.5}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              className="fill-[#0B2C52] dark:fill-slate-100"
            >
              {hub.name}
            </text>
          </g>
        ))}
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
      isBackAction = false,
      presetIndustryValue: string | null = null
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

      if (presetIndustryValue) {
        setIndustrySelect(presetIndustryValue);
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
      className={`${theme === 'dark' ? 'dark ' : ''}min-h-screen w-full max-w-full flex flex-col bg-[#F4F6F9] text-slate-900 dark:bg-black dark:text-slate-100 antialiased selection:bg-sky-500 selection:text-white overflow-x-hidden transition-colors duration-200 pt-28`}
    >
      {/* ===================================================================== */}
      {/* 1. ENTERPRISE CORPORATE HEADER (TOP UTILITY BAR + CORPORATE BLUE BAR) */}
      {/* ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full shadow-md transition-colors duration-200">
        {/* Top Utility Info Strip */}
        <div className="bg-slate-100 dark:bg-black border-b border-slate-200 dark:border-slate-800 text-[#1D5B96] dark:text-slate-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between text-[11px] sm:text-xs font-bold">
            <div className="flex items-center gap-2 truncate">
              <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
              <span className="truncate">
                Bangalore, Karnataka — 560001 • All 28 States &amp; All Districts Road Access
              </span>
            </div>
            <a
              href="tel:+91XXXXXXXXXX"
              className="inline-flex items-center gap-1.5 text-[#1D5B96] dark:text-sky-400 hover:underline shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 XXXXX XXXXX</span>
            </a>
          </div>
        </div>

        {/* Main Corporate Brand & Navigation Bar */}
        <div className="bg-[#1D5B96] dark:bg-black border-b border-[#16497A] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Brand Logo Card */}
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="flex items-center gap-3 bg-white dark:bg-[#11192E] px-3.5 sm:px-4 py-2.5 rounded-r-2xl rounded-l-lg shadow-sm text-left group focus:outline-none touch-manipulation"
              >
                <div className="w-9 h-9 rounded-lg bg-[#1D5B96] dark:bg-sky-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Truck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-sm sm:text-lg font-extrabold tracking-tight text-[#1D5B96] dark:text-white block leading-none">
                    SANKALP <span className="text-sky-600 dark:text-sky-500">FREIGHTWAYS</span>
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
                          ? 'h-full px-3 lg:px-3.5 inline-flex items-center text-xs font-extrabold uppercase tracking-wider text-white border-b-[3px] border-sky-400 transition-colors cursor-pointer touch-manipulation'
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
                  className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2.5 rounded-lg shadow-sm transition-colors cursor-pointer touch-manipulation"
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
                      ? 'w-full text-left block px-4 py-3 rounded-xl text-sm font-bold bg-[#1D5B96]/15 text-[#1D5B96] dark:text-sky-400 border border-[#1D5B96]/30 touch-manipulation'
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
                className="w-full text-center bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm px-4 py-3.5 rounded-xl shadow-md touch-manipulation"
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
              className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-md shadow-sky-500/20 transition-all cursor-pointer touch-manipulation"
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
        {/* PAGE 1: HOME (Managed in src/components/HomePage.tsx) */}
        {currentActivePage === 'home' && (
          <HomePage
            navigateTo={navigateTo}
            chosenFleetPreset={chosenFleetPreset}
            setChosenFleetPreset={setChosenFleetPreset}
            homePillarTab={homePillarTab}
            setHomePillarTab={setHomePillarTab}
            images={IMAGES}
            FleetPhoto={FleetPhoto}
            NetworkMap={IndiaNetworkMapSVG}
          />
        )}

        {/* =================================================================== */}
        {/* PAGE 2: ABOUT US                                                    */}
        {/* =================================================================== */}
        {currentActivePage === 'about' && (
          <section className="block w-full">
            {/* Dedicated Full-Width About Us Hero Banner (Left-Aligned Layout) */}
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.aboutHeroBanner}
                alt="Sankalp Freightways 8 Years Road Logistics Excellence"
                className="absolute inset-0 w-full h-full object-cover object-center"
                eager
              />
              <div className="absolute inset-0 bg-[#07111F]/75 lg:bg-gradient-to-r lg:from-[#07111F]/90 lg:via-[#07111F]/60 lg:to-[#07111F]/25" />

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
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
                    <span className="text-sky-400 font-bold">About Us</span>
                  </div>

                  <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-sky-400 mb-2">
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

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
              <div className="grid lg:grid-cols-12 gap-10 items-center mb-10">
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
                      <p className="text-xl font-extrabold text-sky-500">8+ Yrs</p>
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
                      <p className="text-xl font-extrabold text-sky-600 dark:text-sky-400">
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
                      <div className="w-10 h-10 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-500 shrink-0">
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
                      <div className="w-10 h-10 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-500 shrink-0">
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
              <div className="grid sm:grid-cols-3 gap-6 mb-10">
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-500 rounded-xl p-6">
                  <span className="text-2xl font-extrabold text-sky-600 dark:text-sky-400">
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
                <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-500 rounded-xl p-6">
                  <span className="text-2xl font-extrabold text-sky-500">620+</span>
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
              <div className="bg-gradient-to-r from-[#16497A] via-[#1D5B96] to-[#0F294A] dark:from-black dark:via-neutral-950 dark:to-black border border-slate-700/50 dark:border-slate-800 rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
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
                  className="shrink-0 bg-sky-600 hover:bg-sky-700 text-white font-bold px-7 py-4 rounded-lg shadow-sm transition-all"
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
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.fleetHeroBanner}
                alt="Sankalp Freightways 6ft to 48ft Commercial Truck Lineup"
                className="absolute inset-0 w-full h-full object-cover object-left lg:object-[25%_50%]"
                eager
              />
              <div className="absolute inset-0 bg-[#07111F]/70 lg:bg-gradient-to-l lg:from-[#07111F]/90 lg:via-[#07111F]/55 lg:to-transparent" />

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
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
                    <span className="text-sky-400 font-bold">Our Fleet</span>
                  </div>

                  <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-sky-400 mb-2">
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
                      className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-lg transition-all cursor-pointer touch-manipulation"
                    >
                      <span>Book 6ft – 48ft Fleet</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
              {/* Detailed 4-Category Fleet Grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-10">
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
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-sky-600 text-white shadow">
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
                      className="w-full py-3.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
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
                      className="w-full py-3.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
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
                        <span className="text-xs font-extrabold px-3 py-1 rounded bg-sky-600 text-white shadow">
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
                      className="w-full py-3.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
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
                      className="w-full py-3.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-all inline-flex items-center justify-center gap-2"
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
                    <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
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
                      <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/60">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Mini Trucks / Pickup LCV
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-sky-600 dark:text-sky-400">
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
                            className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/60">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Medium LCV / Eicher
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-sky-600 dark:text-sky-400">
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
                            className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/60">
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
                      <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/60">
                        <td className="py-3.5 px-4 font-bold text-slate-900 dark:text-white">
                          Multi-Axle Open / Taurus
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-sky-600 dark:text-sky-400">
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
                            className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline"
                          >
                            Book →
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50 dark:hover:bg-neutral-900/60">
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
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.industriesHeroBanner}
                alt="Manufacturing and Pharmaceutical Supply Chain Logistics"
                className="absolute inset-0 w-full h-full object-cover object-left lg:object-[25%_50%]"
                eager
              />
              <div className="absolute inset-0 bg-[#07111F]/70 lg:bg-gradient-to-l lg:from-[#07111F]/90 lg:via-[#07111F]/60 lg:to-transparent" />

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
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
                    <span className="text-sky-400 font-bold">Industries We Serve</span>
                  </div>

                  <span className="block text-xs font-extrabold uppercase tracking-[0.2em] text-sky-400 mb-2">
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
                      className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm px-6 py-3 rounded-lg shadow-lg transition-all cursor-pointer touch-manipulation"
                    >
                      <span>Request Sector Fleet Support</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
              {/* Core 2 Specialties: Pharmaceuticals & Manufacturing with Dedicated Visual Showcases */}
              <div className="grid lg:grid-cols-2 gap-8 mb-10">
                {/* Core Specialty #1: Pharmaceuticals & Healthcare */}
                <div className="bg-white dark:bg-[#11192E] border-2 border-sky-500/40 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.industryPharmaShowcase}
                        alt="Pharmaceuticals and Healthcare Sanitized Closed Container Logistics"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#091526]/85 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded bg-sky-600 text-white shadow">
                          Core Specialty #1
                        </span>
                        <span className="text-xs font-bold px-3 py-1 rounded bg-[#0F172A]/90 text-sky-300 border border-sky-500/40">
                          480+ Pharma Clients
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-2.5 text-white">
                        <Pill className="w-5 h-5 text-sky-400 shrink-0" />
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
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> Weather-sealed,
                          clean, odor-free closed container bodies
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> Direct
                          connectivity from Baddi, Ahmedabad, Hyderabad &amp; Sikkim
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> Tamper-evident
                          locking &amp; strict batch-integrity handling
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> Zero-mix
                          dedicated FTL transit straight to C&amp;F depots &amp; hospitals
                        </li>
                      </ul>
                      <div className="mt-5 p-4 rounded-xl bg-sky-500/5 border border-sky-500/20 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-sky-700 dark:text-sky-300 block mb-1">
                          Pharmaceutical Cargo Handled:
                        </strong>
                        Tablets, Capsules, Injectables, Syrups, Bulk APIs, Excipients, Surgical &amp;
                        Diagnostic Kits, Nutraceuticals, and Hospital Consumables (480+ Active
                        Pharma Clients).
                      </div>
                      <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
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
                        className="inline-flex items-center gap-2 text-sm font-bold text-sky-600 dark:text-sky-400 hover:underline"
                      >
                        <span>Request Pharma Fleet Support</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Core Specialty #2: Manufacturing & Heavy Engineering */}
                <div className="bg-white dark:bg-[#11192E] border-2 border-sky-500/40 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-[#0F172A] relative overflow-hidden">
                      <FleetPhoto
                        sources={IMAGES.industryManufacturingShowcase}
                        alt="Manufacturing and Heavy Engineering Industrial Plant Fleet"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#091526]/85 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded bg-sky-600 text-white shadow">
                          Core Specialty #2
                        </span>
                        <span className="text-xs font-bold px-3 py-1 rounded bg-[#0F172A]/90 text-sky-300 border border-sky-500/40">
                          620+ Mfg Plants
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-2.5 text-white">
                        <Factory className="w-5 h-5 text-sky-400 shrink-0" />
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
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> JIT
                          (Just-In-Time) factory gate placement to prevent line stoppages
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> Heavy
                          machinery, steel coils, castings &amp; plant equipment up to 70T
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> Dedicated
                          monthly contract fleets &amp; on-demand FTL support
                        </li>
                        <li className="flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0" /> Overhead
                          EOT crane-compatible open decks, flatbed &amp; low-bed trailers
                        </li>
                      </ul>
                      <div className="mt-5 p-4 rounded-xl bg-sky-500/5 border border-sky-500/20 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-sky-700 dark:text-sky-300 block mb-1">
                          Manufacturing &amp; Industrial Cargo Handled:
                        </strong>
                        CNC Machines, Transformers, Boilers, Turbines, Structural Steel, HR/CR
                        Coils, Foundry Castings, Industrial Valves, Motors &amp; Factory Assemblies
                        (620+ Mfg Plants).
                      </div>
                      <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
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
                        className="inline-flex items-center gap-2 text-sm font-bold text-sky-600 dark:text-sky-400 hover:underline"
                      >
                        <span>Request Manufacturing Fleet Support</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Other Goods & Industrial Sectors We Serve (With Distinct Photos & Explanations) */}
              <div className="mb-10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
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

                {/* 8 Visual Sector Cards (Interactive — Click to Book Industry Fleet) */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      title: 'Automotive & Ancillaries',
                      industry: 'Automotive & Ancillaries',
                      badge: '14ft – 32ft SXL/MXL',
                      badgeClass: 'bg-blue-600 text-white',
                      icon: Cog,
                      iconClass: 'text-blue-500',
                      footerText: '2 – 25 Tons • JIT Shift',
                      footerClass: 'text-blue-600 dark:text-blue-400',
                      image: IMAGES.industryAutoShowcase,
                      alt: 'Automotive and Tier-1 Component Road Transport',
                      desc: 'Tier-1 & Tier-2 component milk-runs, engine assemblies, tyres, and sheet-metal parts across Pune, Chennai, NCR, Sanand, and Bangalore auto clusters.',
                      fleetPreset: '17ft – 32ft Closed Container (5 – 25 Tons)',
                    },
                    {
                      title: 'Chemicals, Polymers & Packaging',
                      industry: 'Chemicals, Polymers & Packaging',
                      badge: '17ft – 32ft Multi-Axle',
                      badgeClass: 'bg-purple-600 text-white',
                      icon: FlaskConical,
                      iconClass: 'text-purple-500',
                      footerText: '5 – 40 Tons • Spill-Safe',
                      footerClass: 'text-purple-600 dark:text-purple-400',
                      image: IMAGES.industryChemicalShowcase,
                      alt: 'Chemicals Polymers and Industrial Packaging Fleet',
                      desc: 'Safe palletized resins, HDPE drums, adhesives, paints, and industrial packaging rolls transported with trained commercial drivers and lashing.',
                      fleetPreset: '24ft – 32ft Multi-Axle Open Body (16 – 40 Tons)',
                    },
                    {
                      title: 'FMCG & Consumer Goods',
                      industry: 'FMCG & Consumer Goods',
                      badge: '6ft – 32ft Closed Box',
                      badgeClass: 'bg-amber-600 text-white',
                      icon: ShoppingBag,
                      iconClass: 'text-amber-500',
                      footerText: '0.5 – 25 Tons • High-Cube',
                      footerClass: 'text-amber-600 dark:text-amber-400',
                      image: IMAGES.industryFmcgShowcase,
                      alt: 'FMCG and Consumer Goods Closed Container Transport',
                      desc: 'High-volume 6ft–32ft weatherproof closed containers for packaged foods, beverages, personal care, and home appliances moving to regional hubs.',
                      fleetPreset: '17ft – 32ft Closed Container (5 – 25 Tons)',
                    },
                    {
                      title: 'Electricals, Solar & Infra',
                      industry: 'Electricals, Solar & Infra',
                      badge: '24ft – 48ft Trailers',
                      badgeClass: 'bg-cyan-600 text-white',
                      icon: Cpu,
                      iconClass: 'text-cyan-500',
                      footerText: '10 – 70 Tons • ODC Ready',
                      footerClass: 'text-cyan-600 dark:text-cyan-400',
                      image: IMAGES.industrySolarInfraShowcase,
                      alt: 'Electricals Solar Modules and Heavy Infrastructure Trailers',
                      desc: 'HT/LT cable drums, switchgear panels, solar PV modules, inverters, and substation equipment delivered across India up to 70 tons.',
                      fleetPreset: '32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)',
                    },
                    {
                      title: 'Textiles, Yarn & Garments',
                      industry: 'Textiles, Yarn & Garments',
                      badge: '17ft – 32ft High-Cube',
                      badgeClass: 'bg-sky-600 text-white',
                      icon: Layers,
                      iconClass: 'text-sky-500',
                      footerText: '5 – 25 Tons • Sealed',
                      footerClass: 'text-sky-600 dark:text-sky-400',
                      image: IMAGES.industryTextileShowcase,
                      alt: 'Textiles Yarn and Garments Closed Container Transport',
                      desc: 'Moisture-protected closed-body dispatches for cotton bales, yarn cones, woven fabrics, and export apparel from Surat, Tiruppur, Ludhiana, and Ichalkaranji mills across India.',
                      fleetPreset: '17ft – 32ft Closed Container (5 – 25 Tons)',
                    },
                    {
                      title: 'Metals, Aluminium & Pipes',
                      industry: 'Metals, Aluminium & Pipes',
                      badge: '32ft – 48ft Trailers',
                      badgeClass: 'bg-sky-600 text-white',
                      icon: Scale,
                      iconClass: 'text-sky-500',
                      footerText: '20 – 70 Tons • Flatbed',
                      footerClass: 'text-sky-600 dark:text-sky-400',
                      image: IMAGES.industryMetalsPipesShowcase,
                      alt: 'Metals Aluminium Coils and Industrial Pipes Heavy Trailer',
                      desc: 'Long-length MS/GI pipes, aluminium extrusions, ingots, TMT bars, and rolled sheets secured with steel chocks and heavy chain lashing from smelters to project sites.',
                      fleetPreset: '32ft – 48ft Heavy Trailers & Multi-Axle (25 – 70 Tons)',
                    },
                    {
                      title: 'Paper, Printing & Cartons',
                      industry: 'Paper, Printing & Cartons',
                      badge: '14ft – 32ft Closed',
                      badgeClass: 'bg-indigo-600 text-white',
                      icon: FileSpreadsheet,
                      iconClass: 'text-indigo-500',
                      footerText: '3 – 25 Tons • Zero-Moisture',
                      footerClass: 'text-indigo-600 dark:text-indigo-400',
                      image: IMAGES.industryPaperPackagingShowcase,
                      alt: 'Paper Printing Rolls and Corrugated Cartons Transport',
                      desc: 'Duplex board rolls, kraft paper reels, pharma monocartons, and FMCG corrugated boxes delivered crush-free and dry to converting & packaging plants.',
                      fleetPreset: '17ft – 32ft Closed Container (5 – 25 Tons)',
                    },
                    {
                      title: 'Agro-Processing & Fertilizers',
                      industry: 'Agro-Processing & Fertilizers',
                      badge: '10ft – 32ft Multi-Axle',
                      badgeClass: 'bg-rose-600 text-white',
                      icon: Truck,
                      iconClass: 'text-rose-500',
                      footerText: '3 – 40 Tons • District Reach',
                      footerClass: 'text-rose-600 dark:text-rose-400',
                      image: IMAGES.industryAgroFertilizerShowcase,
                      alt: 'Agro Processing Seeds and Fertilizers Multi-Axle Transport',
                      desc: 'Bulk bagged seeds, crop protection inputs, drip irrigation pipes, and processed food ingredients connected directly to district hubs across all 28 states.',
                      fleetPreset: '24ft – 32ft Multi-Axle Open Body (16 – 40 Tons)',
                    },
                  ].map((sector) => {
                    const SectorIcon = sector.icon;
                    return (
                      <button
                        key={sector.title}
                        type="button"
                        onClick={() =>
                          navigateTo(
                            'contact',
                            'quote-form-card',
                            sector.fleetPreset,
                            true,
                            false,
                            sector.industry
                          )
                        }
                        className="text-left bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 hover:border-sky-500 dark:hover:border-sky-400 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group cursor-pointer"
                      >
                        <div>
                          <div className="h-40 bg-[#0F172A] relative overflow-hidden">
                            <FleetPhoto
                              sources={sector.image}
                              alt={sector.alt}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <span
                              className={`absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded ${sector.badgeClass}`}
                            >
                              {sector.badge}
                            </span>
                          </div>
                          <div className="p-5">
                            <div className="flex items-center gap-2 mb-2">
                              <SectorIcon className={`w-5 h-5 shrink-0 ${sector.iconClass}`} />
                              <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                {sector.title}
                              </h4>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                              {sector.desc}
                            </p>
                          </div>
                        </div>
                        <div className="px-5 pb-5 w-full">
                          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                            <span className={`text-[11px] font-semibold ${sector.footerClass}`}>
                              {sector.footerText}
                            </span>
                            <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                              Book <ArrowRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cargo Handling & Industrial Clusters Matrix */}
              <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                      Cargo Handling Standards &amp; Industrial Corridors
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                      Recommended Fleet &amp; Safety Protocol by Industry
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                    className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all"
                  >
                    <span>Book Industry Fleet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-5 text-xs">
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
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
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-800 space-y-2">
                    <span className="font-extrabold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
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
                  <div className="p-5 rounded-xl bg-slate-50 dark:bg-black border border-slate-200 dark:border-slate-800 space-y-2">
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
            <div className="relative w-full min-h-[280px] sm:min-h-[340px] flex items-center justify-center overflow-hidden bg-[#0B1120]">
              <FleetPhoto
                sources={IMAGES.networkHeroBanner}
                alt="Pan-India National Highway Freight Network Across All 28 States"
                className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
                eager
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#07111F]/80 via-[#07111F]/70 to-[#07111F]/90" />

              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-center">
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

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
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

                  <div className="bg-slate-50 dark:bg-black rounded-xl p-3 border border-slate-200 dark:border-slate-800">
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
                            ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-sky-600 text-white shadow-sm'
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
                    className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm py-3.5 rounded-lg transition-all"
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
            <div className="relative w-full min-h-[250px] sm:min-h-[300px] flex items-center justify-center overflow-hidden bg-[#0B1120]">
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
            <div className="bg-[#F4F6F9] dark:bg-black border-b border-slate-200 dark:border-slate-800 py-10 sm:py-12 px-4 text-center">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
                  We Want to Hear <span className="text-[#1D5B96] dark:text-sky-400">From You!</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                  Need additional fleet details or have a shipment requirement across any of India’s
                  28 states &amp; districts? Leave a message or call our dispatch desk, and we’ll
                  get back to you as soon as possible.
                </p>
              </div>
            </div>

            {/* 3. Split Address, Dispatch Hours & Fleet Photo Showcase */}
            <div className="bg-white dark:bg-black py-10 sm:py-12 border-b border-slate-200 dark:border-slate-800">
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
                            className="text-[#1D5B96] dark:text-sky-400 font-bold hover:underline"
                          >
                            dispatch@sankalpfreightways.in
                          </a>
                        </p>
                        <p className="text-slate-700 dark:text-slate-300">
                          <strong className="text-[#0B2C52] dark:text-white">Phone:</strong>{' '}
                          <a
                            href="tel:+91XXXXXXXXXX"
                            className="text-[#1D5B96] dark:text-sky-400 font-bold hover:underline"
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
                            className="text-sky-600 dark:text-sky-400 font-bold hover:underline"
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
                          <span className="font-bold text-sky-600 dark:text-sky-400">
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

            {/* 4. Full-Width Gradient Contact Form Section */}
            <div
              id="quote-form-card"
              className="bg-gradient-to-br from-[#16497A] via-[#1D5B96] to-[#0E3A66] dark:from-black dark:via-neutral-950 dark:to-black text-white py-11 sm:py-14"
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
                      <Truck className="w-4 h-4 text-sky-400 shrink-0" />
                      <span className="text-xs sm:text-sm font-extrabold text-white">
                        Selected Fleet: {selectedFleetBanner}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#09325C] bg-white px-3 py-1.5 rounded"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-sky-600" />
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
                          <option value="Manufacturing & Heavy Engineering">
                            Manufacturing &amp; Heavy Engineering
                          </option>
                          <option value="Automotive & Ancillaries">
                            Automotive &amp; Ancillaries
                          </option>
                          <option value="Chemicals, Polymers & Packaging">
                            Chemicals, Polymers &amp; Packaging
                          </option>
                          <option value="FMCG & Consumer Goods">FMCG &amp; Consumer Goods</option>
                          <option value="Electricals, Solar & Infra">
                            Electricals, Solar &amp; Infra
                          </option>
                          <option value="Textiles, Yarn & Garments">
                            Textiles, Yarn &amp; Garments
                          </option>
                          <option value="Metals, Aluminium & Pipes">
                            Metals, Aluminium &amp; Pipes
                          </option>
                          <option value="Paper, Printing & Cartons">
                            Paper, Printing &amp; Cartons
                          </option>
                          <option value="Agro-Processing & Fertilizers">
                            Agro-Processing &amp; Fertilizers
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
                          Delivery City &amp; State <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="drop-city"
                          required
                          value={dropCity}
                          onChange={(e) => setDropCity(e.target.value)}
                          placeholder="e.g. Baddi, Himachal Pradesh"
                          className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="fleet-type-select"
                        className="block text-xs font-bold text-white mb-1.5"
                      >
                        Required Vehicle Length &amp; Tonnage <span className="text-rose-400">*</span>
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
                        Cargo Weight, Packaging &amp; Gate-In Schedule
                      </label>
                      <textarea
                        id="cargo-notes"
                        rows={4}
                        value={cargoNotes}
                        onChange={(e) => setCargoNotes(e.target.value)}
                        placeholder="Share approximate weight (0–70 tons), loading date, or special pharma/ODC requirements..."
                        className="w-full px-4 py-3 rounded-sm bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
                      />
                    </div>

                    <div className="pt-2 text-center">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2.5 bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm sm:text-base px-10 py-4 rounded-md shadow-lg transition-all cursor-pointer touch-manipulation"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Fleet Enquiry</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="bg-white/10 border border-sky-400/40 rounded-xl p-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-9 h-9 text-sky-400" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-white">
                      Fleet Enquiry Received!
                    </h3>
                    <p className="text-sm text-slate-200 max-w-xl mx-auto">
                      Thank you, <strong className="text-white">{submittedRef.name}</strong> (
                      {submittedRef.company}). Our 24/7 Pan-India Dispatch Desk has logged your
                      request under reference{' '}
                      <span className="font-mono font-bold text-sky-400">
                        {submittedRef.refId}
                      </span>
                      .
                    </p>
                    <div className="inline-block text-left bg-[#07111F]/70 border border-white/15 rounded-lg p-4 text-xs text-slate-200 space-y-1">
                      <p>
                        <strong>Route:</strong> {submittedRef.pickup} → {submittedRef.drop}
                      </p>
                      <p>
                        <strong>Selected Fleet:</strong> {submittedRef.fleetType}
                      </p>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={resetQuoteForm}
                        className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm px-6 py-3 rounded-md transition-all"
                      >
                        <span>Submit Another Enquiry</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ===================================================================== */}
      {/* ENTERPRISE CORPORATE FOOTER                                           */}
      {/* ===================================================================== */}
      <footer className="bg-[#0B1120] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white">
                  <Truck className="w-4 h-4" />
                </div>
                <span className="text-base font-extrabold text-white tracking-tight">
                  SANKALP <span className="text-sky-400">FREIGHTWAYS</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                8 years of dedicated Pan-India road logistics for Manufacturing, Pharmaceuticals,
                and Heavy Industrial Cargo (6ft–48ft | 0–70 Tons) across all 28 states &amp;
                districts.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-xs">
                {VALID_PAGES.map((pageId) => (
                  <li key={pageId}>
                    <button
                      type="button"
                      onClick={() => navigateTo(pageId)}
                      className="hover:text-sky-400 transition-colors"
                    >
                      {PAGE_LABELS[pageId]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
                Fleet &amp; Sectors
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('about')}
                    className="flex items-center gap-2 text-left hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>1,400+ Active B2B Clients</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('fleet')}
                    className="flex items-center gap-2 text-left hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>6ft – 48ft Vehicles (0 – 70 Tons)</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('industries')}
                    className="flex items-center gap-2 text-left hover:text-sky-400 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>Sanitized Pharma Containers</span>
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-white mb-3">
                Dispatch Contact
              </h4>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>Bangalore, Karnataka — 560001</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <a href="tel:+91XXXXXXXXXX" className="hover:text-white">
                    +91 XXXXX XXXXX
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <a href="mailto:dispatch@sankalpfreightways.in" className="hover:text-white">
                    dispatch@sankalpfreightways.in
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <a
                    href="https://wa.me/910000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-sky-400"
                  >
                    24/7 WhatsApp Dispatch Desk
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Sankalp Freightways. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLegalModalType('privacy')}
                className="hover:text-slate-300 transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModalType('terms')}
                className="hover:text-slate-300 transition-colors"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ===================================================================== */}
      {/* LEGAL MODAL (PRIVACY / TERMS)                                         */}
      {/* ===================================================================== */}
      {legalModalType && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                {legalModalType === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-2.5 leading-relaxed">
              {legalModalType === 'privacy' ? (
                <>
                  <p>
                    Sankalp Freightways collects enquiry details solely to coordinate commercial
                    vehicle placement, route planning, and E-Way Bill / LR documentation across
                    India.
                  </p>
                  <p>
                    Client contact and consignment data are never sold or shared with unrelated third
                    parties.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All Pan-India road transport bookings are subject to standard Motor Transport
                    consignment terms, valid E-Way Bill / GST invoice availability, and statutory
                    axle-load limits (0 – 70 Tons).
                  </p>
                  <p>
                    Dedicated monthly contract and spot FTL rates are confirmed in writing by the
                    Sankalp Freightways Dispatch Desk.
                  </p>
                </>
              )}
            </div>
            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setLegalModalType(null)}
                className="bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold text-xs px-5 py-2.5 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* FLOATING BACK TO TOP BUTTON                                           */}
      {/* ===================================================================== */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-sky-500 hover:bg-sky-600 text-white shadow-lg transition-all cursor-pointer touch-manipulation"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
