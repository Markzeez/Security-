import { useState, useEffect } from 'react';
import { Search, Users, CheckCircle2, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Pagination from '../components/ui/Pagination';
import StatusChip from '../components/ui/StatusChip';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { residentsApi, type Resident } from '../api';
import { formatDate, formatCurrency } from '../lib/utils';
import { usePagination } from '../hooks/usePagination';

const PaidResidentsPage = () => {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { page, setPage, resetPage } = usePagination();

  useEffect(() => {
    const controller = new AbortController();
    
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const { data } = await residentsApi.getPaid(page, 10, search);
        if (!controller.signal.aborted) {
          setResidents(data.data);
          setTotal(data.pagination?.total || 0);
          setTotalPages(data.pagination?.totalPages || 1);
        }
      } catch {
        if (!controller.signal.aborted) {
          toast.error('Failed to load residents');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();
    return () => controller.abort();
  }, [page, search]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    resetPage();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface)]">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--primary-fixed)] flex items-center justify-center">
                <CheckCircle2 size={20} className="text-[var(--primary)]" />
              </div>
              <h1 className="text-3xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
                Paid Residents
              </h1>
            </div>
            <Link to="/renew" className="btn-primary gap-2 text-sm py-2.5 px-5">
              <RefreshCw size={15} /> Renew My Levy
            </Link>
          </div>
          <p className="text-[var(--on-surface-variant)] ml-13">
            All community members who have successfully settled their security levy.
          </p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Paid', value: total, icon: Users },
            { label: 'This Page', value: residents.length, icon: CheckCircle2 },
            { label: 'Current Page', value: `${page} of ${totalPages}`, icon: Search },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-[var(--surface-lowest)] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-1">
                <Icon size={14} className="text-[var(--primary)]" />
                <p className="text-xs text-[var(--on-surface-variant)] font-medium">{label}</p>
              </div>
              <p className="text-2xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative max-w-lg">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)]" />
            <input
              className="input-field pl-11 pr-32"
              placeholder="Search by name, landlord, address…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-2 px-4 text-sm">
              Search
            </button>
          </div>
        </form>

        {/* Table */}
        <div className="card overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-24">
              <LoadingSpinner size="lg" text="Loading residents…" />
            </div>
          ) : residents.length === 0 ? (
            <div className="text-center py-24">
              <Users size={40} className="mx-auto text-[var(--outline-variant)] mb-4" />
              <p className="text-[var(--on-surface-variant)]">No paid residents found.</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[var(--surface-low)]">
                      {['Transaction ID', 'Resident Name', 'Landlord', 'Property Address', 'CDA Area', 'Amount', 'Paid On', 'Status'].map((h) => (
                        <th key={h} className="text-left px-5 py-4 text-xs font-bold text-[var(--on-surface-variant)] uppercase tracking-wider whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {residents.map((r) => (
                      <tr key={r._id} className="border-t border-[var(--surface-low)] hover:bg-[var(--primary-fixed)]/20 transition-colors">
                        <td className="px-5 py-4 text-xs font-mono text-[var(--primary)] font-semibold whitespace-nowrap">
                          #{r.transactionId || '—'}
                        </td>
                        <td className="px-5 py-4 text-sm font-semibold text-[var(--on-surface)] whitespace-nowrap" style={{ fontFamily: 'Manrope, sans-serif' }}>
                          {r.fullName}
                        </td>
                        <td className="px-5 py-4 text-sm text-[var(--on-surface-variant)] whitespace-nowrap">{r.landlordName}</td>
                        <td className="px-5 py-4 text-sm text-[var(--on-surface-variant)] max-w-xs truncate">{r.propertyAddress}</td>
                        <td className="px-5 py-4 text-sm text-[var(--on-surface-variant)] whitespace-nowrap">{r.communityDevelopmentArea}</td>
                        <td className="px-5 py-4 text-sm font-semibold text-[var(--on-surface)] whitespace-nowrap">
                          {r.amountPaid ? formatCurrency(r.amountPaid) : '—'}
                        </td>
                        <td className="px-5 py-4 text-sm text-[var(--on-surface-variant)] whitespace-nowrap">
                          {r.lastPaymentDate ? formatDate(r.lastPaymentDate) : '—'}
                        </td>
                        <td className="px-5 py-4"><StatusChip status={r.paymentStatus} /></td>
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
  );
};

export default PaidResidentsPage;
