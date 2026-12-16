export type RegionKey = 'all' | 'north' | 'west' | 'south' | 'central' | 'east';

export interface FleetCategory {
  id: string;
  code: string;
  title: string;
  lengthRange: string;
  capacityRange: string;
  bodyType: string;
  idealFor: string;
  imageUrl: string;
  imageAlt: string;
  specs: string[];
}

export interface CorridorHub {
  id: string;
  city: string;
  state: string;
  region: Exclude<RegionKey, 'all'>;
  x: number;
  y: number;
  highways: string;
  sectorFocus: string;
  fleetAvailable: string;
  connectedTo: string[];
}

export interface IndianStateCoverage {
  name: string;
  type: 'State' | 'Union Territory';
  region: Exclude<RegionKey, 'all'>;
  primaryHubs: string;
  corridors: string;
  industrialFocus: string;
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'feeder-6-14',
    code: '01',
    title: 'Urban & Industrial Feeder Fleet',
    lengthRange: '6ft – 14ft',
    capacityRange: '0.5 – 4 Tons',
    bodyType: 'Closed Container & Sealed Box',
    idealFor: 'API samples, intra-cluster plant transfers, and last-mile manufacturing docks',
    imageUrl: '/src/assets/images/fleet_light_feeder_1797397013760.jpg',
    imageAlt: 'Compact 6ft to 14ft closed-container feeder trucks parked in formation at a manufacturing dock',
    specs: [
      '6ft, 8ft, 10ft, and 14ft wheelbase configurations',
      'GPS-tracked sealed enclosures for high-value components',
      'Built for narrow SEZ and industrial estate access',
    ],
  },
  {
    id: 'pharma-reefer',
    code: '02',
    title: 'GDP Pharma Cold-Chain Carriers',
    lengthRange: '17ft – 32ft',
    capacityRange: '4 – 21 Tons',
    bodyType: 'Insulated Reefer & Dual-Zone Box',
    idealFor: 'Biologics, vaccines, formulations, and temperature-sensitive excipients',
    imageUrl: '/src/assets/images/fleet_pharma_reefer_1797397011508.jpg',
    imageAlt: 'Spotless white 32ft pharmaceutical refrigerated box truck docked at a cleanroom loading bay',
    specs: [
      'Continuous 2°C–8°C and 15°C–25°C thermal logging',
      'Sanitized stainless interiors with tamper-evident seals',
      'Dedicated backup refrigeration and dual-driver long hauls',
    ],
  },
  {
    id: 'container-32ft',
    code: '03',
    title: 'High-Cube Inter-State Containers',
    lengthRange: '20ft – 32ft',
    capacityRange: '9 – 25 Tons',
    bodyType: '32ft SXL / MXL Closed Steel Container',
    idealFor: 'Finished industrial goods, FMCG packaging, auto ancillaries, and palletized pharma',
    imageUrl: '/src/assets/images/fleet_container_32ft_1797397014422.jpg',
    imageAlt: 'Deep navy 32ft high-cube closed container freight truck parked outside a manufacturing facility',
    specs: [
      'Weatherproof riveted steel bodies with e-lock security',
      'Single-axle (SXL) and multi-axle (MXL) pan-India permits',
      'Scheduled line-haul departures across all national corridors',
    ],
  },
  {
    id: 'heavy-48ft',
    code: '04',
    title: 'Heavy Multi-Axle & 48ft Trailers',
    lengthRange: '40ft – 48ft',
    capacityRange: '25 – 70 Tons',
    bodyType: 'Flatbed, Semi-Low-Bed & Hydraulic Trailers',
    idealFor: 'Plant machinery, CNC lines, reactors, structural steel, and bulk raw materials',
    imageUrl: '/src/assets/images/fleet_heavy_flatbed_1797397012288.jpg',
    imageAlt: 'Heavy-duty 48ft multi-axle flatbed semi-trailer carrying secured manufacturing plant machinery',
    specs: [
      'Up to 70 tons payload with certified axle-load distribution',
      'Heavy-duty ratchet lashing, tarpaulin rigging, and escort coordination',
      'ODC route survey and state-border clearance management',
    ],
  },
];

