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
