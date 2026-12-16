import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FLEET_CATEGORIES, type FleetCategory } from '../data/logisticsData';
import ResilientImage from './ResilientImage';

interface FleetSectionProps {
  onSelectFleetForInquiry: (vehicleLength: string) => void;
}

type FleetFilter = 'all' | 'feeder-6-14' | 'pharma-reefer' | 'container-32ft' | 'heavy-48ft';

const FLEET_FILTERS: { id: FleetFilter; label: string }[] = [
  { id: 'all', label: 'All Fleet (6ft – 48ft)' },
  { id: 'feeder-6-14', label: '6ft – 14ft Feeders' },
  { id: 'pharma-reefer', label: '17ft – 32ft Reefers' },
  { id: 'container-32ft', label: '32ft Containers' },
  { id: 'heavy-48ft', label: '48ft / Up to 70T' },
];

export default function FleetSection({
  onSelectFleetForInquiry,
}: FleetSectionProps) {
  const [filter, setFilter] = useState<FleetFilter>('all');

  const visibleFleet = useMemo(() => {
    if (filter === 'all') return FLEET_CATEGORIES;
    return FLEET_CATEGORIES.filter((item) => item.id === filter);
  }, [filter]);

  const mapFleetToFormOption = (item: FleetCategory): string => {
    if (item.id === 'feeder-6-14') return '6ft - 14ft Feeder';
    if (item.id === 'pharma-reefer') return '17ft - 32ft Pharma Reefer';
    if (item.id === 'container-32ft') return '32ft SXL / MXL Container';
    return '48ft Multi-Axle Trailer';
  };

  return (
    <section
      id="fleet"
      className="border-t border-slate-200 bg-slate-50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-sky-700">
              Fleet Architecture
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Dedicated road capacity from 6ft feeders to 48ft heavy trailers
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Engineered for manufacturing plants and pharmaceutical cleanrooms across 0 to 70 tons of certified payload capacity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
            {FLEET_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                  filter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`mt-12 grid grid-cols-1 gap-8 ${
            visibleFleet.length === 1 ? 'lg:grid-cols-1 max-w-4xl' : 'lg:grid-cols-2'
          }`}
        >
          {visibleFleet.map((fleet) => (
            <article
              key={fleet.id}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <ResilientImage
                  src={fleet.imageUrl}
                  alt={fleet.imageAlt}
                  fallbackLabel={fleet.title}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-sky-700">{fleet.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{fleet.lengthRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{fleet.capacityRange}</span>
                    <span aria-hidden="true">·</span>
                    <span>{fleet.bodyType}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {fleet.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {fleet.idealFor}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm text-slate-700">
                    {fleet.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-sky-700"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectFleetForInquiry(mapFleetToFormOption(fleet))
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                  >
                    <span className="whitespace-nowrap">
                      Assign this fleet class to dispatch inquiry
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full Length & Tonnage Matrix Bar */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="pt-2 sm:pt-0 lg:pr-6">
              <p className="text-xs font-medium text-slate-500">
                Compact Feeders
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                6ft · 8ft · 10ft · 14ft
              </p>
              <p className="mt-1 text-xs text-slate-600">0 – 4 Tons Payload</p>
            </div>
            <div className="pt-4 sm:pt-0 lg:px-6">
              <p className="text-xs font-medium text-slate-500">
                Medium Line-Haul
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                17ft · 19ft · 20ft · 24ft
              </p>
              <p className="mt-1 text-xs text-slate-600">4 – 14 Tons Payload</p>
            </div>
            <div className="pt-4 sm:pt-0 lg:px-6">
              <p className="text-xs font-medium text-slate-500">
                High-Cube Containers
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                32ft SXL · 32ft MXL · Reefer
              </p>
              <p className="mt-1 text-xs text-slate-600">12 – 25 Tons Payload</p>
            </div>
            <div className="pt-4 sm:pt-0 lg:pl-6">
              <p className="text-xs font-medium text-slate-500">
                Heavy Plant Trailers
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums">
                40ft · 48ft Multi-Axle
              </p>
              <p className="mt-1 text-xs text-slate-600">25 – 70 Tons Payload</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