export const SECTOR_CAPABILITIES = [
  {
    index: '01.',
    sector: 'Pharmaceutical & Healthcare',
    headline: 'Contamination-free line-haul from formulation clusters to every state depot',
    summary:
      'Dedicated closed-body and temperature-monitored carriers serving Baddi, Hyderabad, Ahmedabad, Pune, and Sikkim manufacturing belts with strict thermal audit trails.',
    highlights: [
      'Continuous digital temperature telemetry & door-sensor alerts',
      'Zero cross-loading on dedicated FTL pharma lanes',
      'Sanitized dock-to-dock handling for APIs and finished formulations',
    ],
  },
  {
    index: '02.',
    sector: 'Heavy & Precision Manufacturing',
    headline: 'Engineered road movement for raw inputs, assemblies, and plant machinery',
    summary:
      'Consistent capacity from 0 to 70 tons covering daily OEM vendor milk-runs in 6ft–14ft feeders to 48ft multi-axle heavy machinery transfers across industrial corridors.',
    highlights: [
      'Synchronized JIT plant-gate reporting across 3 shifts',
      'Heavy lashing, wooden chocking, and weather-sealed tarpaulin systems',
      'Direct highway connectivity to ports, ICDs, and industrial SEZs',
    ],
  },
  {
    index: '03.',
    sector: 'Chemical, Polymer & Specialty Inputs',
    headline: 'Sealed containment and disciplined transit across interstate borders',
    summary:
      'Drummed, IBC-tote, and palletized specialty inputs transported in inspected dry containers and flatbeds with trained route crews and 24/7 control-tower tracking.',
    highlights: [
      'Verified drivers trained in industrial safety and load securing',
      'All-India national permits with digital e-way bill coordination',
      'Consistent transit visibility from dispatch gate to unloading bay',
    ],
  },
  {
    index: '04.',
    sector: 'Pan-India Contract Line-Haul',
    headline: '8 years of multi-state dispatch discipline for 1,400+ enterprise shippers',
    summary:
      'Single operational point of contact covering all 28 states and 8 union territories, ensuring predictable truck placement regardless of seasonal corridor congestion.',
    highlights: [
      '1,400+ active manufacturing and pharmaceutical client accounts',
      '6ft to 32ft and 48ft fleet availability on scheduled or ad-hoc indent',
      'Dedicated control desk for border documentation and POD closure',
    ],
  },
];

