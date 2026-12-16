import { useMemo, useState } from 'react';
import { ArrowRight, MapPin, Navigation, Search } from 'lucide-react';
import {
  ALL_INDIA_COVERAGE,
  CORRIDOR_HUBS,
  type CorridorHub,
  type RegionKey,
} from '../data/logisticsData';

interface IndiaConnectivityMapProps {
  onSelectLaneForInquiry: (originState: string) => void;
}

const REGION_TABS: { key: RegionKey; label: string }[] = [
  { key: 'all', label: 'All India' },
  { key: 'north', label: 'North' },
  { key: 'west', label: 'West' },
  { key: 'central', label: 'Central' },
  { key: 'south', label: 'South' },
  { key: 'east', label: 'East & Northeast' },
];

// Clean architectural vector silhouette of India (560x620 viewBox)
const INDIA_MAINLAND_PATH =
  'M 192 26 L 214 24 L 236 36 L 258 44 L 270 60 L 250 76 L 235 90 L 244 108 L 266 122 L 284 140 L 298 158 L 328 168 L 352 174 L 368 182 L 382 172 L 392 178 L 396 196 L 414 196 L 426 184 L 448 180 L 478 166 L 504 162 L 526 174 L 534 192 L 516 208 L 510 228 L 502 246 L 486 256 L 478 272 L 466 266 L 462 246 L 446 244 L 434 232 L 414 236 L 404 224 L 394 238 L 398 258 L 412 280 L 418 302 L 402 316 L 382 318 L 368 338 L 348 358 L 332 378 L 314 398 L 296 420 L 280 442 L 276 472 L 270 500 L 258 524 L 240 554 L 222 578 L 208 594 L 194 584 L 182 560 L 170 532 L 158 504 L 146 472 L 132 436 L 122 396 L 114 358 L 108 326 L 94 316 L 76 322 L 54 312 L 42 292 L 54 274 L 42 260 L 58 244 L 84 238 L 102 222 L 118 202 L 134 182 L 150 162 L 156 140 L 146 118 L 152 96 L 144 74 L 160 54 L 176 38 Z';

const ANDAMAN_PATH = 'M 438 492 L 444 504 L 442 522 L 436 530 L 432 512 Z';
const LAKSHADWEEP_PATH = 'M 118 528 L 124 532 L 122 544 L 116 540 Z';

