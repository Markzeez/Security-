import { useState } from 'react';
import { X, CreditCard, Building2, Shield, Loader2, CheckCircle2, Clock, History } from 'lucide-react';
import { toast } from 'react-toastify';
import { paymentsApi, type Resident, type Payment, OCCUPANT_TYPE_LABELS } from '../../api';
import { formatCurrency, formatDate } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';
import React from 'react';

// Monthly rates per occupant type (must match backend OCCUPANT_RATES)
const OCCUPANT_MONTHLY_RATES: Record<string, number> = {
  single_room:      1000,
  mini_flat:        2000,
  duplex:           5000,
  two_bedroom_flat: 3000,
  other:            1500,
};

function calculateAmount(occupantType: string, paymentType: 'monthly' | 'yearly'): number {
  const monthly = OCCUPANT_MONTHLY_RATES[occupantType] ?? 1000;
  return paymentType === 'yearly' ? monthly * 12 : monthly;
}

interface PaymentModalProps {
  resident: Resident;
  onClose: () => void;
  /** Pass previous payments to show history in renewal mode */
  paymentHistory?: Payment[];
  /** If true, shows renewal context (next period) */
  isRenewal?: boolean;
}

type Step = 'select' | 'processing' | 'success';

const PaymentModal = ({ resident, onClose, paymentHistory = [], isRenewal = false }: PaymentModalProps) => {
  const [step, setStep] = useState<Step>('select');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer'>('card');
  const [paymentType, setPaymentType] = useState<'monthly' | 'yearly'>(resident.paymentType || 'monthly');
  const [isLoading, setIsLoading] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const navigate = useNavigate();

  const amount = calculateAmount(resident.occupantType, paymentType);
  const occupantLabel = OCCUPANT_TYPE_LABELS[resident.occupantType] ?? resident.occupantType;

  // Work out what period they're paying for
  const getNextPeriodLabel = () => {
    if (!isRenewal || !resident.nextPaymentDue) return null;
    const due = new Date(resident.nextPaymentDue);
    if (paymentType === 'monthly') {
      return due.toLocaleString('default', { month: 'long', year: 'numeric' });
    }
    return `${due.getFullYear()} (Annual)`;
  };

  const handlePay = async () => {
    setIsLoading(true);
    try {
      const { data } = await paymentsApi.initialize(resident._id, paymentType, paymentMethod);
      const txId = data.data.transactionId;
      setTransactionId(txId);
      setStep('processing');

      // Simulate Monnify processing (replace with actual redirect to checkoutUrl in production)
      await new Promise((r) => setTimeout(r, 2500));
      await paymentsApi.simulateSuccess(txId);
      setStep('success');
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message
        || 'Payment failed. Please try again.';
      toast.error(message);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewReceipt = () => {
    onClose();
    navigate(`/receipt/${transactionId}`);
  };

  const nextPeriodLabel = getNextPeriodLabel();
  const paidPayments = paymentHistory.filter(p => p.status === 'paid');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={step === 'select' ? onClose : undefined}
      />

      <div className="relative card w-full max-w-md p-8 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        {step === 'select' && (
          <button
            onClick={onClose}
            title="Close"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--surface-low)] flex items-center justify-center hover:bg-[var(--surface-high)] transition-colors"
          >
            <X size={16} />
          </button>
        )}

        {/* ── STEP: SELECT ── */}
        {step === 'select' && (
          <>
            <div className="mb-5">
              {isRenewal && (
                <span className="inline-flex items-center gap-1.5 bg-[var(--primary-fixed)] text-[var(--primary)] text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  <Clock size={11} /> Renewal Payment
                </span>
              )}
              <h2 className="text-2xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.02em' }}>
                {isRenewal ? 'Renew Security Levy' : 'Security Levy Payment'}
              </h2>
              <p className="text-sm text-[var(--on-surface-variant)] mt-1 truncate">{resident.propertyAddress}</p>
              <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">
                Occupant type: <span className="font-semibold text-[var(--on-surface)]">{occupantLabel}</span>
              </p>
              {nextPeriodLabel && (
                <p className="text-xs font-semibold text-[var(--primary)] mt-1">
                  Period: {nextPeriodLabel}
                </p>
              )}
            </div>

            {/* Renewal: show last payment info */}
            {isRenewal && resident.lastPaymentDate && (
              <div className="bg-[var(--surface-low)] rounded-xl p-4 mb-5 flex items-start gap-3">
                <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wider">Last Payment</p>
                  <p className="text-sm font-bold text-[var(--on-surface)] mt-0.5" style={{ fontFamily: 'Manrope, sans-serif' }}>
                    {formatDate(new Date(resident.lastPaymentDate))}
                  </p>
                  {resident.nextPaymentDue && (
                    <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">
                      Next due: <span className="font-semibold text-amber-600">{formatDate(new Date(resident.nextPaymentDue))}</span>
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Payment Type Toggle */}
            <div className="mb-5">
              <label className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wider mb-2 block">
                Payment Frequency
              </label>
              <div className="grid grid-cols-2 gap-2 bg-[var(--surface-low)] p-1 rounded-xl">
                {(['monthly', 'yearly'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setPaymentType(type)}
                    className={`py-2.5 rounded-lg text-sm font-semibold transition-all capitalize ${
                      paymentType === type
                        ? 'bg-white text-[var(--primary)] shadow-sm'
                        : 'text-[var(--on-surface-variant)]'
                    }`}
                    style={{ fontFamily: 'Manrope, sans-serif' }}
                  >
                    {type}
                    {type === 'yearly' && (
                      <span className="ml-1 text-xs text-emerald-600 font-bold">Save 0%</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount */}
            <div className="bg-gradient-to-r from-[var(--primary)] to-[var(--primary-container)] rounded-2xl p-5 mb-5 text-white">
              <p className="text-sm opacity-80 mb-1">Amount Due</p>
              <p className="text-3xl font-bold" style={{ fontFamily: 'Manrope, sans-serif' }}>
                {formatCurrency(amount)}
              </p>
              <p className="text-xs opacity-70 mt-1">
                Security Levy · {occupantLabel}
                {paymentType === 'yearly' ? ' × 12 months' : '/month'}
              </p>
            </div>

            {/* Payment Method */}
            <div className="mb-5">
              <label className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wider mb-2 block">
                Payment Method
              </label>
              <div className="space-y-2">
                {[
                  { id: 'card', label: 'Debit / Credit Card', icon: CreditCard, desc: 'Visa, Mastercard, Verve' },
                  { id: 'transfer', label: 'Bank Transfer', icon: Building2, desc: 'Direct bank payment' },
                ].map(({ id, label, icon: Icon, desc }) => (
                  <button
                    key={id}
                    onClick={() => setPaymentMethod(id as 'card' | 'transfer')}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                      paymentMethod === id
                        ? 'border-[var(--primary)] bg-[var(--primary-fixed)]/20'
                        : 'border-transparent bg-[var(--surface-low)] hover:bg-[var(--surface-high)]'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${paymentMethod === id ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface-high)] text-[var(--on-surface-variant)]'}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--on-surface)]" style={{ fontFamily: 'Manrope, sans-serif' }}>{label}</p>
                      <p className="text-xs text-[var(--on-surface-variant)]">{desc}</p>
                    </div>
                    <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${paymentMethod === id ? 'border-[var(--primary)]' : 'border-[var(--outline-variant)]'}`}>
                      {paymentMethod === id && <div className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment History (renewal mode) */}
            {isRenewal && paidPayments.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-2">
                  <History size={14} className="text-[var(--on-surface-variant)]" />
                  <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wider">Payment History</p>
                </div>
                <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                  {paidPayments.slice(0, 5).map((p) => (
                    <div key={p._id} className="flex items-center justify-between bg-[var(--surface-low)] rounded-lg px-3 py-2">
                      <div>
                        <p className="text-xs font-mono text-[var(--primary)]">#{p.transactionId}</p>
                        <p className="text-xs text-[var(--on-surface-variant)]">
                          {p.paidAt ? formatDate(new Date(p.paidAt)) : '—'} · {p.paymentType}
                        </p>
                      </div>
                      <p className="text-xs font-bold text-emerald-600">{formatCurrency(p.amount)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button onClick={handlePay} disabled={isLoading} className="btn-primary w-full justify-center text-base py-4">
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Shield size={18} />}
              {isLoading ? 'Processing...' : `Pay ${formatCurrency(amount)}`}
            </button>
            <p className="text-center text-xs text-[var(--on-surface-variant)] mt-3 flex items-center justify-center gap-1">
              <Shield size={12} /> Encrypted via SecureSanctuary Protocol
            </p>
          </>
        )}

        {/* ── STEP: PROCESSING ── */}
        {step === 'processing' && (
          <div className="text-center py-8">
            <div className="w-20 h-20 rounded-full bg-[var(--primary-fixed)] flex items-center justify-center mx-auto mb-6">
              <Loader2 size={36} className="text-[var(--primary)] animate-spin" />
            </div>
            <h3 className="text-xl font-bold text-[var(--on-background)] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
              Processing Payment
            </h3>
            <p className="text-sm text-[var(--on-surface-variant)]">
              Please wait while we securely process your transaction via Monnify.
            </p>
            <div className="mt-6 bg-[var(--surface-low)] rounded-xl p-4">
              <p className="text-xs text-[var(--on-surface-variant)]">Do not close this window</p>
            </div>
          </div>
        )}

        {/* ── STEP: SUCCESS ── */}
        {step === 'success' && (
          <div className="text-center py-4">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-emerald-600" />
            </div>
            <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wider mb-1">Transaction Confirmed</p>
            <h3 className="text-2xl font-bold text-[var(--on-background)] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
              {isRenewal ? 'Renewal Successful!' : 'Payment Successful'}
            </h3>
            <p className="text-sm text-[var(--on-surface-variant)] mb-6">
              {isRenewal
                ? 'Your security levy has been renewed successfully. Your protection continues uninterrupted.'
                : 'Your security levy has been processed. A confirmation has been sent to your registered address.'}
            </p>
            <div className="space-y-3">
              <button onClick={handleViewReceipt} className="btn-primary w-full justify-center gap-2">
                <CheckCircle2 size={16} /> View & Download Receipt
              </button>
              <button onClick={onClose} className="btn-secondary w-full justify-center">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
