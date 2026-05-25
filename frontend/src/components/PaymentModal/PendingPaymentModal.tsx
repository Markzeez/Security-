import { Clock, X, RefreshCw } from 'lucide-react';
import React from 'react';

interface PendingPaymentModalProps {
  transactionId: string;
  onClose: () => void;
  onRetry: () => void;
}

const PendingPaymentModal = ({ transactionId, onClose, onRetry }: PendingPaymentModalProps) => (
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
      <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6">
        <Clock size={40} className="text-amber-600" />
      </div>
      <p className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wider mb-1">Payment Pending</p>
      <h3 className="text-2xl font-bold text-[var(--on-background)] mb-2" style={{ fontFamily: 'Manrope, sans-serif' }}>
        Awaiting Confirmation
      </h3>
      <p className="text-sm text-[var(--on-surface-variant)] mb-2">
        Your payment is being verified. This may take a few minutes.
      </p>
      <div className="bg-[var(--surface-low)] rounded-xl p-4 mb-6">
        <p className="text-xs text-[var(--on-surface-variant)]">Transaction ID</p>
        <p className="text-sm font-bold text-[var(--on-surface)] font-mono mt-1">{transactionId}</p>
      </div>
      <div className="space-y-3">
        <button onClick={onRetry} className="btn-primary w-full justify-center gap-2">
          <RefreshCw size={16} /> Check Status
        </button>
        <button onClick={onClose} className="btn-secondary w-full justify-center">
          Close
        </button>
      </div>
    </div>
  </div>
);

export default PendingPaymentModal;