export default function IndiaConnectivityMap({
  onSelectLaneForInquiry,
}: IndiaConnectivityMapProps) {
  const [activeRegion, setActiveRegion] = useState<RegionKey>('all');
  const [selectedHub, setSelectedHub] = useState<CorridorHub>(
    CORRIDOR_HUBS.find((h) => h.id === 'ahmedabad') ?? CORRIDOR_HUBS[0],
  );
  const [stateSearch, setStateSearch] = useState('');
  const [viewMode, setViewMode] = useState<'hubs' | 'directory'>('hubs');

  const visibleHubs = useMemo(() => {
    if (activeRegion === 'all') return CORRIDOR_HUBS;
    return CORRIDOR_HUBS.filter((hub) => hub.region === activeRegion);
  }, [activeRegion]);

  const corridorSegments = useMemo(() => {
    const seen = new Set<string>();
    const hubMap = new Map(CORRIDOR_HUBS.map((h) => [h.id, h]));
    const segments: { id: string; from: CorridorHub; to: CorridorHub; highlighted: boolean }[] = [];

    for (const hub of CORRIDOR_HUBS) {
      for (const targetId of hub.connectedTo) {
        const target = hubMap.get(targetId);
        if (!target) continue;
        const pairKey = [hub.id, target.id].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        const highlighted =
          hub.id === selectedHub.id || target.id === selectedHub.id;
        segments.push({ id: pairKey, from: hub, to: target, highlighted });
      }
    }
    return segments;
  }, [selectedHub]);

  const filteredStates = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    return ALL_INDIA_COVERAGE.filter((item) => {
      const regionMatch = activeRegion === 'all' || item.region === activeRegion;
      if (!regionMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.primaryHubs.toLowerCase().includes(q) ||
        item.industrialFocus.toLowerCase().includes(q)
      );
    });
  }, [activeRegion, stateSearch]);

  const handleRegionChange = (region: RegionKey) => {
    setActiveRegion(region);
    if (region !== 'all') {
      const firstMatch = CORRIDOR_HUBS.find((h) => h.region === region);
      if (firstMatch) setSelectedHub(firstMatch);
    }
  };

  return (
    <section
      id="network"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-sky-700">
              All-India Road Connectivity
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Direct road access across all 28 states and 8 union territories
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Inspect major manufacturing and pharmaceutical line-haul corridors or filter our full national state directory. Select any hub to route an operational capacity inquiry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
            {REGION_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleRegionChange(tab.key)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                  activeRegion === tab.key
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-white hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive India Map Canvas */}
          <div className="relative flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-950 p-6 text-slate-100 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  National Highway Freight Grid
                </p>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  28 States · 8 Union Territories · 16 Primary Line-Haul Hubs
                </p>
              </div>
              <span className="font-mono text-xs text-sky-400">
                Click any hub node
              </span>
            </div>

            <div className="relative my-4 flex items-center justify-center">
              <svg
                viewBox="0 0 560 615"
                className="h-auto max-h-[540px] w-full select-none"
                role="img"
                aria-label="Interactive road freight connectivity map of India showing major manufacturing and pharmaceutical hubs across all regions"
              >
                {/* Subtle Latitude / Longitude Architectural Grid */}
                <g stroke="#1E293B" strokeWidth="0.75" strokeDasharray="3 5">
                  <line x1="20" y1="120" x2="540" y2="120" />
                  <line x1="20" y1="240" x2="540" y2="240" />
                  <line x1="20" y1="360" x2="540" y2="360" />
                  <line x1="20" y1="480" x2="540" y2="480" />
                  <line x1="140" y1="20" x2="140" y2="600" />
                  <line x1="280" y1="20" x2="280" y2="600" />
                  <line x1="420" y1="20" x2="420" y2="600" />
                </g>

                {/* India Silhouette */}
                <path
                  d={INDIA_MAINLAND_PATH}
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d={ANDAMAN_PATH}
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                <path
                  d={LAKSHADWEEP_PATH}
                  fill="#0F172A"
                  stroke="#334155"
                  strokeWidth="1.5"
                />

                {/* National Highway Corridor Lines */}
                <g>
                  {corridorSegments.map((seg) => (
                    <line
                      key={seg.id}
                      x1={seg.from.x}
                      y1={seg.from.y}
                      x2={seg.to.x}
                      y2={seg.to.y}
                      stroke={seg.highlighted ? '#38BDF8' : '#1E3A5F'}
                      strokeWidth={seg.highlighted ? 2.25 : 1.15}
                      strokeDasharray={seg.highlighted ? undefined : '4 4'}
                      opacity={seg.highlighted ? 0.95 : 0.65}
                    />
                  ))}
                </g>

                {/* Corridor Hub Nodes */}
                {CORRIDOR_HUBS.map((hub) => {
                  const isSelected = hub.id === selectedHub.id;
                  const isInFilter =
                    activeRegion === 'all' || hub.region === activeRegion;
                  const isNeighbor = selectedHub.connectedTo.includes(hub.id);

                  return (
                    <g
                      key={hub.id}
                      transform={`translate(${hub.x}, ${hub.y})`}
                      onClick={() => setSelectedHub(hub)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${hub.city} corridor hub`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedHub(hub);
                        }
                      }}
                    >
                      <circle
                        r={isSelected ? 16 : 11}
                        fill="transparent"
                      />
                      {isSelected && (
                        <circle
                          r={12}
                          fill="none"
                          stroke="#38BDF8"
                          strokeWidth="1.5"
                          opacity="0.7"
                        />
                      )}
                      <circle
                        r={isSelected ? 6 : isNeighbor ? 5 : 4}
                        fill={
                          isSelected
                            ? '#38BDF8'
                            : isNeighbor
                              ? '#0284C7'
                              : isInFilter
                                ? '#E2E8F0'
                                : '#475569'
                        }
                        stroke="#020617"
                        strokeWidth="1.5"
                      />
                      <text
                        x={hub.x > 360 ? -9 : 9}
                        y={4}
                        textAnchor={hub.x > 360 ? 'end' : 'start'}
                        fontSize={isSelected ? '11.5' : '10'}
                        fontWeight={isSelected ? '700' : '500'}
                        fill={
                          isSelected
                            ? '#F8FAFC'
                            : isInFilter
                              ? '#CBD5E1'
                              : '#64748B'
                        }
                        className="pointer-events-none select-none font-sans"
                      >
                        {hub.city.split(' · ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4 text-xs text-slate-400">
              <span>Selected Corridor Origin: {selectedHub.state}</span>
              <span>Expressways · Golden Quadrilateral · East-West &amp; North-South</span>
            </div>
          </div>

          {/* Right Panel: Selected Hub Detail + Full 28 States / 8 UT Switcher */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('hubs')}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      viewMode === 'hubs'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Corridor Hub Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('directory')}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      viewMode === 'directory'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    All 36 States &amp; UTs
                  </button>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {viewMode === 'hubs'
                    ? `${visibleHubs.length} Hubs`
                    : `${filteredStates.length} Regions`}
                </span>
              </div>

              {viewMode === 'hubs' ? (
                <div className="mt-6 space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-sky-700">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{selectedHub.state}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{selectedHub.highways}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                      {selectedHub.city}
                    </h3>
                  </div>

                  <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm">
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-slate-500">
                        Primary Industry Cargo
                      </dt>
                      <dd className="mt-1 font-medium text-slate-900">
                        {selectedHub.sectorFocus}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-slate-500">
                        Stationed Fleet Configuration
                      </dt>
                      <dd className="mt-1 font-mono text-sm text-slate-900 tabular-nums">
                        {selectedHub.fleetAvailable}
                      </dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-medium text-slate-500">
                        Direct Connected Hubs
                      </dt>
                      <dd className="mt-1 text-slate-700">
                        {selectedHub.connectedTo
                          .map(
                            (id) =>
                              CORRIDOR_HUBS.find((h) => h.id === id)?.city.split(
                                ' · ',
                              )[0] ?? id,
                          )
                          .join(' · ')}
                      </dd>
                    </div>
                  </dl>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Quick Hub Switch ({activeRegion === 'all' ? 'All India' : activeRegion})
                    </p>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      {visibleHubs.slice(0, 8).map((hub) => (
                        <button
                          key={hub.id}
                          type="button"
                          onClick={() => setSelectedHub(hub)}
                          className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                            hub.id === selectedHub.id
                              ? 'border-sky-700 bg-sky-50 text-sky-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900'
                          }`}
                        >
                          <span className="truncate">
                            {hub.city.split(' · ')[0]}
                          </span>
                          <Navigation className="h-3 w-3 shrink-0 opacity-60" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-5 flex flex-col gap-4">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={stateSearch}
                      onChange={(e) => setStateSearch(e.target.value)}
                      placeholder="Search any Indian state, city, or sector..."
                      aria-label="Search Indian states and union territories"
                      className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                    />
                  </div>

                  <div className="max-h-[340px] divide-y divide-slate-200 overflow-y-auto rounded-lg border border-slate-200 bg-white">
                    {filteredStates.length === 0 ? (
                      <div className="p-6 text-center text-sm text-slate-500">
                        No states matched your search filter.
                      </div>
                    ) : (
                      filteredStates.map((st) => (
                        <button
                          key={st.name}
                          type="button"
                          onClick={() => onSelectLaneForInquiry(st.name)}
                          className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-slate-50"
                        >
                          <div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                              <span>{st.name}</span>
                              <span aria-hidden="true" className="text-slate-300">
                                ·
                              </span>
                              <span className="text-xs font-normal text-slate-500">
                                {st.type}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600">
                              {st.primaryHubs} · {st.industrialFocus}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-xs text-sky-700">
                            {st.corridors.split(',')[0]}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() =>
                  onSelectLaneForInquiry(selectedHub.state.split(' & ')[0])
                }
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <span className="whitespace-nowrap">
                  Request Fleet from {selectedHub.city.split(' · ')[0]}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
