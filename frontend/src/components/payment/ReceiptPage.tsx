import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { Download, Home, Shield, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { paymentsApi, type Payment } from '../../api';
import { formatCurrency, formatDateTime } from '../../lib/utils';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';

const ReceiptPage = () => {
  const { transactionId } = useParams<{ transactionId: string }>();
  const navigate = useNavigate();
  const [payment, setPayment] = useState<Payment | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!transactionId) return;
    paymentsApi.getReceipt(transactionId)
      .then(({ data }) => setPayment(data.data))
      .catch(() => toast.error('Receipt not found'))
      .finally(() => setIsLoading(false));
  }, [transactionId]);

  const handleDownload = async () => {
    try {
      const { default: jsPDF } = await import('jspdf');
      const { default: html2canvas } = await import('html2canvas');

      if (!receiptRef.current) return;
      const canvas = await html2canvas(receiptRef.current, { scale: 2, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`SecureSanctuary-Receipt-${transactionId}.pdf`);
      toast.success('Receipt downloaded!');
    } catch {
      toast.error('Failed to download receipt');
    }
  };

  const resident = typeof payment?.residentId === 'object' ? payment.residentId : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface)]">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 size={32} className="text-[var(--primary)] animate-spin" />
          </div>
        ) : !payment ? (
          <div className="text-center py-24">
            <p className="text-[var(--on-surface-variant)]">Receipt not found.</p>
            <button onClick={() => navigate('/')} className="btn-primary mt-4">Go Home</button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Confirmation */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-[var(--primary-fixed)] flex items-center justify-center">
                  <CheckCircle2 size={28} className="text-[var(--primary)]" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-widest">Transaction Confirmed</p>
                  <h1 className="text-4xl font-bold text-[var(--on-background)]" style={{ fontFamily: 'Manrope, sans-serif', letterSpacing: '-0.03em' }}>
                    Payment<br />Successful
                  </h1>
                </div>
              </div>

              <p className="text-[var(--on-surface-variant)] mb-8 leading-relaxed">
                Your contribution to the community security fund has been processed successfully. A confirmation email has been sent to your registered address.
              </p>

              <div className="flex gap-3 mb-10">
                <button onClick={handleDownload} className="btn-primary gap-2">
                  <Download size={16} /> Download Receipt
                </button>
                <button onClick={() => navigate('/')} className="btn-secondary gap-2">
                  <Home size={16} /> Return Home
                </button>
              </div>

              {/* Gallery placeholder image */}
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--primary)] to-[var(--primary-container)] h-64 flex items-center justify-center">
                <div className="text-center text-white">
                  <Shield size={48} className="mx-auto mb-3 opacity-60" />
                  <p className="font-semibold opacity-80" style={{ fontFamily: 'Manrope, sans-serif' }}>Community Secured</p>
                </div>
              </div>
            </div>

            {/* Right - Receipt Card */}
            <div ref={receiptRef}>
              <div className="card p-8">
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-[var(--surface-low)]">
                  <span className="font-bold text-[var(--primary)] text-xl" style={{ fontFamily: 'Manrope, sans-serif' }}>SecureSanctuary</span>
                  <span className="chip chip-paid text-xs">Receipt</span>
                </div>

                <h2 className="text-xl font-bold text-[var(--on-background)] mb-6" style={{ fontFamily: 'Manrope, sans-serif' }}>Receipt Details</h2>

                <div className="space-y-5">
                  {[
                    { label: 'TRANSACTION ID', value: payment.transactionId, mono: true },
                    { label: 'AMOUNT PAID', value: formatCurrency(payment.amount), large: true },
                    { label: 'PROPERTY ADDRESS', value: payment.propertyAddress },
                    { label: 'CDA AREA', value: payment.communityDevelopmentArea },
                    { label: 'LANDLORD', value: payment.landlordName },
                    { label: 'PAYMENT TYPE', value: payment.paymentType.charAt(0).toUpperCase() + payment.paymentType.slice(1) },
                    { label: 'TIMESTAMP', value: payment.paidAt ? formatDateTime(payment.paidAt) : '—' },
                  ].map(({ label, value, mono, large }) => (
                    <div key={label}>
                      <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-widest mb-1">{label}</p>
                      {mono ? (
                        <div className="bg-[var(--surface-low)] rounded-lg px-3 py-2 font-mono text-sm text-[var(--on-surface)]">{value}</div>
                      ) : large ? (
                        <p className="text-3xl font-bold text-[var(--primary)]" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
                      ) : (
                        <p className="text-base font-semibold text-[var(--on-surface)]" style={{ fontFamily: 'Manrope, sans-serif' }}>{value}</p>
                      )}
                    </div>
                  ))}

                  {resident && (
                    <div>
                      <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-widest mb-1">RESIDENT NAME</p>
                      <p className="text-base font-semibold text-[var(--on-surface)]" style={{ fontFamily: 'Manrope, sans-serif' }}>{resident.fullName}</p>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--surface-low)] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[var(--primary)]">
                    <Shield size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest">Secure Encryption</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--primary-container)] opacity-40" />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ReceiptPage;
