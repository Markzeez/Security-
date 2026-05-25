import { useState, useEffect, useCallback } from 'react';
import {
  Search, Download, LayoutDashboard, CreditCard,
  Users, Settings, LogOut, SlidersHorizontal, ChevronDown,
  TrendingUp, RefreshCw
} from 'lucide-react';
import { toast } from 'react-toastify';
import {  useNavigate } from 'react-router-dom';
import { residentsApi, paymentsApi, Payment, DashboardStats } from '../../api';
import StatusChip from '../../components/ui/StatusChip';
import Pagination from '../../components/ui/Pagination';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { formatCurrency, formatDateTime, CDA_AREAS } from '../../lib/utils';
import { usePagination } from '../../hooks/usePagination';
import { useAuth } from '../../hooks/useAuth';
import React from 'react';

/* ── tiny helpers ─────────────────────────────────────────── */
const StatCard = ({
  label, value, accent, badge,
}: {
  label: string;
  value: string | number;
  accent?: boolean;
  badge?: string;
}) => (
  <div
    className={`rounded-2xl p-6 flex flex-col gap-3 ${
      accent
        ? 'bg-(--primary-container)'
        : 'bg-white'
    }`}
    style={{ boxShadow: accent ? 'none' : '0 1px 4px rgba(0,103,130,0.06)' }}
  >
    <p className={`text-sm font-medium ${accent ? 'text-white/80' : 'text-(--on-surface-variant)'}`}>
      {label}
    </p>
    <div className="flex items-baseline gap-2">
      <span
        className={`font-extrabold leading-none ${accent ? 'text-white text-5xl' : 'text-(--on-background) text-4xl'}`}
        style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}
      >
        {value}
      </span>
      {badge && (
        <span className="text-sm font-bold text-emerald-500 flex items-center gap-0.5">
          <TrendingUp size={12} /> {badge}
        </span>
      )}
    </div>
  </div>
);

