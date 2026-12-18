import React from 'react';
import heroCustomBg from '../assets/images/hero_highway_custom.jpg';
import {
  Truck,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
  Scale,
  Clock,
  ShieldAlert,
  Radar,
  Layers,
  UserCheck,
  FileSpreadsheet,
  Pill,
  Factory,
  PhoneCall,
} from 'lucide-react';

export type HomePageId = 'home' | 'about' | 'fleet' | 'industries' | 'network' | 'contact';
export type HomePillarTab = 'fleet' | 'pharma' | 'network';

export interface ImageSourceSet {
  primary: string;
  secondary: string;
  fallback: string;
}

export interface HomePageProps {
  navigateTo: (
    pageName: HomePageId,
    targetSectionId?: string | null,
    presetFleetValue?: string | null,
    focusForm?: boolean,
    isBackAction?: boolean
  ) => void;
  chosenFleetPreset: string;
  setChosenFleetPreset: React.Dispatch<React.SetStateAction<string>>;
  homePillarTab: HomePillarTab;
  setHomePillarTab: React.Dispatch<React.SetStateAction<HomePillarTab>>;
  images: Record<string, ImageSourceSet>;
  FleetPhoto: React.ComponentType<{
    sources: ImageSourceSet;
    alt: string;
    className?: string;
    eager?: boolean;
  }>;
  NetworkMap: React.ComponentType<{ variant?: 'home' | 'network' }>;
}

const FLEET_PRESETS = [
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
];

const KPI_STATS = [
  { value: '100+ Companies', label: 'Trust on On-Time & Safe Shipments', color: 'text-sky-400' },
  { value: '8 Years', label: 'Of Road Logistics Expertise', color: 'text-white' },
  { value: '6ft – 48ft', label: 'Complete Vehicle Length Range', color: 'text-sky-400' },
  { value: '0 – 70 Tons', label: 'Load Capacity Across All States', color: 'text-sky-400' },
];

const CORPORATE_FEATURES = [
  {
    Icon: MapPin,
    title: 'Delivery Areas',
    desc: 'All 28 States & All Districts (780+ Districts): Karnataka, Maharashtra, Gujarat, Tamil Nadu, Telangana, Andhra Pradesh, Delhi NCR, Himachal (Baddi), Uttarakhand, West Bengal, Odisha, Assam, Sikkim & North-East.',
  },
  {
    Icon: Truck,
    title: 'Fixed Service Schedule',
    desc: 'Our scheduled factory gate-in and direct interstate highway dispatches mean your goods are placed and delivered on time across every route, regardless of load size from 0 to 70 tons.',
  },
  {
    Icon: UserCheck,
    title: 'Experienced Team',
    desc: 'With 8 years of dedicated road logistics expertise and 1,400+ active manufacturing and pharmaceutical clients, our dispatch supervisors and KYC highway drivers deliver safely nationwide.',
  },
  {
    Icon: Factory,
    title: 'Dedicated Plant Fleets',
    desc: 'Sankalp Freightways provides monthly dedicated 6ft–32ft vehicle attachments and point-to-point FTL dispatch systems integrated with your plant and C&F warehouse schedules.',
  },
  {
    Icon: Pill,
    title: 'Pharma & Sensitive Cargo',
    desc: 'We maintain sanitized, moisture-checked, tamper-evident closed containers (14ft–32ft) specifically inspected for pharmaceutical formulations, APIs, and precision equipment across India.',
  },
  {
    Icon: ShieldCheck,
    title: 'Compliance & Zero-Mix Transit',
    desc: 'Care and cargo safety are paramount at Sankalp Freightways—100% National Permit & E-Way Bill compliance, zero hub transshipment, and fast digital & physical PODs.',
  },
];

const ALL_PARTNER_COMPANIES = [
  { name: 'TOSHIBA', sector: 'Electronics & Power' },
  { name: "DR. REDDY'S", sector: 'Pharmaceuticals' },
  { name: 'Pista House', sector: 'Food & Hospitality' },
  { name: 'JSW STEELS', sector: 'Steel & Metals' },
  { name: 'Spoonify Food Services', sector: 'Food Services' },
  { name: 'Airmaster', sector: 'HVAC & Engineering' },
  { name: 'VOLTAS', sector: 'Cooling & Appliances' },
  { name: 'Sunshine Controls', sector: 'Industrial Controls' },
  { name: 'MOBIS India Module', sector: 'Automotive' },
  { name: 'Kaphafa', sector: 'Manufacturing' },
  { name: 'Bunge', sector: 'Agro & Foods' },
];

