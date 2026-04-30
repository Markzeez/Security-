import { useState, useEffect, useCallback } from 'react';
import { Search, Download, LayoutDashboard, CreditCard, Users, Settings, LogOut, Filter } from 'lucide-react';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { residentsApi, paymentsApi, type Payment, type DashboardStats } from '../api';
import StatusChip from '../components/ui/StatusChip';
import Pagination from '../components/ui/Pagination';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { formatCurrency, formatDateTime, CDA_AREAS } from '../lib/utils';
import { usePagination } from '../hooks/usePagination';
import { useAuth } from '../hooks/useAuth';
import Footer from '../components/layout/Footer';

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
  const { page, setPage, resetPage } = usePagination();

  useEffect(() => {
    residentsApi.getStats()
      .then(({ data }) => setStats(data.data))
      .catch(() => {});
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

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchPayments();
    }, 0);
    return () => clearTimeout(timeoutId);
  }, [fetchPayments]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    resetPage();
  };

  const handleLogout = () => {
    logout();
    navigate('/admin');
    toast.info('Logged out successfully');
  };

  const handleExport = () => {
    const csv = ['Transaction ID,Landlord,Property,CDA,Date,Status,Amount',
      ...payments.map(p => `${p.transactionId},${p.landlordName},"${p.propertyAddress}",${p.communityDevelopmentArea},${formatDateTime(p.createdAt)},${p.status},${p.amount}`)
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `SecureSanctuary-Report-${Date.now()}.csv`; a.click();
    toast.success('Report exported!');
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: CreditCard, label: 'Payments', active: false },
    { icon: Users, label: 'Residents', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <div className="min-h-screen flex bg-[var(--surface)]">
      {/* Sidebar */}
      <aside className="w-56 bg-[var(--surface-lowest)] flex flex-col shadow-sm fixed inset-y-0 left-0 z-30">
        <div className="p-6 border-b border-[var(--surface-low)]">
          <p className="text-sm font-bold text-[var(--on-surface)]" style={{ fontFamily: 'Manrope, sans-serif' }}>Admin Panel</p>
          <p className="text-xs text-[var(--on-surface-variant)]">Community Security</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ icon: Icon, label, active }) => (
            <button key={label} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${active ? 'bg-[var(--primary-fixed)] text-[var(--primary)]' : 'text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)]'}`}
              style={{ fontFamily: 'Manrope, sans-serif' }}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-[var(--surface-low)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-full bg-[var(--primary)] flex items-center justify-center text-white font-bold text-sm">
              {admin?.username?.[0]?.toUpperCase() || 'A'}
            </div>
            <div>
              <p className="text-xs font-bold text-[var(--on-surface)]" style={{ fontFamily: 'Manrope, sans-serif' }}>Admin Profile</p>
              <p className="text-xs text-[var(--on-surface-variant)]">{admin?.role || 'Security Lead'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 text-xs text-red-500 hover:text-red-700 font-semibold px-2 py-1">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="ml-56 flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 glass border-b border-[var(--outline-variant)]/20 h-16 flex items-center justify-between px-8">
          <Link to="/" className="font-bold text-[var(--primary)] text-xl" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}>SecureSanctuary</Link>
          <div className="flex items-center gap-8 text-sm text-[var(--on-surface-variant)]">
            <span className="hover:text-[var(--primary)] cursor-pointer">Payments</span>
            <span className="hover:text-[var(--primary)] cursor-pointer">Security</span>
            <span className="hover:text-[var(--primary)] cursor-pointer">Support</span>
          </div>
          <span className="text-sm font-bold text-[var(--primary)] border-b-2 border-[var(--primary)]" style={{ fontFamily: 'Manrope, sans-serif' }}>Admin Login</span>
        </header>

        <main className="flex-1 p-8">
          {/* Page header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
                Verification Dashboard
              </h1>
              <p className="text-[var(--on-surface-variant)] mt-1 max-w-xl text-sm">
                Oversee real-time security contributions and payment verifications across the CDA districts. Maintain community integrity through transparent fiscal monitoring.
              </p>
            </div>
            <button onClick={handleExport} className="btn-primary gap-2 text-sm">
              <Download size={15} /> Export Report
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-[var(--surface-lowest)] rounded-2xl p-6">
              <p className="text-sm text-[var(--on-surface-variant)] mb-3">Total Collections</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  {stats ? formatCurrency(stats.totalCollections) : '—'}
                </p>
                <span className="text-sm text-emerald-600 font-semibold">+12%</span>
              </div>
            </div>
            <div className="bg-[var(--primary-container)] rounded-2xl p-6">
              <p className="text-sm text-white/80 mb-3">Pending Verifications</p>
              <p className="text-4xl font-bold text-white" style={{ fontFamily: 'Manrope, sans-serif' }}>
                {stats?.pendingCount ?? '—'}
              </p>
            </div>
            <div className="bg-[var(--surface-lowest)] rounded-2xl p-6">
              <p className="text-sm text-[var(--on-surface-variant)] mb-3">Active Properties</p>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                  {stats?.totalProperties ?? '—'}
                </p>
                <span className="text-sm text-[var(--on-surface-variant)] font-semibold">{stats?.activePercentage ?? 0}%</span>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4 mb-6">
            <form onSubmit={handleSearch} className="relative flex-1 max-w-sm">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)]" />
              <input className="input-field pl-10 pr-24 text-sm py-3" placeholder="Search Transaction ID or Landlord..." value={searchInput} onChange={e => setSearchInput(e.target.value)} />
              <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-xs btn-primary py-1.5 px-3">Go</button>
            </form>
            <div className="flex items-center gap-2 text-sm text-[var(--on-surface-variant)] font-semibold ml-auto">
              <Filter size={14} /> FILTER:
            </div>
            {['all', 'paid', 'unpaid', 'pending'].map(s => (
              <button key={s} onClick={() => { setStatusFilter(s); resetPage(); }}
                className={`chip capitalize transition-all ${statusFilter === s ? (s === 'paid' ? 'chip-paid' : s === 'unpaid' ? 'chip-unpaid' : s === 'pending' ? 'chip-pending' : 'bg-[var(--primary)] text-white') : 'bg-[var(--surface-low)] text-[var(--on-surface-variant)]'}`}>
                {s}
              </button>
            ))}
            <select className="input-field text-sm py-2 px-3 w-44" value={cdaFilter} onChange={e => { setCdaFilter(e.target.value); resetPage(); }} title="Filter by CDA Area">
              <option value="">All CDA Areas</option>
              {CDA_AREAS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Table */}
          <div className="card overflow-hidden">
            {isLoading ? (
              <div className="flex items-center justify-center py-20"><LoadingSpinner size="lg" text="Loading transactions…" /></div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-[var(--surface-low)]">
                        {['Transaction ID', 'Landlord Name', 'Property Address', 'CDA Area', 'Timestamp', 'Status'].map(h => (
                          <th key={h} className="text-left px-5 py-4 text-xs font-bold text-[var(--on-surface-variant)] uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {payments.length === 0 ? (
                        <tr><td colSpan={6} className="text-center py-16 text-[var(--on-surface-variant)]">No transactions found.</td></tr>
                      ) : payments.map(p => (
                        <tr key={p._id} className="border-t border-[var(--surface-low)] hover:bg-[var(--primary-fixed)]/20 transition-colors">
                          <td className="px-5 py-4 text-xs font-mono font-bold text-[var(--primary)] whitespace-nowrap">#{p.transactionId}</td>
                          <td className="px-5 py-4 text-sm font-semibold text-[var(--on-surface)] whitespace-nowrap" style={{ fontFamily: 'Manrope, sans-serif' }}>{p.landlordName}</td>
                          <td className="px-5 py-4 text-sm text-[var(--on-surface-variant)] max-w-xs truncate">{p.propertyAddress}</td>
                          <td className="px-5 py-4 text-sm text-[var(--on-surface-variant)] whitespace-nowrap">{p.communityDevelopmentArea}</td>
                          <td className="px-5 py-4 text-sm text-[var(--on-surface-variant)] whitespace-nowrap">{formatDateTime(p.createdAt)}</td>
                          <td className="px-5 py-4"><StatusChip status={p.status as 'paid'|'unpaid'|'pending'|'failed'} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-5 py-4 border-t border-[var(--surface-low)]">
                  <Pagination page={page} totalPages={totalPages} total={total} limit={10} onPageChange={setPage} />
                </div>
              </>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default AdminDashboardPage;