export const CORRIDOR_HUBS: CorridorHub[] = [
  {
    id: 'baddi',
    city: 'Baddi · Chandigarh',
    state: 'Himachal Pradesh',
    region: 'north',
    x: 204,
    y: 120,
    highways: 'NH-105 · NH-44',
    sectorFocus: 'Pharmaceutical Formulations & Packaging',
    fleetAvailable: '14ft – 32ft Reefers & Closed Containers',
    connectedTo: ['delhi', 'jaipur', 'ahmedabad'],
  },
  {
    id: 'delhi',
    city: 'Delhi NCR · Manesar',
    state: 'Haryana & Delhi',
    region: 'north',
    x: 210,
    y: 174,
    highways: 'NH-44 · NH-48 · Eastern Peripheral',
    sectorFocus: 'Auto Ancillaries, Machinery & North Distribution',
    fleetAvailable: '6ft – 48ft Full Fleet (0–70 Tons)',
    connectedTo: ['baddi', 'jaipur', 'lucknow', 'indore', 'kolkata'],
  },
  {
    id: 'jaipur',
    city: 'Jaipur · Neemrana',
    state: 'Rajasthan',
    region: 'north',
    x: 162,
    y: 215,
    highways: 'NH-48 · Delhi–Mumbai Expressway',
    sectorFocus: 'Industrial Engineering, Ceramics & Pharma',
    fleetAvailable: '14ft – 32ft Containers & 48ft Flatbeds',
    connectedTo: ['delhi', 'ahmedabad', 'indore'],
  },
  {
    id: 'lucknow',
    city: 'Kanpur · Lucknow',
    state: 'Uttar Pradesh',
    region: 'north',
    x: 282,
    y: 205,
    highways: 'NH-19 · NH-27 · Purvanchal Expressway',
    sectorFocus: 'Manufacturing Inputs & Regional Pharma Depots',
    fleetAvailable: '6ft – 32ft SXL / MXL Containers',
    connectedTo: ['delhi', 'patna', 'nagpur'],
  },
  {
    id: 'ahmedabad',
    city: 'Ahmedabad · Ankleshwar',
    state: 'Gujarat',
    region: 'west',
    x: 106,
    y: 286,
    highways: 'NH-48 · NE-1 · NH-27',
    sectorFocus: 'Bulk APIs, Chemicals & Heavy Manufacturing',
    fleetAvailable: '6ft – 48ft Full Fleet (0–70 Tons)',
    connectedTo: ['jaipur', 'mumbai', 'indore', 'baddi'],
  },
  {
    id: 'indore',
    city: 'Indore · Pithampur',
    state: 'Madhya Pradesh',
    region: 'central',
    x: 196,
    y: 298,
    highways: 'NH-52 · NH-47',
    sectorFocus: 'Pharma SEZ, Auto Components & Engineering',
    fleetAvailable: '14ft – 32ft Containers & Reefers',
    connectedTo: ['delhi', 'jaipur', 'ahmedabad', 'nagpur', 'pune'],
  },
  {
    id: 'mumbai',
    city: 'Mumbai · Bhiwandi · JNPT',
    state: 'Maharashtra',
    region: 'west',
    x: 122,
    y: 365,
    highways: 'NH-48 · NH-66 · Samruddhi Mahamarg',
    sectorFocus: 'Export Pharma, Industrial Machinery & Port Haulage',
    fleetAvailable: '6ft – 48ft Full Fleet (0–70 Tons)',
    connectedTo: ['ahmedabad', 'pune', 'nagpur', 'bengaluru'],
  },
  {
    id: 'pune',
    city: 'Pune · Chakan · Ranjangaon',
    state: 'Maharashtra',
    region: 'west',
    x: 146,
    y: 386,
    highways: 'NH-48 · NH-65 · Pune–Bengaluru Corridor',
    sectorFocus: 'Heavy Manufacturing, Precision Tooling & Pharma',
    fleetAvailable: '14ft – 48ft Containers & Multi-Axle Trailers',
    connectedTo: ['mumbai', 'hyderabad', 'bengaluru', 'indore'],
  },
  {
    id: 'nagpur',
    city: 'Nagpur · MIHAN',
    state: 'Maharashtra',
    region: 'central',
    x: 248,
    y: 336,
    highways: 'NH-44 · NH-53 · Central Cross-Road Hub',
    sectorFocus: 'Zero-Mile Transshipment, Pharma & Steel',
    fleetAvailable: '17ft – 48ft Line-Haul & Heavy Trailers',
    connectedTo: ['indore', 'lucknow', 'hyderabad', 'kolkata', 'mumbai'],
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad · Genome Valley',
    state: 'Telangana',
    region: 'south',
    x: 235,
    y: 410,
    highways: 'NH-44 · NH-65',
    sectorFocus: 'Bulk Pharma, Vaccines & Aerospace Manufacturing',
    fleetAvailable: '6ft – 48ft Reefers & High-Cube Fleet',
    connectedTo: ['nagpur', 'pune', 'bengaluru', 'vizag', 'chennai'],
  },
  {
    id: 'vizag',
    city: 'Visakhapatnam · Pharma City',
    state: 'Andhra Pradesh',
    region: 'south',
    x: 306,
    y: 416,
    highways: 'NH-16 East Coast Corridor',
    sectorFocus: 'API Manufacturing, Heavy Fabrication & Port Cargo',
    fleetAvailable: '17ft – 48ft Containers & Flatbeds',
    connectedTo: ['hyderabad', 'chennai', 'kolkata'],
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru · Hosur · Peenya',
    state: 'Karnataka',
    region: 'south',
    x: 208,
    y: 492,
    highways: 'NH-44 · NH-48 · NH-75',
    sectorFocus: 'Precision Manufacturing, Biotech & Electronics',
    fleetAvailable: '6ft – 48ft Full Fleet (0–70 Tons)',
    connectedTo: ['pune', 'hyderabad', 'chennai', 'mumbai'],
  },
  {
    id: 'chennai',
    city: 'Chennai · Sriperumbudur',
    state: 'Tamil Nadu',
    region: 'south',
    x: 262,
    y: 500,
    highways: 'NH-16 · NH-48 · NH-32',
    sectorFocus: 'Heavy Engineering, Auto OEMs & Pharma Exports',
    fleetAvailable: '6ft – 48ft Containers & 70-Ton Trailers',
    connectedTo: ['bengaluru', 'hyderabad', 'vizag'],
  },
  {
    id: 'patna',
    city: 'Patna · Jamshedpur',
    state: 'Bihar & Jharkhand',
    region: 'east',
    x: 348,
    y: 236,
    highways: 'NH-19 · NH-27 · NH-33',
    sectorFocus: 'Steel, Heavy Metals & East Pharma Distribution',
    fleetAvailable: '14ft – 48ft Containers & Heavy Flatbeds',
    connectedTo: ['lucknow', 'kolkata', 'guwahati'],
  },
  {
    id: 'kolkata',
    city: 'Kolkata · Haldia · Durgapur',
    state: 'West Bengal',
    region: 'east',
    x: 386,
    y: 294,
    highways: 'NH-16 · NH-19 · NH-12',
    sectorFocus: 'Industrial Steel, Packaging & East India Hub',
    fleetAvailable: '6ft – 48ft Full Fleet (0–70 Tons)',
    connectedTo: ['patna', 'vizag', 'nagpur', 'guwahati', 'delhi'],
  },
  {
    id: 'guwahati',
    city: 'Guwahati · Rangpo',
    state: 'Assam & Northeast',
    region: 'east',
    x: 472,
    y: 204,
    highways: 'NH-27 · NH-17 · NH-10',
    sectorFocus: 'Sikkim & Assam Pharma Zones, Industrial Supply',
    fleetAvailable: '6ft – 32ft Hill-Permitted & SXL Containers',
    connectedTo: ['kolkata', 'patna'],
  },
];

