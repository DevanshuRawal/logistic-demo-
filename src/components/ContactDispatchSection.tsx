import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { ALL_INDIA_COVERAGE } from '../data/logisticsData';

interface ContactDispatchSectionProps {
  preselectedOriginState: string;
  preselectedVehicleLength: string;
}

interface InquiryReceipt {
  referenceId: string;
  companyName: string;
  originState: string;
  destinationState: string;
  vehicleLength: string;
  payloadTons: number;
  createdAt: string;
}

const VEHICLE_OPTIONS = [
  '6ft - 14ft Feeder',
  '17ft - 24ft Closed Box',
  '17ft - 32ft Pharma Reefer',
  '32ft SXL / MXL Container',
  '48ft Multi-Axle Trailer',
];

const SECTOR_OPTIONS = [
  'Pharmaceutical & Formulations',
  'API & Specialty Chemicals',
  'Industrial Manufacturing & OEM',
  'Heavy Plant Machinery & Steel',
];

const STORAGE_KEY = 'sfw_recent_dispatch_inquiries';

export default function ContactDispatchSection({
  preselectedOriginState,
  preselectedVehicleLength,
}: ContactDispatchSectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState(SECTOR_OPTIONS[0]);
  const [vehicleLength, setVehicleLength] = useState('32ft SXL / MXL Container');
  const [payloadTons, setPayloadTons] = useState<number>(18);
  const [originState, setOriginState] = useState('Gujarat');
  const [destinationState, setDestinationState] = useState('Telangana');
  const [cargoNotes, setCargoNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [latestReceipt, setLatestReceipt] = useState<InquiryReceipt | null>(null);
  const [recentReceipts, setRecentReceipts] = useState<InquiryReceipt[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setRecentReceipts(parsed.slice(0, 3));
        }
      }
    } catch {
      // Ignore storage parsing errors
    }
  }, []);

  useEffect(() => {
    if (preselectedOriginState) {
      const matched = ALL_INDIA_COVERAGE.find((s) =>
        s.name.toLowerCase().includes(preselectedOriginState.toLowerCase()),
      );
      if (matched) {
        setOriginState(matched.name);
      }
    }
  }, [preselectedOriginState]);

  useEffect(() => {
    if (preselectedVehicleLength && VEHICLE_OPTIONS.includes(preselectedVehicleLength)) {
      setVehicleLength(preselectedVehicleLength);
      if (preselectedVehicleLength.includes('6ft')) setPayloadTons(2);
      else if (preselectedVehicleLength.includes('48ft')) setPayloadTons(45);
      else if (preselectedVehicleLength.includes('32ft')) setPayloadTons(18);
    }
  }, [preselectedVehicleLength]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!companyName.trim() || !contactName.trim() || !phone.trim() || !email.trim()) {
      setErrorMessage('Please fill in company, contact person, phone, and business email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid business email address.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setErrorMessage('Please enter a valid 10-digit Indian phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: companyName.trim(),
          contactName: contactName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          sector,
          vehicleLength,
          payloadTons,
          originState,
          destinationState,
          cargoNotes: cargoNotes.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to submit dispatch inquiry.');
      }

      const receipt: InquiryReceipt = {
        referenceId: data.referenceId,
        companyName: data.companyName,
        originState: data.originState,
        destinationState: data.destinationState,
        vehicleLength: data.vehicleLength,
        payloadTons: data.payloadTons,
        createdAt: data.createdAt,
      };

      setLatestReceipt(receipt);
      const updatedHistory = [receipt, ...recentReceipts].slice(0, 3);
      setRecentReceipts(updatedHistory);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
      } catch {
        // Ignore storage write error
      }

      setCompanyName('');
      setContactName('');
      setPhone('');
      setEmail('');
      setCargoNotes('');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to submit dispatch inquiry.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-slate-950 py-20 text-slate-100 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-sky-400">
              24/7 Operations &amp; Dispatch Desk
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Schedule your pan-India lane consultation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Share your origin state, destination state, vehicle length requirement (6ft to 48ft), and payload weight (0 to 70 tons). Our route control desk confirms fleet placement availability directly.
            </p>

            <div className="mt-10 space-y-6 border-t border-slate-800 pt-8">
              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    National Dispatch Control Tower
                  </p>
                  <a
                    href="tel:+912248907100"
                    className="mt-1 block font-mono text-base font-semibold text-white hover:text-sky-300"
                  >
                    +91 22 4890 7100
                  </a>
                  <p className="mt-0.5 text-xs text-slate-400">
                    24/7 Fleet Placement &amp; Highway Tracking Desk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Enterprise Operations &amp; Pharma Desk
                  </p>
                  <a
                    href="mailto:dispatch@sankalpfreight.in"
                    className="mt-1 block font-mono text-base font-semibold text-white hover:text-sky-300"
                  >
                    dispatch@sankalpfreight.in
                  </a>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Dedicated account onboarding for manufacturing &amp; pharma lanes
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Central Corridor Command Hub
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Logistics Park Phase II, Bhiwandi – Thane Corridor, Maharashtra 421302
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Regional Hubs: Baddi · Delhi NCR · Ahmedabad · Hyderabad · Bengaluru · Kolkata
                  </p>
                </div>
              </div>
            </div>

            {recentReceipts.length > 0 && (
              <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900/70 p-5">
                <p className="text-xs font-semibold text-slate-300">
                  Your Recent Dispatch Inquiries
                </p>
                <ul className="mt-3 divide-y divide-slate-800 text-xs">
                  {recentReceipts.map((item) => (
                    <li key={item.referenceId} className="py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-sky-400">
                          {item.referenceId}
                        </span>
                        <span className="font-mono text-slate-400 tabular-nums">
                          {item.payloadTons} Tons · {item.vehicleLength}
                        </span>
                      </div>
                      <p className="mt-1 text-slate-300">
                        {item.companyName} — {item.originState} to {item.destinationState}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Dispatch Inquiry Form */}
          <div className="rounded-xl border border-slate-800 bg-white p-6 text-slate-900 sm:p-8 lg:col-span-7">
            <div className="border-b border-slate-200 pb-5">
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                Fleet Placement &amp; Lane Inquiry
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Request vehicle availability for single dispatches or scheduled plant-to-depot contracts.
              </p>
            </div>

            {latestReceipt && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-950"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div className="text-sm">
                  <p className="font-semibold">
                    Dispatch inquiry logged — Reference{' '}
                    <span className="font-mono">{latestReceipt.referenceId}</span>
                  </p>
                  <p className="mt-1 text-emerald-800">
                    Route: {latestReceipt.originState} to {latestReceipt.destinationState} ·{' '}
                    {latestReceipt.vehicleLength} · {latestReceipt.payloadTons} Tons. Our regional operations coordinator will reach out shortly.
                  </p>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Company / Plant Name *
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. MedCore Formulations Pvt. Ltd."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Logistics Coordinator Name *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Business Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="supplychain@company.in"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sector"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Industry Sector
                  </label>
                  <select
                    id="sector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  >
                    {SECTOR_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="vehicleLength"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Vehicle Length Class (6ft – 48ft)
                  </label>
                  <select
                    id="vehicleLength"
                    value={vehicleLength}
                    onChange={(e) => setVehicleLength(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  >
                    {VEHICLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="originState"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Loading Origin State / UT *
                  </label>
                  <select
                    id="originState"
                    value={originState}
                    onChange={(e) => setOriginState(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  >
                    {ALL_INDIA_COVERAGE.map((st) => (
                      <option key={`orig-${st.name}`} value={st.name}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="destinationState"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Unloading Destination State / UT *
                  </label>
                  <select
                    id="destinationState"
                    value={destinationState}
                    onChange={(e) => setDestinationState(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-700 focus:outline-none"
                  >
                    {ALL_INDIA_COVERAGE.map((st) => (
                      <option key={`dest-${st.name}`} value={st.name}>
                        {st.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="payloadTons"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Consignment Payload Weight (0 – 70 Tons)
                  </label>
                  <span className="font-mono text-sm font-semibold text-sky-700 tabular-nums">
                    {payloadTons} Tons
                  </span>
                </div>
                <input
                  id="payloadTons"
                  type="range"
                  min={0}
                  max={70}
                  step={1}
                  value={payloadTons}
                  onChange={(e) => setPayloadTons(Number(e.target.value))}
                  className="mt-2 h-2 w-full cursor-pointer accent-sky-700"
                />
                <div className="mt-1 flex justify-between font-mono text-xs text-slate-400 tabular-nums">
                  <span>0 Tons (Part / Micro Load)</span>
                  <span>35 Tons</span>
                  <span>70 Tons (Heavy Trailer)</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="cargoNotes"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Cargo Specifications &amp; Handling Requirements
                </label>
                <textarea
                  id="cargoNotes"
                  rows={3}
                  value={cargoNotes}
                  onChange={(e) => setCargoNotes(e.target.value)}
                  placeholder="Mention pallet dimensions, temperature range (e.g. 2°C–8°C or ambient), crane loading, or recurring dispatch schedule..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                {submitting ? 'Submitting Dispatch Inquiry...' : 'Submit Dispatch Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
