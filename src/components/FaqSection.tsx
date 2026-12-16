import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

type FaqCategory = 'all' | 'transit' | 'temperature' | 'compliance';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
  specs: string;
}

const FAQ_TABS: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'transit', label: 'Transit Times' },
  { id: 'temperature', label: 'Temperature Monitoring' },
  { id: 'compliance', label: 'Multi-State Compliance' },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'transit-corridors',
    category: 'transit',
    categoryLabel: 'Transit Times',
    question:
      'What transit timelines can manufacturing and pharma plants expect across primary Indian corridors?',
    answer:
      'Dedicated full-truckload (FTL) line-haul vehicles operate without hub cross-loading. Typical corridor transit windows are 32–38 hours for Pune–Chennai, 40–48 hours for Delhi NCR–Mumbai/JNPT, 44–52 hours for Ahmedabad–Bengaluru, 52–60 hours for Baddi–Hyderabad, and 28–36 hours for Kolkata–Guwahati.',
    specs: 'Dual-driver option on long-haul lanes · 24/7 GPS route tracking',
  },
  {
    id: 'transit-placement',
    category: 'transit',
    categoryLabel: 'Transit Times',
    question:
      'How quickly are vehicles placed at factory gates from 6ft feeders up to 48ft heavy trailers?',
    answer:
      'For contracted manufacturing and pharma clusters (Baddi, Ahmedabad, Pune, Hyderabad, Chennai, Delhi NCR, Bengaluru, Kolkata), 6ft–32ft closed containers and reefers are positioned within scheduled same-day or next-morning shift windows. Specialized 48ft multi-axle trailers carrying 35–70 tons require a 24–72 hour dispatch lead time for axle configuration and route clearance.',
    specs: '6ft – 32ft regular indent · 48ft heavy trailer pre-scheduled',
  },
  {
    id: 'transit-jit',
    category: 'transit',
    categoryLabel: 'Transit Times',
    question:
      'How do you prevent delays for just-in-time (JIT) manufacturing assembly lines and depot replenishments?',
    answer:
      'We assign dedicated fleet capacity directly to plant dispatch calendars, enforce geofenced gate-in/gate-out reporting, and route vehicles across major expressways including the Delhi–Mumbai Expressway, Samruddhi Mahamarg, and Golden Quadrilateral. Direct control-tower monitoring flags unexpected highway slowdowns early.',
    specs: 'Zero transshipment on dedicated FTL · Gate-to-bay shift alignment',
  },
  {
    id: 'temp-bands',
    category: 'temperature',
    categoryLabel: 'Temperature Monitoring',
    question:
      'Which temperature ranges are supported for pharmaceutical and specialty chemical cargo?',
    answer:
      'Our 17ft to 32ft GDP-aligned refrigerated carriers and insulated box trucks maintain validated 2°C–8°C cold-chain zones for biologics and vaccines, 15°C–25°C controlled room temperature (CRT) for solid oral formulations and excipients, and sub-zero bands down to -20°C when specified prior to dispatch.',
    specs: '2°C–8°C Cold Chain · 15°C–25°C CRT · Pre-cooled dock loading',
  },
  {
    id: 'temp-telemetry',
    category: 'temperature',
    categoryLabel: 'Temperature Monitoring',
    question:
      'How is thermal data logged, verified, and shared with pharmaceutical Quality Assurance teams?',
    answer:
      'Every temperature-controlled vehicle carries calibrated multi-point digital data loggers paired with cellular telemetry and rear-door magnetic sensors. QA coordinators receive live thermal readings during transit, automated threshold-drift alerts, and a downloadable time-stamped thermal log upon unloading.',
    specs: 'Multi-point calibrated probes · Door-open audit trail · Digital POD',
  },
  {
    id: 'temp-backup',
    category: 'temperature',
    categoryLabel: 'Temperature Monitoring',
    question:
      'What safeguards protect thermal stability during summer highway peaks or extended halts?',
    answer:
      'Reefer units undergo pre-trip cooling verification before reaching your loading bay and carry independent auxiliary diesel refrigeration power so box temperatures remain locked even when the prime mover engine is off during driver rest halts or state border checks.',
    specs: 'Independent reefer genset · Pre-trip thermal validation',
  },
  {
    id: 'compliance-permits',
    category: 'compliance',
    categoryLabel: 'Multi-State Compliance',
    question:
      'Are vehicles permitted across all 28 states and 8 union territories, including hill and Northeast pharma zones?',
    answer:
      'Yes. Our fleet operates under active All-India National Permits alongside region-specific hill and industrial-zone clearances for Baddi (Himachal Pradesh), Rangpo/Singtam (Sikkim), Haridwar/Rudrapur (Uttarakhand), Jammu & Kashmir, and all Northeastern states.',
    specs: '28 States · 8 Union Territories · Hill-permitted wheelbases',
  },
  {
    id: 'compliance-ewb',
    category: 'compliance',
    categoryLabel: 'Multi-State Compliance',
    question:
      'How do you manage E-Way Bills, LRs, and interstate border documentation for manufacturing freight?',
    answer:
      'Our central dispatch desk verifies GST invoices, E-Way Bill Part-A/Part-B vehicle updates, consignment notes (LR), and tamper-evident e-lock numbers prior to gate exit. If a vehicle change or ODC escort handover is required, Part-B updates are synchronized digitally so cargo never stalls at state checkpoints.',
    specs: 'Synchronized E-Way Bill Part-B · Tamper-evident e-lock seals',
  },
  {
    id: 'compliance-heavy-odc',
    category: 'compliance',
    categoryLabel: 'Multi-State Compliance',
    question:
      'What compliance protocols apply to 48ft trailers and heavy manufacturing loads up to 70 tons?',
    answer:
      'Loads between 25 and 70 tons move on multi-axle hydraulic, semi-low-bed, and flatbed trailers engineered to comply with axle-load norms. Our operations team conducts bridge/overhead clearance checks, arranges state transport ODC permissions where dimensions require, and oversees heavy chain/ratchet lashing at your plant.',
    specs: '0 – 70 Tons axle-compliant rigging · Route survey & ODC permits',
  },
];