export const ALL_INDIA_COVERAGE: IndianStateCoverage[] = [
  { name: 'Andhra Pradesh', type: 'State', region: 'south', primaryHubs: 'Visakhapatnam, Vijayawada, Tirupati', corridors: 'NH-16, NH-65', industrialFocus: 'API Pharma & Heavy Ports' },
  { name: 'Arunachal Pradesh', type: 'State', region: 'east', primaryHubs: 'Itanagar, Pasighat', corridors: 'NH-13, NH-415', industrialFocus: 'Regional Infrastructure & Supply' },
  { name: 'Assam', type: 'State', region: 'east', primaryHubs: 'Guwahati, Silchar, Dibrugarh', corridors: 'NH-27, NH-17', industrialFocus: 'NE Pharma & Consumer Manufacturing' },
  { name: 'Bihar', type: 'State', region: 'east', primaryHubs: 'Patna, Begusarai, Muzaffarpur', corridors: 'NH-27, NH-19', industrialFocus: 'Industrial Distribution & Packaging' },
  { name: 'Chhattisgarh', type: 'State', region: 'central', primaryHubs: 'Raipur, Bhilai, Korba', corridors: 'NH-53, NH-30', industrialFocus: 'Steel, Power & Heavy Equipment' },
  { name: 'Goa', type: 'State', region: 'west', primaryHubs: 'Verna, Ponda, Margao', corridors: 'NH-66, NH-748', industrialFocus: 'Formulation Pharma & Industrial Estates' },
  { name: 'Gujarat', type: 'State', region: 'west', primaryHubs: 'Ahmedabad, Vadodara, Ankleshwar, Vapi', corridors: 'NH-48, NE-1, NH-27', industrialFocus: 'Chemicals, APIs & Engineering' },
  { name: 'Haryana', type: 'State', region: 'north', primaryHubs: 'Gurugram, Manesar, Faridabad, Panipat', corridors: 'NH-44, NH-48', industrialFocus: 'Auto OEMs, Machinery & Pharma' },
  { name: 'Himachal Pradesh', type: 'State', region: 'north', primaryHubs: 'Baddi, Parwanoo, Kala Amb, Paonta Sahib', corridors: 'NH-105, NH-5', industrialFocus: 'Major Pharma Formulation Hub' },
  { name: 'Jharkhand', type: 'State', region: 'east', primaryHubs: 'Jamshedpur, Ranchi, Bokaro, Dhanbad', corridors: 'NH-18, NH-19', industrialFocus: 'Heavy Steel, Forgings & Mining Gear' },
  { name: 'Karnataka', type: 'State', region: 'south', primaryHubs: 'Bengaluru, Peenya, Hubballi, Mysuru', corridors: 'NH-44, NH-48, NH-75', industrialFocus: 'Precision Engineering & Biotech' },
  { name: 'Kerala', type: 'State', region: 'south', primaryHubs: 'Kochi, Thiruvananthapuram, Palakkad', corridors: 'NH-66, NH-544', industrialFocus: 'Medical Devices & Specialty Chemicals' },
  { name: 'Madhya Pradesh', type: 'State', region: 'central', primaryHubs: 'Indore, Pithampur, Bhopal, Mandideep', corridors: 'NH-52, NH-47', industrialFocus: 'Pharma SEZ & Auto Manufacturing' },
  { name: 'Maharashtra', type: 'State', region: 'west', primaryHubs: 'Mumbai, Pune, Nashik, Aurangabad, Nagpur', corridors: 'NH-48, NH-66, NH-53', industrialFocus: 'Pharma, Heavy Industry & Ports' },
  { name: 'Manipur', type: 'State', region: 'east', primaryHubs: 'Imphal, Bishnupur', corridors: 'NH-2, NH-37', industrialFocus: 'Healthcare & Essential Freight' },
  { name: 'Meghalaya', type: 'State', region: 'east', primaryHubs: 'Shillong, Byrnihat', corridors: 'NH-6, NH-106', industrialFocus: 'Cement, Alloys & Regional Depots' },
  { name: 'Mizoram', type: 'State', region: 'east', primaryHubs: 'Aizawl, Lunglei', corridors: 'NH-306, NH-2', industrialFocus: 'Institutional & Healthcare Supply' },
  { name: 'Nagaland', type: 'State', region: 'east', primaryHubs: 'Dimapur, Kohima', corridors: 'NH-29, NH-2', industrialFocus: 'NE Gateway & Industrial Cargo' },
  { name: 'Odisha', type: 'State', region: 'east', primaryHubs: 'Bhubaneswar, Cuttack, Rourkela, Jharsuguda', corridors: 'NH-16, NH-55', industrialFocus: 'Aluminium, Steel & Bulk Manufacturing' },
  { name: 'Punjab', type: 'State', region: 'north', primaryHubs: 'Ludhiana, Mohali, Derabassi, Jalandhar', corridors: 'NH-44, NH-5', industrialFocus: 'Machine Tools, Textiles & APIs' },
  { name: 'Rajasthan', type: 'State', region: 'north', primaryHubs: 'Jaipur, Bhiwadi, Neemrana, Udaipur', corridors: 'NH-48, NH-58', industrialFocus: 'Engineering, Pharma & Minerals' },
  { name: 'Sikkim', type: 'State', region: 'east', primaryHubs: 'Rangpo, Gangtok, Singtam', corridors: 'NH-10', industrialFocus: 'Dedicated Pharma Formulation Cluster' },
  { name: 'Tamil Nadu', type: 'State', region: 'south', primaryHubs: 'Chennai, Sriperumbudur, Coimbatore, Hosur', corridors: 'NH-48, NH-16, NH-44', industrialFocus: 'Heavy Auto, Pump & Pharma Clusters' },
  { name: 'Telangana', type: 'State', region: 'south', primaryHubs: 'Hyderabad, Sangareddy, Medak, Warangal', corridors: 'NH-44, NH-65', industrialFocus: 'Bulk Drugs, Biologics & Aerospace' },
  { name: 'Tripura', type: 'State', region: 'east', primaryHubs: 'Agartala, Udaipur', corridors: 'NH-8', industrialFocus: 'Regional Pharma & Manufactured Goods' },
  { name: 'Uttar Pradesh', type: 'State', region: 'north', primaryHubs: 'Noida, Ghaziabad, Kanpur, Lucknow, Varanasi', corridors: 'NH-19, NH-27', industrialFocus: 'Electronics, Industrial & Pharma Depots' },
  { name: 'Uttarakhand', type: 'State', region: 'north', primaryHubs: 'Haridwar, Rudrapur, Pantnagar, Dehradun', corridors: 'NH-334, NH-9', industrialFocus: 'SIDCUL Pharma & Auto Plants' },
  { name: 'West Bengal', type: 'State', region: 'east', primaryHubs: 'Kolkata, Dankuni, Durgapur, Haldia', corridors: 'NH-16, NH-19', industrialFocus: 'Heavy Engineering, Steel & East Ports' },
  { name: 'Andaman & Nicobar Islands', type: 'Union Territory', region: 'south', primaryHubs: 'Port Blair (via Chennai/Kolkata)', corridors: 'Port Feeder Road Links', industrialFocus: 'Multimodal Port-Road Feeder' },
  { name: 'Chandigarh', type: 'Union Territory', region: 'north', primaryHubs: 'Chandigarh Industrial Area', corridors: 'NH-5, NH-152', industrialFocus: 'Baddi-Mohali Pharma Dispatch Gateway' },
  { name: 'Dadra & Nagar Haveli and Daman & Diu', type: 'Union Territory', region: 'west', primaryHubs: 'Silvassa, Vapi Border, Daman', corridors: 'NH-48, NH-848', industrialFocus: 'Plastics, Packaging & Pharma Formulations' },
  { name: 'Delhi (NCT)', type: 'Union Territory', region: 'north', primaryHubs: 'Okhla, Bawana, Narela, Mundka', corridors: 'NH-44, NH-48, NH-9', industrialFocus: 'National Hub & Pharma Cold Depots' },
  { name: 'Jammu & Kashmir', type: 'Union Territory', region: 'north', primaryHubs: 'Jammu, Samba, Bari Brahmana, Srinagar', corridors: 'NH-44', industrialFocus: 'Industrial Estates & Healthcare Supply' },
  { name: 'Ladakh', type: 'Union Territory', region: 'north', primaryHubs: 'Leh, Kargil (Seasonal Window)', corridors: 'NH-1, NH-3', industrialFocus: 'Specialized High-Altitude Freight' },
  { name: 'Lakshadweep', type: 'Union Territory', region: 'south', primaryHubs: 'Kochi Port Consolidation', corridors: 'Coastal Feeder Road Link', industrialFocus: 'Scheduled Container Feeder' },
  { name: 'Puducherry', type: 'Union Territory', region: 'south', primaryHubs: 'Puducherry, Karaikal', corridors: 'NH-32, NH-332', industrialFocus: 'Pharma, Packaging & Industrial Units' },
];