const PARTNER_COMPANIES_ROW_1 = ALL_PARTNER_COMPANIES;
const PARTNER_COMPANIES_ROW_2 = [
  ...ALL_PARTNER_COMPANIES.slice(6),
  ...ALL_PARTNER_COMPANIES.slice(0, 6),
];

const DISPATCH_STANDARDS = [
  {
    Icon: Clock,
    step: '01',
    tag: 'Shift-Aligned',
    title: 'Scheduled Gate-In Reporting',
    desc: 'Vehicles report strictly aligned to your plant shift timings so loading bays stay productive without production bottlenecks.',
    footerLabel: 'Zero Loading Delay',
    actionLabel: 'Book Fleet',
    targetPage: 'contact' as HomePageId,
    focusQuote: true,
  },
  {
    Icon: ShieldAlert,
    step: '02',
    tag: 'Zero-Odor SOP',
    title: 'Sanitized Pharma-Ready Containers',
    desc: 'Every 14ft to 32ft closed container undergoes pre-trip floor inspection, moisture check, and odor clearance before factory placement.',
    footerLabel: 'Pharma Grade Sealed',
    actionLabel: 'Pharma SOP',
    targetPage: 'industries' as HomePageId,
    focusQuote: false,
  },
  {
    Icon: Radar,
    step: '03',
    tag: 'Live Tracking',
    title: '24/7 Control Tower & GPS Updates',
    desc: 'Proactive transit milestone alerts from loading gate to destination unloading point across all 28 states and 8 union territories.',
    footerLabel: 'All 28 States & 8 UTs',
    actionLabel: 'View Network',
    targetPage: 'network' as HomePageId,
    focusQuote: false,
  },
  {
    Icon: Layers,
    step: '04',
    tag: '0 – 70 Tons',
    title: 'Flexible 6ft to 48ft Multi-Fleet',
    desc: 'Scale seamlessly from small 6ft LCV drops up to 48ft heavy trailers hauling 70 tons under one unified dispatch desk.',
    footerLabel: '6ft – 48ft Fleet Range',
    actionLabel: 'Explore Fleet',
    targetPage: 'fleet' as HomePageId,
    focusQuote: false,
  },
  {
    Icon: UserCheck,
    step: '05',
    tag: 'KYC Verified',
    title: 'KYC-Verified Highway Crew',
    desc: 'Experienced interstate drivers trained in pharma seal protocols, tarpaulin lashing, and heavy ODC highway safety.',
    footerLabel: '8+ Yrs Road Legacy',
    actionLabel: 'About Us',
    targetPage: 'about' as HomePageId,
    focusQuote: false,
  },
  {
    Icon: FileSpreadsheet,
    step: '06',
    tag: 'Same-Day POD',
    title: 'Fast Digital & Hard-Copy POD',
    desc: 'Instant scanned Proof of Delivery upon consignee sign-off followed by clean physical docket submission for your ERP records.',
    footerLabel: 'Instant ERP Ready',
    actionLabel: 'Request Quote',
    targetPage: 'contact' as HomePageId,
    focusQuote: true,
  },
];