const FilterPill = ({
  label, active, onClick,
}: {
  label: string; active: boolean; onClick: () => void;
}) => {
  const colors: Record<string, string> = {
    unpaid:  active ? 'bg-red-100 text-red-700 border-red-200'    : '',
    paid:    active ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : '',
    pending: active ? 'bg-amber-100 text-amber-700 border-amber-200' : '',
    all:     active ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : '',
  };
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
        colors[label] || (active ? 'bg-primary text-white border-primary' : '')
      } ${!active ? 'border-(--surface-high) text-(--on-surface-variant) hover:border-primary hover:text-primary' : ''}`}
    >
      {label}
    </button>
  );
};

/* ── main component ───────────────────────────────────────── */
const AdminDashboardPage = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [statusFilter, setStatusFilter] = useState('unpaid');
  const [cdaFilter, setCdaFilter] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeNav, setActiveNav] = useState('Dashboard');
  const { page, setPage, resetPage } = usePagination();

  useEffect(() => {
    residentsApi.getStats().then(({ data }) => setStats(data.data)).catch(() => {});
  }, []);

  const fetchPayments = useCallback(() => {
    setIsLoading(true);
    paymentsApi.getAll({ page, limit: 10, search, status: statusFilter, cda: cdaFilter })
      .then(({ data }) => {
        setPayments(data.data);
        setTotal(data.pagination?.total || 0);
        setTotalPages(data.pagination?.totalPages || 1);
      })
      .catch(() => toast.error('Failed to load payments'))
      .finally(() => setIsLoading(false));
  }, [page, search, statusFilter, cdaFilter]);

  useEffect(() => { fetchPayments(); }, [fetchPayments]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    resetPage();
  };

  const handleLogout = () => {
    logout();
    navigate('/admin');
    toast.info('Logged out');
  };

  const handleExport = () => {
    const csv = [
      'Transaction ID,Landlord,Property,CDA,Date,Status,Amount',
      ...payments.map(p =>
        `${p.transactionId},${p.landlordName},"${p.propertyAddress}",${p.communityDevelopmentArea},${formatDateTime(p.createdAt)},${p.status},${p.amount}`
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SecureSanctuary-Report-${Date.now()}.csv`;
    a.click();
    toast.success('Report exported!');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: CreditCard,      label: 'Payments'  },
    { icon: Users,           label: 'Residents' },
    { icon: Settings,        label: 'Settings'  },
  ];

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--surface)', fontFamily: 'Inter, sans-serif' }}>

      {/* ══════════════════ SIDEBAR ══════════════════ */}
      <aside
        className="w-56 fixed inset-y-0 left-0 z-30 flex flex-col"
        style={{ background: 'white', borderRight: '1px solid #f0f4f7' }}
      >
        {/* Brand */}
        <div className="px-6 pt-6 pb-5">
          <p className="text-xs font-bold text-(--on-surface-variant) uppercase tracking-widest mb-0.5">
            Admin Panel
          </p>
          <p className="text-xs text-(--on-surface-variant)/60">Community Security</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 space-y-0.5">
          {navItems.map(({ icon: Icon, label }) => {
            const isActive = activeNav === label;
            return (
              <button
                key={label}
                onClick={() => setActiveNav(label)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all text-left ${
                  isActive
                    ? 'bg-(--primary-fixed) text-primary'
                    : 'text-(--on-surface-variant) hover:bg-(--surface-low) hover:text-(--on-surface)'
                }`}
                style={{ fontFamily: 'Manrope, sans-serif' }}
              >
                <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Admin profile */}
        <div className="p-4" >
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
              style={{ background: 'linear-gradient(135deg, #006782, #6ccff6)' }}
            >
              {admin?.username?.[0]?.toUpperCase() || 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-(--on-surface) truncate" style={{ fontFamily: 'Manrope, sans-serif' }}>
                Admin Profile
              </p>
              <p className="text-xs text-(--on-surface-variant)">{admin?.role || 'Security Lead'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-500 hover:bg-red-50 hover:text-red-700 transition-all"
          >
            <LogOut size={13} /> Sign Out
          </button>
        </div>
      </aside>

      {/* ══════════════════ MAIN CONTENT ══════════════════ */}
      <div className="ml-56 flex-1 flex flex-col min-h-screen mt-10">

        {/* Top navigation bar */}
        {/* <header
          className="sticky top-0 z-20 h-16 flex items-center justify-between px-8"
          style={{
            background: 'rgba(246,250,253,0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(190,200,206,0.2)',
          }}
        >
          <Link
            to="/"
            className="text-xl font-extrabold text-primary"
            style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}
          >
            SecureSanctuary
          </Link>

          <nav className="flex items-center gap-8">
            {['Payments', 'Security', 'Support'].map((item, i) => (
              <button
                key={item}
                className={`text-sm font-medium transition-colors ${
                  i === 0
                    ? 'text-primary relative after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full'
                    : 'text-(--on-surface-variant) hover:text-(--on-surface)'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-xl bg-(--surface-low) flex items-center justify-center text-(--on-surface-variant) hover:bg-[var(--surface-high)] transition-colors">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <span
              className="text-sm font-bold text-primary border-b-2 border-primary pb-0.5"
              style={{ fontFamily: 'Manrope, sans-serif' }}
            >
              Admin Login
            </span>
          </div>
        </header> */}

        {/* ── Page body ── */}
        <main className="flex-1 p-8">

          {/* Page title + Export */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1
                className="text-[2rem] font-extrabold text-(--on-background) leading-tight"
                style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.025em' }}
              >
                Verification Dashboard
              </h1>
              <p className="text-sm text-(--on-surface-variant) mt-1.5 max-w-lg leading-relaxed">
                Oversee real-time security contributions and payment verifications across the CDA
                districts. Maintain community integrity through transparent fiscal monitoring.
              </p>
            </div>

            <button
              onClick={handleExport}
              className="flex items-center gap-2 text-sm font-semibold text-white px-5 py-3 rounded-2xl transition-all hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #006782, #6ccff6)',
                boxShadow: '0 4px 20px rgba(0,103,130,0.25)',
              }}
            >
              <Download size={15} /> Export Report
            </button>
          </div>

          {/* ── KPI cards ── */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <StatCard
              label="Total Collections"
              value={stats ? formatCurrency(stats.totalCollections) : '—'}
              badge="+12%"
            />
            <StatCard
              label="Pending Verifications"
              value={stats?.pendingCount ?? '—'}
              accent
            />
            <StatCard
              label="Active Properties"
              value={stats?.totalProperties ?? '—'}
              badge={`${stats?.activePercentage ?? 0}%`}
            />
          </div>

          {/* ── Filters row ── */}
          <div className="flex items-center gap-3 mb-5 flex-wrap">
            {/* Search */}
            <form onSubmit={handleSearch} className="relative">
              <Search
                size={15}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-(--on-surface-variant)"
              />
              <input
                className="pl-10 pr-4 py-2.5 rounded-2xl text-sm bg-white border-2 border-transparent focus:border-[var(--primary)]/20 focus:bg-white outline-none transition-all w-72"
                style={{
                  background: 'white',
                  boxShadow: '0 1px 4px rgba(0,103,130,0.08)',
                  fontFamily: 'Inter, sans-serif',
                  color: 'var(--on-surface)',
                }}
                placeholder="Search Transaction ID or Landlord..."
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
              />
            </form>

            {/* Filter label */}
            <span className="text-xs font-bold text-(--on-surface-variant) uppercase tracking-widest ml-2">
              Filter:
            </span>

            {/* Status pills */}
            {['unpaid', 'paid', 'pending', 'all'].map(s => (
              <FilterPill
                key={s}
                label={s}
                active={statusFilter === s}
                onClick={() => { setStatusFilter(s); resetPage(); }}
              />
            ))}

            {/* CDA dropdown */}
            <div className="relative ml-auto">
              <select
                className="appearance-none pl-4 pr-9 py-2.5 rounded-2xl text-sm font-medium border-2 border-transparent outline-none cursor-pointer transition-all"
                style={{
                  background: 'white',
                  boxShadow: '0 1px 4px rgba(0,103,130,0.08)',
                  color: 'var(--on-surface)',
                  fontFamily: 'Inter, sans-serif',
                }}
                value={cdaFilter}
                onChange={e => { setCdaFilter(e.target.value); resetPage(); }}
              >
                <option value="">All CDA Areas</option>
                {CDA_AREAS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-(--on-surface-variant) pointer-events-none"
              />
            </div>

            {/* Advanced filter button */}
            <button
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-(--on-surface-variant) hover:text-primary transition-colors"
              style={{ background: 'white', boxShadow: '0 1px 4px rgba(0,103,130,0.08)' }}
              title="Advanced filters"
            >
              <SlidersHorizontal size={16} />
            </button>
          </div>

          {/* ── Transactions table ── */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'white',
              boxShadow: '0 2px 16px rgba(0,103,130,0.07)',
            }}
          >
            {isLoading ? (
              <div className="flex items-center justify-center py-24">
                <LoadingSpinner size="lg" text="Loading transactions…" />
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr style={{ background: 'var(--surface-low)' }}>
                        {[
                          { label: 'Transaction ID', w: 'w-36'  },
                          { label: 'Landlord Name',  w: 'w-44'  },
                          { label: 'Property Address', w: 'w-64' },
                          { label: 'CDA Area',       w: 'w-36'  },
                          { label: 'Timestamp',      w: 'w-44'  },
                          { label: 'Status',         w: 'w-28'  },
                        ].map(({ label, w }) => (
                          <th
                            key={label}
                            className={`text-left px-6 py-4 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap ${w}`}
                            style={{ color: 'var(--on-surface-variant)' }}
                          >
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {payments.length === 0 ? (
                        <tr>
                          <td colSpan={6}>
                            <div className="flex flex-col items-center justify-center py-20 gap-3">
                              <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                                style={{ background: 'var(--surface-low)' }}
                              >
                                <RefreshCw size={24} style={{ color: 'var(--outline-variant)' }} />
                              </div>
                              <p className="text-sm font-medium" style={{ color: 'var(--on-surface-variant)' }}>
                                No transactions found
                              </p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        payments.map((p, idx) => (
                          <tr
                            key={p._id}
                            className="group transition-colors"
                            style={{
                              borderTop: '1px solid var(--surface-low)',
                              background: idx % 2 === 0 ? 'white' : 'transparent',
                            }}
                            onMouseEnter={e => {
                              (e.currentTarget as HTMLElement).style.background = 'rgba(188,233,255,0.18)';
                            }}
                            onMouseLeave={e => {
                              (e.currentTarget as HTMLElement).style.background =
                                idx % 2 === 0 ? 'white' : 'transparent';
                            }}
                          >
                            {/* Transaction ID */}
                            <td className="px-6 py-4">
                              <span
                                className="text-xs font-bold font-mono"
                                style={{ color: 'var(--primary)' }}
                              >
                                #{p.transactionId}
                              </span>
                            </td>

                            {/* Landlord */}
                            <td className="px-6 py-4">
                              <span
                                className="text-sm font-semibold whitespace-nowrap"
                                style={{ fontFamily: 'Manrope, sans-serif', color: 'var(--on-surface)' }}
                              >
                                {p.landlordName}
                              </span>
                            </td>

                            {/* Address */}
                            <td className="px-6 py-4 max-w-xs">
                              <span
                                className="text-sm truncate block"
                                style={{ color: 'var(--on-surface-variant)' }}
                              >
                                {p.propertyAddress}
                              </span>
                            </td>

                            {/* CDA */}
                            <td className="px-6 py-4">
                              <span
                                className="text-sm whitespace-nowrap"
                                style={{ color: 'var(--on-surface-variant)' }}
                              >
                                {p.communityDevelopmentArea}
                              </span>
                            </td>

                            {/* Timestamp */}
                            <td className="px-6 py-4">
                              <span
                                className="text-sm whitespace-nowrap tabular-nums"
                                style={{ color: 'var(--on-surface-variant)' }}
                              >
                                {formatDateTime(p.createdAt)}
                              </span>
                            </td>

                            {/* Status */}
                            <td className="px-6 py-4">
                              <StatusChip
                                status={p.status as 'paid' | 'unpaid' | 'pending' | 'failed'}
                              />
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination footer */}
                <div
                  className="px-6 py-4"
                  style={{ borderTop: '1px solid var(--surface-low)' }}
                >
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    total={total}
                    limit={10}
                    onPageChange={setPage}
                  />
                </div>
              </>
            )}
          </div>
        </main>

        {/* Slim footer
        <footer
          className="py-6 px-8 flex items-center justify-between"
          style={{ borderTop: '1px solid var(--surface-low)' }}
        >
          <span
            className="font-bold text-[var(--primary)]"
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            SecureSanctuary
          </span>
          <div className="flex items-center gap-6">
            {['Help Center', 'Terms of Service', 'Privacy Policy'].map(item => (
              <a
                key={item}
                href="#"
                className="text-xs text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors"
              >
                {item}
              </a>
            ))}
            <span className="text-xs text-[var(--on-surface-variant)]">
              © 2024 SecureSanctuary Portal
            </span>
          </div>
        </footer> */}
      </div>
    </div>
  );
};

export default AdminDashboardPage;