interface FaqSectionProps {
  onScrollToContact: () => void;
}

export default function FaqSection({ onScrollToContact }: FaqSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    if (activeCategory === 'all') return FAQ_ITEMS;
    return FAQ_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (cat: FaqCategory) => {
    setActiveCategory(cat);
    const firstMatch =
      cat === 'all'
        ? FAQ_ITEMS[0]
        : FAQ_ITEMS.find((item) => item.category === cat);
    if (firstMatch) {
      setOpenId(firstMatch.id);
    }
  };

  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Summary Column */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-wider text-sky-700">
              Operational FAQ
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Transit, thermal integrity, and multi-state compliance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Practical answers for supply-chain, plant dispatch, and pharmaceutical quality assurance teams evaluating pan-India road corridors.
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-900">
                Need lane-specific transit or thermal validation details?
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Share your origin state, cargo profile, and vehicle length with our dispatch desk for an exact route execution plan.
              </p>
              <button
                type="button"
                onClick={onScrollToContact}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-800 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <span className="whitespace-nowrap">
                  Consult with Operations Desk
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Filter Tabs + Accordion */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
              {FAQ_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                    activeCategory === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {visibleFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="px-6 py-5 sm:px-7">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      className="flex w-full items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                    >
                      <div>
                        <p className="font-mono text-xs text-sky-700">
                          {item.categoryLabel}
                        </p>
                        <h3 className="mt-1 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                          {item.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-slate-900' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm leading-relaxed text-slate-600"
                      >
                        <p>{item.answer}</p>
                        <p className="font-mono text-xs text-slate-500">
                          {item.specs}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