export default function HomePage({
  navigateTo,
  chosenFleetPreset,
  setChosenFleetPreset,
  homePillarTab,
  setHomePillarTab,
  images,
  FleetPhoto,
  NetworkMap,
}: HomePageProps) {
  return (
    <section className="block w-full">
      {/* 1. Full-Width Right-Aligned Highway Truck Hero Banner */}
      <div className="relative w-full min-h-[420px] sm:min-h-[480px] lg:min-h-[530px] flex items-center overflow-hidden bg-[#0B1120]">
        <FleetPhoto
          sources={{
            primary: heroCustomBg,
            secondary: images.heroHighway.secondary,
            fallback: images.heroHighway.fallback,
          }}
          alt="Sankalp Freightways Commercial Cargo Fleet on Indian Highway"
          className="absolute inset-0 w-full h-full object-cover object-center lg:object-[15%_50%]"
          eager
        />
        <div className="absolute inset-0 bg-[#07111F]/65 lg:bg-gradient-to-l lg:from-[#07111F]/80 lg:via-[#07111F]/25 lg:to-transparent" />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="max-w-2xl lg:max-w-xl lg:ml-auto text-center lg:text-right flex flex-col items-center lg:items-end">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091526]/70 backdrop-blur-sm border border-white/25 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-white mb-6">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
              <span>8 Years Expertise • 1,400+ Clients • All 28 States &amp; All Districts</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold text-white leading-[1.12] tracking-tight drop-shadow-[0_3px_16px_rgba(0,0,0,0.65)]">
              Reliable Road Logistics &amp; Dedicated Fleet Solutions Across All India
            </h1>

            <p className="text-base sm:text-xl text-slate-100/95 max-w-2xl mx-auto lg:ml-auto lg:mr-0 mt-5 leading-relaxed font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              Deploying <strong className="text-white">6ft to 32ft &amp; 48ft trucks</strong>{' '}
              carrying <strong className="text-white">0 to 70 tons</strong> for Manufacturing &amp;
              Pharmaceuticals across every state and district connected by road in India.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4">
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
                className="min-w-[210px] inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold px-8 py-4 rounded-md shadow-xl transition-all text-base cursor-pointer touch-manipulation"
              >
                <Truck className="w-4 h-4" />
                <span>Explore 6ft–48ft Fleet</span>
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-white/20 w-full flex flex-wrap items-center justify-center lg:justify-end gap-6 sm:gap-8 text-xs sm:text-sm font-bold text-white/95">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                Pharma &amp; Factory Safe
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400" />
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

      {/* 2. Interactive Quick Vehicle Length & Tonnage Selector Strip */}
      <div className="bg-white dark:bg-black border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Quick Fleet Placement • 6ft – 32ft &amp; 48ft
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                Select Vehicle Length &amp; Tonnage to Book Instantly
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('contact', 'quote-form-card', chosenFleetPreset, true)}
              className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg shadow-sm transition-all self-start lg:self-auto"
            >
              <span>Book Selected Fleet</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-3.5">
            {FLEET_PRESETS.map((opt) => {
              const isSelected = chosenFleetPreset === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setChosenFleetPreset(opt.label)}
                  className={
                    isSelected
                      ? 'w-full text-left p-4 rounded-xl border-2 border-[#1D5B96] dark:border-sky-500 bg-[#F8FAFC] dark:bg-[#17223B] flex items-center justify-between transition-all shadow-sm'
                      : 'w-full text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0D1426] hover:border-slate-400 dark:hover:border-slate-600 flex items-center justify-between transition-all'
                  }
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{opt.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{opt.desc}</p>
                  </div>
                  <span
                    className={
                      isSelected
                        ? 'text-xs font-extrabold text-white bg-[#1D5B96] dark:bg-sky-600 px-2.5 py-1 rounded ml-2 shrink-0'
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

      {/* 3. Enterprise KPI Strip */}
      <div className="bg-gradient-to-r from-[#16497A] via-[#1D5B96] to-[#0E3A66] dark:from-black dark:via-neutral-950 dark:to-black text-white border-b border-slate-200/20 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            {KPI_STATS.map((stat) => (
              <div key={stat.value} className="px-4 py-3 text-center">
                <p className={`text-2xl sm:text-3xl font-extrabold ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3B. Trusted by 100+ Manufacturing, Pharma & Industrial Companies */}
      <div className="py-12 sm:py-16 bg-[#F8FAFC] dark:bg-black border-b border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-[#1D5B96] dark:text-sky-400">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                On Time with Safety.
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2C52] dark:text-white mt-1">
                100+ Companies Trust on the Shipment.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#1D5B96] dark:text-sky-400 hover:border-[#1D5B96] dark:hover:border-sky-400 shadow-sm transition-all cursor-pointer"
            >
              <span>100+ Enterprise &amp; Plant Clients</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="marquee-wrapper space-y-3.5 select-none">
          <div className="animate-client-marquee gap-4 px-2">
            {[...PARTNER_COMPANIES_ROW_1, ...PARTNER_COMPANIES_ROW_1].map((company, idx) => (
              <div
                key={`r1-${idx}-${company.name}`}
                className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 shadow-sm shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-[#1D5B96]/10 dark:bg-sky-500/15 text-[#1D5B96] dark:text-sky-400 flex items-center justify-center font-extrabold text-xs shrink-0">
                  {company.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0B2C52] dark:text-white whitespace-nowrap">
                    {company.name}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    {company.sector}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-client-marquee-reverse gap-4 px-2">
            {[...PARTNER_COMPANIES_ROW_2, ...PARTNER_COMPANIES_ROW_2].map((company, idx) => (
              <div
                key={`r2-${idx}-${company.name}`}
                className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 shadow-sm shrink-0"
              >
                <div className="w-8 h-8 rounded-lg bg-[#1D5B96]/10 dark:bg-sky-500/15 text-[#1D5B96] dark:text-sky-400 flex items-center justify-center font-extrabold text-xs shrink-0">
                  {company.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-[#0B2C52] dark:text-white whitespace-nowrap">
                    {company.name}
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    {company.sector}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Our Freight Services (3 Photo Cards + Learn More Buttons) */}
      <div className="py-16 sm:py-20 bg-white dark:bg-black border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-9">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
              Our Freight <span className="text-[#1D5B96] dark:text-sky-400">Services</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-2.5">
              Dedicated 6ft to 48ft road transport solutions tailored for Manufacturing,
              Pharmaceuticals, and Bulk Cargo across all 28 states &amp; districts in India.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="h-52 bg-[#0F172A] overflow-hidden">
                  <FleetPhoto
                    sources={images.lightFeeder}
                    alt="Pan-India Regional and Interstate LCV Fleet"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-extrabold text-[#0B2C52] dark:text-white">
                    Pan-India <span className="text-[#1D5B96] dark:text-sky-400">Regional</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                    Learn more about the wide range of 6ft–14ft LCV &amp; interstate road logistics
                    services our experienced team at Sankalp Freightways provides across all 28
                    states &amp; districts.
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

            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="h-52 bg-[#0F172A] overflow-hidden">
                  <FleetPhoto
                    sources={images.pharmaReefer}
                    alt="Pharma and Sensitive Freight Closed Containers"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-extrabold text-[#0B2C52] dark:text-white">
                    Pharma &amp;{' '}
                    <span className="text-[#1D5B96] dark:text-sky-400">Sensitive Freight</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                    We are fully equipped with sanitized 17ft–32ft closed containers to ensure your
                    pharmaceutical formulations, APIs, and sensitive cargo arrive undamaged and
                    sealed.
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

            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="h-52 bg-[#0F172A] overflow-hidden">
                  <FleetPhoto
                    sources={images.heavyFlatbed}
                    alt="Heavy Machinery and 48ft Multi-Axle Fleet"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-extrabold text-[#0B2C52] dark:text-white">
                    Heavy <span className="text-[#1D5B96] dark:text-sky-400">Fleet (Up to 70T)</span>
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

      {/* 5. Welcome to Sankalp Freightways (Gradient Split + 4 Unique Image Collage) */}
      <div className="bg-gradient-to-br from-[#16497A] via-[#1D5B96] to-[#0E3A66] dark:from-black dark:via-neutral-950 dark:to-black text-white py-16 sm:py-20 border-b border-slate-200/20 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-4">
              <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                <FleetPhoto
                  sources={images.heroHighway}
                  alt="Pan-India Highway Fleet"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                <FleetPhoto
                  sources={images.welcomeHubDock}
                  alt="32ft High-Cube Industrial Container Yard"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                <FleetPhoto
                  sources={images.welcomePharmaLine}
                  alt="Sanitized Pharmaceutical Container Dispatch"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-40 sm:h-48 shadow-lg border border-white/10">
                <FleetPhoto
                  sources={images.heavyFlatbed}
                  alt="48ft Heavy Machinery Trailer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Welcome to <span className="text-[#38BDF8]">Sankalp Freightways</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Sankalp Freightways is a dedicated Indian road logistics partner with{' '}
                <strong className="text-white">8 years of proven expertise</strong> transporting
                manufacturing, pharmaceutical, and heavy industrial cargo across all 28 states and
                all districts connected by road in India.
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Headquartered in <strong className="text-white">Bangalore, Karnataka</strong> and
                trusted by <strong className="text-white">1,400+ existing clients</strong>, we
                operate scheduled factory gate-in and point-to-point highway dispatches so you always
                know when your consignment is loaded and delivered.
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Our versatile fleet spans{' '}
                <strong className="text-white">6ft to 32ft &amp; 48ft vehicles</strong> carrying{' '}
                <strong className="text-white">0 to 70 tons</strong>—from nimble pharma LCVs and
                sealed containers to heavy multi-axle and low-bed trailers.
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
                  className="inline-flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm px-7 py-3.5 rounded-md shadow-lg transition-all"
                >
                  <span>Book a Fleet</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. 6-Card Corporate Feature Icon Grid */}
      <div className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-black border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-9">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
              Why Choose <span className="text-[#1D5B96] dark:text-sky-400">Sankalp Freightways</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2.5">
              Trusted Pan-India road logistics backed by scheduled dispatches, sanitized pharma
              containers, and 100% statutory compliance.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORPORATE_FEATURES.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white dark:bg-[#11192E] border border-slate-200/90 dark:border-slate-800 rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 mx-auto mb-4 text-[#0B2C52] dark:text-sky-400 flex items-center justify-center">
                  <Icon className="w-10 h-10 stroke-[1.75]" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2C52] dark:text-white">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 7. Industries / Services Dual Wing Cards */}
      <div className="py-16 sm:py-20 bg-white dark:bg-black border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
              Industries / <span className="text-[#1D5B96] dark:text-sky-400">Services</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
              Sankalp Freightways offers a complete road freight management solution across all 28
              states and all districts in India. We provide a single-window dispatch desk managing
              6ft to 48ft fleets (0 to 70 tons) from factory loading gate to destination unloading.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              We are specialists in Manufacturing, Heavy Engineering, and Pharmaceutical cargo
              movement—committed to reliable gate-in reporting and stress-free interstate delivery.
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
                  <h3 className="text-2xl font-extrabold text-[#0B2C52] dark:text-white group-hover:text-[#1D5B96] dark:group-hover:text-sky-400 transition-colors">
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
                        className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-sky-400 transition-colors group"
                      >
                        <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-sky-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                        <span>{item}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('industries')}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1D5B96] dark:text-sky-400 hover:underline"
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
                  <h3 className="text-2xl font-extrabold text-[#0B2C52] dark:text-white group-hover:text-[#1D5B96] dark:group-hover:text-sky-400 transition-colors">
                    Services
                  </h3>
                </button>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 font-medium">
                  {[
                    { text: '6ft – 14ft Regional & Feeder LCVs (0–5T).', page: 'fleet' as const },
                    {
                      text: '17ft – 32ft Sealed Pharma Containers (5–25T).',
                      page: 'fleet' as const,
                    },
                    {
                      text: '24ft – 32ft Multi-Axle Open Trucks (16–40T).',
                      page: 'fleet' as const,
                    },
                    {
                      text: '40ft – 48ft Heavy Trailers & ODC (25–70T).',
                      page: 'fleet' as const,
                    },
                    {
                      text: 'All 28 States & All Districts Direct FTL.',
                      page: 'network' as const,
                    },
                  ].map((svc) => (
                    <li key={svc.text}>
                      <button
                        type="button"
                        onClick={() => navigateTo(svc.page)}
                        className="flex items-center gap-2.5 text-left hover:text-[#1D5B96] dark:hover:text-sky-400 transition-colors group"
                      >
                        <ArrowRight className="w-4 h-4 text-[#1D5B96] dark:text-sky-400 shrink-0 group-hover:translate-x-1 transition-transform" />
                        <span>{svc.text}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigateTo('fleet')}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1D5B96] dark:text-sky-400 hover:underline"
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

      {/* 8. Our Mission Split Section + 4 Distinct Photo Collage */}
      <div className="py-16 sm:py-20 bg-[#F4F6F9] dark:bg-black border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white tracking-tight">
                Our <span className="text-[#1D5B96] dark:text-sky-400">Mission</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Our mission is to provide the most dependable road logistics experience across India.
                By having the right fleet lineup (6ft to 48ft, 0 to 70 tons), experienced dispatch
                people, and strict safety processes in place, we deliver a freight service trusted
                by over 1,400+ manufacturing and pharmaceutical clients. We offer a comprehensive
                range of commercial trucks and direct interstate solutions to meet every plant and
                warehouse schedule—anywhere, anytime across all 28 states &amp; districts.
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

            <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-4">
              <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                <FleetPhoto
                  sources={images.missionLogisticsHub}
                  alt="Automated Industrial & Pharma Warehouse Racks"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                <FleetPhoto
                  sources={images.missionHighwayFleet}
                  alt="Long-Haul Interstate Commercial Truck"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                <FleetPhoto
                  sources={images.missionCargoLoading}
                  alt="Factory Gate-In & Palletized Loading Operations"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-40 sm:h-44 shadow-md border border-slate-200 dark:border-slate-800">
                <FleetPhoto
                  sources={images.missionHeavyTrailer}
                  alt="48ft Multi-Axle Heavy Freight Corridor"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 9. Interactive Service Pillars Matrix */}
      <div className="py-14 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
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
                    ? 'px-3.5 py-2 rounded-md text-xs font-bold bg-[#0F172A] dark:bg-sky-600 text-white transition-all'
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
            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-500 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    6ft – 14ft • 0 – 5 Tons
                  </span>
                  <Truck className="w-4 h-4 text-slate-400" />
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
                <span className="text-xs font-semibold text-slate-500">Closed Box &amp; Open</span>
                <button
                  type="button"
                  onClick={() => navigateTo('fleet')}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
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
                <span className="text-xs font-semibold text-slate-500">Pharma Grade Sealed</span>
                <button
                  type="button"
                  onClick={() => navigateTo('fleet')}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  Specs <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-600 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    24ft – 48ft • 16 – 70 Tons
                  </span>
                  <Scale className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Multi-Axle &amp; 48ft Heavy Trailers
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  High-capacity open-body trucks and 40ft–48ft flatbed/low-bed trailers for heavy
                  plant machinery, steel, and bulk raw materials.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Up to 70 Tons Haul</span>
                <button
                  type="button"
                  onClick={() => navigateTo('fleet')}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
                >
                  Specs <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {homePillarTab === 'pharma' && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-600 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    480+ Pharma Clients
                  </span>
                  <Pill className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Sanitized Dry-Box Formulations Transit
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Zero-moisture, odor-checked 14ft–32ft closed containers with numbered door seals
                  for APIs, tablets, and healthcare supplies.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Pharma Grade SOP</span>
                <button
                  type="button"
                  onClick={() => navigateTo('industries')}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Details <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-500 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    620+ Manufacturing Plants
                  </span>
                  <Factory className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  JIT Factory Gate-In &amp; Heavy Machinery
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Scheduled shift reporting and heavy 40ft–48ft trailer haulage up to 70 tons for
                  steel, automotive, and engineering units.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">JIT Plant Gate-In</span>
                <button
                  type="button"
                  onClick={() => navigateTo('industries')}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Details <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-600 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    300+ Bulk &amp; C&amp;F Shippers
                  </span>
                  <ShieldCheck className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Direct Point-to-Point Depot Replenishment
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Zero hub transshipment or cargo mixing from factory loading dock straight to
                  regional C&amp;F warehouses across India.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Direct FTL Transit</span>
                <button
                  type="button"
                  onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Book Fleet <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {homePillarTab === 'network' && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-500 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    All 28 States &amp; 8 UTs
                  </span>
                  <MapPin className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  780+ Districts Connected by Road
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Direct highway coverage from Baddi, Delhi NCR, and Gujarat to Hyderabad, Bangalore,
                  Chennai, Kolkata, Sikkim, and Guwahati.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Pan-India Road Reach</span>
                <button
                  type="button"
                  onClick={() => navigateTo('network')}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  View Map <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-sky-600 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    &lt; 2 Hrs Dispatch Desk
                  </span>
                  <Clock className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Rapid Vehicle Placement &amp; E-Way Support
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Immediate vehicle registration, KYC driver details, and National Permit
                  verification shared prior to gate-in.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">National Permit Ready</span>
                <button
                  type="button"
                  onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                  className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Book Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-600 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    99.4% Safe Delivery
                  </span>
                  <Radar className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  24/7 Control Tower &amp; Digital POD
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Live transit milestone tracking and instant Proof of Delivery submission for your
                  ERP and billing reconciliation.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Live GPS &amp; POD</span>
                <button
                  type="button"
                  onClick={() => navigateTo('network')}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Coverage <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 10. Enterprise Dispatch Standards */}
      <div className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-black border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-9">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-[11px] font-extrabold uppercase tracking-widest text-[#1D5B96] dark:text-sky-400">
              Enterprise Dispatch Standards
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white mt-3">
              Why 1,400+ Plants &amp; Pharma Companies{' '}
              <span className="text-[#1D5B96] dark:text-sky-400">Rely on Our Fleet</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3">
              Built over 8 years to eliminate factory loading delays, protect sensitive
              pharmaceutical cargo, and maintain uninterrupted interstate highway transit.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISPATCH_STANDARDS.map(
              ({ Icon, step, tag, title, desc, footerLabel, actionLabel, targetPage, focusQuote }) => (
                <div
                  key={title}
                  className="group bg-white dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 border-t-4 border-t-[#1D5B96] dark:border-t-sky-500 rounded-xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#1D5B96]/10 dark:bg-sky-500/15 border border-[#1D5B96]/20 dark:border-sky-500/30 text-[#1D5B96] dark:text-sky-400 flex items-center justify-center group-hover:bg-[#1D5B96] group-hover:text-white dark:group-hover:bg-sky-500 dark:group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-sky-300 border border-slate-200 dark:border-slate-700">
                        <span className="text-[#1D5B96] dark:text-sky-400 font-extrabold">
                          {step}
                        </span>
                        <span>•</span>
                        <span>{tag}</span>
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0B2C52] dark:text-white">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {footerLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        focusQuote
                          ? navigateTo('contact', 'quote-form-card', null, true)
                          : navigateTo(targetPage)
                      }
                      className="text-xs font-bold text-[#1D5B96] dark:text-sky-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>

      {/* 11. Pan-India National Highway Network Map */}
      <div className="py-16 sm:py-20 bg-white dark:bg-black border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 bg-[#F8FAFC] dark:bg-[#11192E] border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-6 shadow-sm">
              <div className="bg-white dark:bg-black rounded-xl p-3 border border-slate-200 dark:border-slate-800">
                <NetworkMap variant="home" />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-sky-400">
                Pan-India National Highway Network
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2C52] dark:text-white leading-tight">
                All 28 States &amp; 780+ Districts{' '}
                <span className="text-[#1D5B96] dark:text-sky-400">Connected by Road</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Direct point-to-point road transport from major manufacturing belts and pharma
                clusters—including Bangalore, Mumbai/Pune, Ahmedabad, Delhi NCR, Baddi, Hyderabad,
                Chennai, Kolkata, and Guwahati—to every district in India.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#11192E] border border-slate-200 dark:border-slate-800">
                  <p className="text-lg font-extrabold text-[#1D5B96] dark:text-sky-400">
                    28 States &amp; 8 UTs
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Full National Permit interstate highway access
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#11192E] border border-slate-200 dark:border-slate-800">
                  <p className="text-lg font-extrabold text-[#1D5B96] dark:text-sky-400">
                    Direct FTL Service
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Zero hub transshipment from loading gate to destination
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => navigateTo('network')}
                  className="inline-flex items-center gap-2 bg-[#1D5B96] hover:bg-[#16497A] text-white font-bold text-sm px-6 py-3.5 rounded-md shadow-sm transition-all cursor-pointer"
                >
                  <span>Explore Full Network</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('contact', 'quote-form-card', null, true)}
                  className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm px-6 py-3.5 rounded-md shadow-sm transition-all cursor-pointer"
                >
                  <span>Check Route Availability</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
