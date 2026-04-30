import { XCircle, X, RotateCcw, HeadphonesIcon } from 'lucide-react';

interface FailedPaymentModalProps {
  transactionId?: string;
  reason?: string;
  onClose: () => void;
  onRetry: () => void;
}

const FailedPaymentModal = ({ transactionId, reason, onClose, onRetry }: FailedPaymentModalProps) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
    <div className="relative card w-full max-w-md p-8 text-center">
      <button 
        onClick={onClose} 
        title="Close"
        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--surface-low)] flex items-center justify-center"
      >
        <X size={16} />
      </button>
      <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
        <XCircle size={40} className="text-red-600" />
      </div>
      <p className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-1">Transaction Failed</p>
      <h3 className="text-2xl font-bold text-[var(--on-background)] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
        Payment Unsuccessful
      </h3>
      <p className="text-sm text-[var(--on-surface-variant)] mb-4">
        {reason || 'Your payment could not be processed. Please check your details and try again.'}
      </p>
      {transactionId && (
        <div className="bg-[var(--surface-low)] rounded-xl p-4 mb-6">
          <p className="text-xs text-[var(--on-surface-variant)]">Reference</p>
          <p className="text-sm font-bold text-[var(--on-surface)] font-mono mt-1">{transactionId}</p>
        </div>
      )}
      <div className="space-y-3">
        <button onClick={onRetry} className="btn-primary w-full justify-center gap-2">
          <RotateCcw size={16} /> Try Again
        </button>
        <button onClick={onClose} className="btn-secondary w-full justify-center gap-2">
          <HeadphonesIcon size={16} /> Contact Support
        </button>
      </div>
    </div>
  </div>
);

export default FailedPaymentModal;
