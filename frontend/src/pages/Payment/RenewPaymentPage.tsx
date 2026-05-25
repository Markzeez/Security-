import { useState, useRef } from 'react';
import {
  Search, RefreshCw, MapPin, Home, CheckCircle2,
  Clock, AlertCircle, ChevronRight, ArrowLeft, History, Loader2,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

import PaymentModal from '../../components/PaymentModal/PaymentModal';
import StatusChip from '../../components/ui/StatusChip';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { residentsApi, Resident, Payment, OCCUPANT_TYPE_LABELS } from '../../api';
import { formatCurrency, formatDate } from '../../lib/utils';
import React from 'react';

// Monthly rates per occupant type (must match backend OCCUPANT_RATES)
const OCCUPANT_MONTHLY_RATES: Record<string, number> = {
  single_room:      1000,
  mini_flat:        2000,
  duplex:           5000,
  two_bedroom_flat: 3000,
  other:            1500,
};

function calcNextAmount(r: Resident): number {
  const monthly = OCCUPANT_MONTHLY_RATES[r.occupantType] ?? 1000;
  return r.paymentType === 'yearly' ? monthly * 12 : monthly;
}

/* ─── helpers ─────────────────────────────────────────────────────────────── */
const isOverdue = (r: Resident) => {
  if (!r.nextPaymentDue) return false;
  return new Date(r.nextPaymentDue) < new Date();
};

const isDueSoon = (r: Resident) => {
  if (!r.nextPaymentDue) return false;
  const due = new Date(r.nextPaymentDue);
  const diffDays = Math.ceil((due.getTime() - Date.now()) / 86_400_000);
  return diffDays >= 0 && diffDays <= 7;
};

const renewalBadge = (r: Resident) => {
  if (isOverdue(r))  return { label: 'Overdue',  color: 'bg-red-100 text-red-700' };
  if (isDueSoon(r))  return { label: 'Due Soon', color: 'bg-amber-100 text-amber-700' };
  if (r.paymentStatus === 'paid') return { label: 'Active',   color: 'bg-emerald-100 text-emerald-700' };
  return null;
};

/* ─── ResidentCard ─────────────────────────────────────────────────────────── */
const ResidentCard = ({
  resident,
  onSelect,
}: { resident: Resident; onSelect: (r: Resident) => void }) => {
  const badge = renewalBadge(resident);
  const nextAmount = formatCurrency(calcNextAmount(resident));
  const occupantLabel = OCCUPANT_TYPE_LABELS[resident.occupantType] ?? resident.occupantType;

  return (
    <div className="card p-6 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
      onClick={() => onSelect(resident)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="text-base font-bold text-[var(--on-background)] truncate">{resident.fullName}</h3>
            {badge && (
              <span className={`chip text-xs ${badge.color}`}>{badge.label}</span>
            )}
          </div>
          <p className="text-sm text-[var(--on-surface-variant)]">{resident.landlordName}</p>
        </div>
        <StatusChip status={resident.paymentStatus} className="ml-3 shrink-0" />
      </div>

      <div className="space-y-2 mb-5">
        <div className="flex items-start gap-2 text-sm text-[var(--on-surface-variant)]">
          <MapPin size={14} className="mt-0.5 shrink-0 text-[var(--primary)]" />
          <span className="truncate">{resident.propertyAddress}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
          <Home size={14} className="shrink-0 text-[var(--primary)]" />
          <span>{occupantLabel}</span>
          <span className="text-[var(--outline-variant)]">·</span>
          <span className="capitalize">{resident.paymentType}</span>
        </div>
        {resident.lastPaymentDate && (
          <div className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)]">
            <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
            <span>Last paid: {formatDate(resident.lastPaymentDate)}</span>
          </div>
        )}
        {resident.nextPaymentDue && (
          <div className={`flex items-center gap-2 text-sm font-medium ${isOverdue(resident) ? 'text-red-600' : isDueSoon(resident) ? 'text-amber-600' : 'text-[var(--on-surface-variant)]'}`}>
            <Clock size={14} className="shrink-0" />
            <span>Next due: {formatDate(resident.nextPaymentDue)}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[var(--surface-low)]">
        <div>
          <p className="text-xs text-[var(--on-surface-variant)]">Next payment</p>
          <p className="text-lg font-bold text-[var(--primary)]"
            style={{ fontFamily: 'Manrope, sans-serif' }}>{nextAmount}</p>
        </div>
        <button className="btn-primary py-2.5 px-5 text-sm gap-2 group-hover:shadow-lg">
          <RefreshCw size={14} /> Renew Now
        </button>
      </div>
    </div>
  );
};

/* ─── PaymentHistoryTimeline ───────────────────────────────────────────────── */
const PaymentHistoryTimeline = ({ history }: { history: Payment[] }) => {
  if (!history.length) return (
    <div className="text-center py-8 text-[var(--on-surface-variant)] text-sm">No payment history found.</div>
  );
  return (
    <div className="space-y-3">
      {history.map((p, i) => (
        <div key={p._id} className="flex items-start gap-4">
          {/* Timeline spine */}
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              p.status === 'paid' ? 'bg-emerald-100' : p.status === 'pending' ? 'bg-amber-100' : 'bg-red-100'
            }`}>
              {p.status === 'paid'
                ? <CheckCircle2 size={16} className="text-emerald-600" />
                : p.status === 'pending'
                ? <Clock size={16} className="text-amber-600" />
                : <AlertCircle size={16} className="text-red-600" />}
            </div>
            {i < history.length - 1 && (
              <div className="w-0.5 flex-1 min-h-4 bg-[var(--surface-low)] mt-1" />
            )}
          </div>
          {/* Content */}
          <div className="flex-1 pb-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <p className="text-xs font-mono text-[var(--primary)] font-semibold">#{p.transactionId}</p>
                <p className="text-sm font-semibold text-[var(--on-surface)] capitalize"
                  style={{ fontFamily: 'Manrope, sans-serif' }}>
                  {p.paymentType} · {p.paymentMethod}
                </p>
                <p className="text-xs text-[var(--on-surface-variant)]">
                  {p.paidAt ? formatDate(p.paidAt) : formatDate(p.createdAt)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-base font-bold text-[var(--on-background)]"
                  style={{ fontFamily: 'Manrope, sans-serif' }}>{formatCurrency(p.amount)}</p>
                <StatusChip status={p.status as 'paid'|'unpaid'|'pending'|'failed'} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ─── Main Page ────────────────────────────────────────────────────────────── */
const RenewPaymentPage = () => {
  const [query, setQuery]             = useState('');
  const [results, setResults]         = useState<Resident[]>([]);
  const [searched, setSearched]       = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [selected, setSelected]       = useState<Resident | null>(null);
  const [history, setHistory]         = useState<Payment[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  /* Search */
  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (query.trim().length < 3) {
      toast.warning('Please enter at least 3 characters to search.');
      return;
    }
    setIsSearching(true);
    setSearched(false);
    setSelected(null);
    try {
      const { data } = await residentsApi.lookup(query.trim());
      setResults(data.data);
      setSearched(true);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    } catch {
      toast.error('Search failed. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  /* Select resident → load their history */
  const handleSelect = async (r: Resident) => {
    setSelected(r);
    setLoadingHistory(true);
    try {
      const { data } = await residentsApi.getPaymentHistory(r._id);
      setHistory(data.data);
    } catch {
      setHistory([]);
    } finally {
      setLoadingHistory(false);
    }
  };

  /* After successful payment, refresh resident data */
  const handlePaymentClose = async () => {
    setShowPayment(false);
    if (selected) {
      try {
        const { data } = await residentsApi.lookup(selected.fullName);
        const refreshed = data.data.find(r => r._id === selected._id);
        if (refreshed) setSelected(refreshed);
        const histRes = await residentsApi.getPaymentHistory(selected._id);
        setHistory(histRes.data.data);
      } catch { /* silent */ }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface)]">
    

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">

        {/* ── Header ── */}
        <div className="mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors mb-6">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--primary-fixed)] flex items-center justify-center">
              <RefreshCw size={22} className="text-[var(--primary)]" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[var(--on-background)]"
                style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
                Renew Security Levy
              </h1>
              <p className="text-[var(--on-surface-variant)] mt-0.5 text-sm">
                Find your existing record and pay for the next month or year.
              </p>
            </div>
          </div>
        </div>

        {/* ── How it works ── */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { step: '01', icon: Search,       label: 'Search',  desc: 'Enter your name, address or transaction ID' },
            { step: '02', icon: CheckCircle2, label: 'Select',  desc: 'Pick your property from the results' },
            { step: '03', icon: RefreshCw,    label: 'Renew',   desc: 'Choose monthly or yearly and pay securely' },
          ].map(({ step, icon: Icon, label, desc }) => (
            <div key={step} className="flex items-start gap-4 bg-[var(--surface-lowest)] rounded-2xl p-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-container)] flex items-center justify-center shrink-0">
                <Icon size={16} className="text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-[var(--primary)] mb-0.5">STEP {step}</p>
                <p className="text-sm font-bold text-[var(--on-surface)]"
                  style={{ fontFamily: 'Manrope, sans-serif' }}>{label}</p>
                <p className="text-xs text-[var(--on-surface-variant)]">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Search Bar ── */}
        <form onSubmit={handleSearch} className="mb-10">
          <div className="relative max-w-2xl">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)]" />
            <input
              className="input-field pl-12 pr-36 py-4 text-base rounded-2xl"
              placeholder="Search by name, address, phone or transaction ID…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button
              type="submit"
              disabled={isSearching}
              className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2.5 px-5 text-sm gap-2"
            >
              {isSearching ? <Loader2 size={15} className="animate-spin" /> : <Search size={15} />}
              {isSearching ? 'Searching…' : 'Search'}
            </button>
          </div>
          <p className="text-xs text-[var(--on-surface-variant)] mt-2 ml-1">
            Tip: You can search by your full name, property address, landlord name, phone number, or a previous transaction ID.
          </p>
        </form>

        {/* ── Results ── */}
        <div ref={resultsRef}>
          {isSearching && (
            <div className="flex justify-center py-16">
              <LoadingSpinner size="lg" text="Searching residents…" />
            </div>
          )}

          {searched && !isSearching && (
            <>
              {results.length === 0 ? (
                <div className="card p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[var(--surface-low)] flex items-center justify-center mx-auto mb-4">
                    <Search size={28} className="text-[var(--outline-variant)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--on-background)] mb-2"
                    style={{ fontFamily: 'Manrope, sans-serif' }}>No residents found</h3>
                  <p className="text-sm text-[var(--on-surface-variant)] mb-6">
                    We couldn't find any resident matching "<strong>{query}</strong>".
                    If you haven't registered yet, you can do so now.
                  </p>
                  <Link to="/register" className="btn-primary inline-flex gap-2">
                    Register & Pay <ChevronRight size={16} />
                  </Link>
                </div>
              ) : (
                <>
                  <p className="text-sm text-[var(--on-surface-variant)] mb-4 font-medium">
                    Found <span className="font-bold text-[var(--on-surface)]">{results.length}</span> result{results.length !== 1 ? 's' : ''} for "{query}"
                  </p>

                  {!selected ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {results.map(r => (
                        <ResidentCard key={r._id} resident={r} onSelect={handleSelect} />
                      ))}
                    </div>
                  ) : (
                    /* ── Selected Resident Detail ── */
                    <div className="grid lg:grid-cols-5 gap-6">
                      {/* Left: details */}
                      <div className="lg:col-span-3 space-y-5">
                        {/* Back to results */}
                        <button
                          onClick={() => setSelected(null)}
                          className="inline-flex items-center gap-2 text-sm text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
                        >
                          <ArrowLeft size={14} /> Back to results
                        </button>

                        {/* Resident summary card */}
                        <div className="card p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h2 className="text-xl font-bold text-[var(--on-background)]"
                                  style={{ fontFamily: 'Manrope, sans-serif' }}>{selected.fullName}</h2>
                                <StatusChip status={selected.paymentStatus} />
                                {renewalBadge(selected) && (
                                  <span className={`chip text-xs ${renewalBadge(selected)!.color}`}>
                                    {renewalBadge(selected)!.label}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-[var(--on-surface-variant)] mt-0.5">{selected.landlordName}</p>
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-4">
                            {[
                              { label: 'Property Address', value: selected.propertyAddress, icon: MapPin },
                              { label: 'CDA Area', value: selected.communityDevelopmentArea, icon: MapPin },
                              { label: 'LGA', value: selected.localGovernmentArea, icon: MapPin },
                              { label: 'Occupant Type', value: OCCUPANT_TYPE_LABELS[selected.occupantType] ?? selected.occupantType, icon: Home },
                              { label: 'Last Paid', value: selected.lastPaymentDate ? formatDate(selected.lastPaymentDate) : 'Never', icon: CheckCircle2 },
                              { label: 'Next Due', value: selected.nextPaymentDue ? formatDate(selected.nextPaymentDue) : '—', icon: Clock },
                            ].map(({ label, value, icon: Icon }) => (
                              <div key={label} className="bg-[var(--surface-low)] rounded-xl p-3">
                                <div className="flex items-center gap-1.5 mb-1">
                                  <Icon size={12} className="text-[var(--primary)]" />
                                  <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wider">{label}</p>
                                </div>
                                <p className="text-sm font-semibold text-[var(--on-surface)]"
                                  style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
                              </div>
                            ))}
                          </div>

                          {/* Overdue warning */}
                          {isOverdue(selected) && (
                            <div className="mt-4 flex items-start gap-3 bg-red-50 border border-red-100 rounded-xl p-4">
                              <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                              <div>
                                <p className="text-sm font-bold text-red-700">Payment Overdue</p>
                                <p className="text-xs text-red-600 mt-0.5">
                                  Your security levy was due on {formatDate(selected.nextPaymentDue!)}. Please renew immediately to maintain community security coverage.
                                </p>
                              </div>
                            </div>
                          )}

                          {/* CTA */}
                          <button
                            onClick={() => setShowPayment(true)}
                            className="btn-primary w-full justify-center mt-6 py-4 text-base gap-2"
                          >
                            <RefreshCw size={18} /> Renew Security Levy
                          </button>
                          <p className="text-center text-xs text-[var(--on-surface-variant)] mt-2">
                            Next period amount: <strong>{formatCurrency(calcNextAmount(selected))}</strong>
                          </p>
                        </div>
                      </div>

                      {/* Right: payment history */}
                      <div className="lg:col-span-2">
                        <div className="card p-6 sticky top-24">
                          <div className="flex items-center gap-2 mb-5">
                            <History size={16} className="text-[var(--primary)]" />
                            <h3 className="text-base font-bold text-[var(--on-surface)]"
                              style={{ fontFamily: 'Manrope, sans-serif' }}>Payment History</h3>
                          </div>
                          {loadingHistory ? (
                            <LoadingSpinner size="md" text="Loading history…" className="py-8" />
                          ) : (
                            <PaymentHistoryTimeline history={history} />
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        {/* Empty state (before search) */}
        {!searched && !isSearching && (
          <div className="card p-12 text-center max-w-lg mx-auto">
            <div className="w-20 h-20 rounded-full bg-[var(--primary-fixed)] flex items-center justify-center mx-auto mb-6">
              <RefreshCw size={32} className="text-[var(--primary)]" />
            </div>
            <h3 className="text-xl font-bold text-[var(--on-background)] mb-2"
              style={{ fontFamily: 'Manrope, sans-serif' }}>Find Your Record</h3>
            <p className="text-sm text-[var(--on-surface-variant)] mb-6">
              Search above using your name, property address, or a previous transaction ID to find your record and renew your levy.
            </p>
            <p className="text-xs text-[var(--on-surface-variant)]">
              First time? <Link to="/register" className="text-[var(--primary)] font-semibold hover:underline">Register here →</Link>
            </p>
          </div>
        )}
      </main>

  

      {/* Payment Modal */}
      {showPayment && selected && (
        <PaymentModal
          resident={selected}
          onClose={handlePaymentClose}
          paymentHistory={history}
          isRenewal
        />
      )}
    </div>
  );
};

export default RenewPaymentPage;
