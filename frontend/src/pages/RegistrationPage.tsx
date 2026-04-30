import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Users, ArrowRight, Shield, Loader2, ChevronDown } from 'lucide-react';
import { toast } from 'react-toastify';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import PaymentModal from '../components/payment/PaymentModal';
import { residentsApi, type Resident } from '../api';
import { CDA_AREAS, LGA_AREAS } from '../lib/utils';

interface FormData {
  fullName: string;
  landlordName: string;
  propertyAddress: string;
  localGovernmentArea: string;
  communityDevelopmentArea: string;
  tenantCount: string;
  email: string;
  phone: string;
  paymentType: 'monthly' | 'yearly';
}

const INITIAL: FormData = {
  fullName: '',
  landlordName: '',
  propertyAddress: '',
  localGovernmentArea: '',
  communityDevelopmentArea: '',
  tenantCount: '',
  email: '',
  phone: '',
  paymentType: 'monthly',
};

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>(INITIAL);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resident, setResident] = useState<Resident | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.landlordName || !form.propertyAddress || !form.localGovernmentArea || !form.communityDevelopmentArea || !form.tenantCount) {
      toast.error('Please fill in all required fields');
      return;
    }
    setIsSubmitting(true);
    try {
      const { data } = await residentsApi.create({
        ...form,
        tenantCount: parseInt(form.tenantCount),
      });
      setResident(data.data);
      toast.success('Details registered! Proceed to payment.');
      setShowPayment(true);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      toast.error(msg || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface)]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="inline-flex items-center gap-2 bg-[var(--primary-fixed)] text-[var(--primary)] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <Shield size={12} /> Verified Access
            </div>
            <h1 className="text-5xl font-extrabold text-[var(--primary)] leading-tight" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}>
              Secure Your<br />Sanctuary.<br />
              <span className="text-[var(--on-background)]">Simplified.</span>
            </h1>
            <p className="text-[var(--on-surface-variant)] mt-4 leading-relaxed max-w-md">
              Register your residency and settle community security fees in seconds. Our editorial approach to transparency keeps your home safe and your data private.
            </p>
          </div>
          <div className="hidden lg:block rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80"
              alt="Community"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="max-w-2xl mx-auto">
          <div className="card p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Identification */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 rounded-full bg-gradient-to-b from-[var(--primary)] to-[var(--primary-container)]" />
                  <div>
                    <h2 className="text-xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                      Identification
                    </h2>
                    <p className="text-sm text-[var(--on-surface-variant)]">Please provide your legal residency details.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Full Name *</label>
                    <input className="input-field" placeholder="Resident Name" value={form.fullName} onChange={set('fullName')} required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Landlord Name *</label>
                    <input className="input-field" placeholder="Property Owner Name" value={form.landlordName} onChange={set('landlordName')} required />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Property Address *</label>
                  <div className="relative">
                    <Home size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)]" />
                    <input className="input-field pl-10" placeholder="e.g. 123 Sanctuary Way, Sector 4" value={form.propertyAddress} onChange={set('propertyAddress')} required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Email (optional)</label>
                    <input className="input-field" type="email" placeholder="resident@email.com" value={form.email} onChange={set('email')} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Phone (optional)</label>
                    <input className="input-field" type="tel" placeholder="+234 800 000 0000" value={form.phone} onChange={set('phone')} />
                  </div>
                </div>
              </div>

              {/* Property Details */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 rounded-full bg-gradient-to-b from-[var(--primary)] to-[var(--primary-container)]" />
                  <div>
                    <h2 className="text-xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif' }}>
                      Property Details
                    </h2>
                    <p className="text-sm text-[var(--on-surface-variant)]">Define your community context and occupancy levels.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Local Government Area *</label>
                    <div className="relative">
                      <select className="input-field appearance-none pr-10" value={form.localGovernmentArea} onChange={set('localGovernmentArea')} required title="Local Government Area">
                        <option value="">Select your LGA</option>
                        {LGA_AREAS.map((lga) => <option key={lga} value={lga}>{lga}</option>)}
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)] pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Community Development Area (CDA) *</label>
                    <div className="relative">
                      <select className="input-field appearance-none pr-10" value={form.communityDevelopmentArea} onChange={set('communityDevelopmentArea')} required title="Community Development Area">
                        <option value="">Select your CDA</option>
                        {CDA_AREAS.map((cda) => <option key={cda} value={cda}>{cda}</option>)}
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)] pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Number of Tenants *</label>
                    <div className="relative">
                      <Users size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)]" />
                      <input className="input-field pl-10" type="number" min="1" placeholder="Number of residents" value={form.tenantCount} onChange={set('tenantCount')} required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--on-surface-variant)] mb-2">Payment Frequency *</label>
                    <div className="relative">
                      <select className="input-field appearance-none pr-10" value={form.paymentType} onChange={set('paymentType')} title="Payment Frequency">
                        <option value="monthly">Monthly (₦1,000/tenant)</option>
                        <option value="yearly">Yearly (10% discount)</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--on-surface-variant)] pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="text-center pt-2">
                <button type="submit" disabled={isSubmitting} className="btn-primary text-base px-10 py-4 gap-3">
                  {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Shield size={18} />}
                  {isSubmitting ? 'Registering...' : 'Pay Security Fee'}
                  {!isSubmitting && <ArrowRight size={18} />}
                </button>
                <p className="text-xs text-[var(--on-surface-variant)] mt-3 flex items-center justify-center gap-1">
                  <Shield size={12} /> Encrypted Transaction via SecureSanctuary Protocol
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />

      {showPayment && resident && (
        <PaymentModal
          resident={resident}
          onClose={() => {
            setShowPayment(false);
            navigate('/residents');
          }}
        />
      )}
    </div>
  );
};

export default RegistrationPage;
