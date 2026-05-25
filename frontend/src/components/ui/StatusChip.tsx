import React from 'react';
import { cn } from '../../lib/utils';

interface StatusChipProps {
  status: 'paid' | 'unpaid' | 'pending' | 'failed';
  className?: string;
}

const StatusChip = ({ status, className }: StatusChipProps) => {
  const styles = {
    paid: 'bg-emerald-100 text-emerald-800',
    unpaid: 'bg-red-100 text-red-800',
    pending: 'bg-amber-100 text-amber-800',
    failed: 'bg-red-100 text-red-800',
  };

  return (
    <span
      className={cn(
        'chip inline-flex items-center',
        styles[status],
        className
      )}
    >
      {status}
    </span>
  );
};

export default StatusChip;
