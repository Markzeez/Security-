import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowRight, Shield, Loader2, ChevronDown } from 'lucide-react';
import { toast } from 'react-toastify';
import PaymentModal from '../../components/PaymentModal/PaymentModal';
import { residentsApi, Resident, OccupantType } from '../../api';
import { CDA_AREAS, LGA_AREAS } from '../../lib/utils';
import React from 'react';

interface FormData {
  fullName: string;
  landlordName: string;
  propertyAddress: string;
  localGovernmentArea: string;
  communityDevelopmentArea: string;
  occupantType: OccupantType | '';
  email: string;
  phone: string;
  paymentType: 'monthly' | 'yearly';
}

const OCCUPANT_OPTIONS: { value: OccupantType; label: string }[] = [
  { value: 'single_room',      label: 'Single Room' },
  { value: 'mini_flat',        label: 'Mini Flat' },
  { value: 'duplex',           label: 'Duplex' },
  { value: 'two_bedroom_flat', label: 'Two Bedroom Flat' },
  { value: 'other',            label: 'Other' },
];

const INITIAL: FormData = {
  fullName: '',
  landlordName: '',
  propertyAddress: '',
  localGovernmentArea: '',
  communityDevelopmentArea: '',
  occupantType: '',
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
    if (!form.fullName || !form.landlordName || !form.propertyAddress || !form.localGovernmentArea || !form.communityDevelopmentArea || !form.occupantType) {
      toast.error('Please fill in all required fields');
      return;
    }
    setIsSubmitting(true);
    try {
      const { data } = await residentsApi.create({
        ...form,
        occupantType: form.occupantType as OccupantType,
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
    <div className="min-h-screen flex flex-col bg-(--surface)">


      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="inline-flex items-center gap-2 bg-(--primary-fixed) text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
              <Shield size={12} /> Verified Access
            </div>
            <h1 className="text-5xl font-extrabold text-primary leading-tight" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}>
              Secure Your<br />Sanctuary.<br />
              <span className="text-(--on-background)">Simplified.</span>
            </h1>
            <p className="text-(--on-surface-variant) mt-4 leading-relaxed max-w-md">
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
                  <div className="w-1 h-8 rounded-full bg-linear-to-b from-primary to-(--primary-container)" />
                  <div>
                    <h2 className="text-xl font-bold text-(--on-background)" style={{ fontFamily: 'Manrope, sans-serif' }}>
                      Identification
                    </h2>
                    <p className="text-sm text-(--on-surface-variant)">Please provide your legal residency details.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Full Name *</label>
                    <input className="input-field" placeholder="Resident Name" value={form.fullName} onChange={set('fullName')} required />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Landlord Name *</label>
                    <input className="input-field" placeholder="Property Owner Name" value={form.landlordName} onChange={set('landlordName')} required />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Property Address *</label>
                  <div className="relative">
                    <Home size={16} className="absolute left-2 top-1/2 -translate-y-1/2 text-(--on-surface-variant)" />
                    <input className="input-field pl-10" placeholder="e.g. 22 Kosoko street, Keke Agege" value={form.propertyAddress} onChange={set('propertyAddress')} required />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Email (optional)</label>
                    <input className="input-field" type="email" placeholder="resident@email.com" value={form.email} onChange={set('email')} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Phone (optional)</label>
                    <input className="input-field" type="tel" placeholder="+234 800 000 0000" value={form.phone} onChange={set('phone')} />
                  </div>
                </div>
              </div>

              {/* Property Details */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-8 rounded-full bg-linear-to-b from-primary to-(--primary-container)" />
                  <div>
                    <h2 className="text-xl font-bold text-(--on-background)" style={{ fontFamily: 'Manrope, sans-serif' }}>
                      Property Details
                    </h2>
                    <p className="text-sm text-(--on-surface-variant)">Define your community context and occupancy levels.</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Local Government Area *</label>
                    <div className="relative">
                      <select className="input-field appearance-none pr-10" value={form.localGovernmentArea} onChange={set('localGovernmentArea')} required>
                        <option value="">Select your LGA</option>
                        {LGA_AREAS.map((lga) => <option key={lga} value={lga}>{lga}</option>)}
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-(--on-surface-variant) pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Community Development Area (CDA) *</label>
                    <div className="relative">
                      <select className="input-field appearance-none pr-10" value={form.communityDevelopmentArea} onChange={set('communityDevelopmentArea')} required>
                        <option value="">Select your CDA</option>
                        {CDA_AREAS.map((cda) => <option key={cda} value={cda}>{cda}</option>)}
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-(--on-surface-variant) pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Type of Occupant *</label>
                    <div className="relative">
                      <select
                        className="input-field appearance-none pr-10"
                        value={form.occupantType}
                        onChange={set('occupantType')}
                        required
                      >
                        <option value="">Select occupant type</option>
                        {OCCUPANT_OPTIONS.map(({ value, label }) => (
                          <option key={value} value={value}>{label}</option>
                        ))}
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-(--on-surface-variant) pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-(--on-surface-variant) mb-2">Payment Frequency *</label>
                    <div className="relative">
                      <select className="input-field appearance-none pr-10" value={form.paymentType} onChange={set('paymentType')}>
                        <option value="monthly">Monthly (₦1,000/tenant)</option>
                        <option value="yearly">Yearly (₦1,000*12)</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-(--on-surface-variant) pointer-events-none" />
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
                <p className="text-xs text-(--on-surface-variant) mt-3 flex items-center justify-center gap-1">
                  <Shield size={12} /> Encrypted Transaction via SecureSanctuary Protocol
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      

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
