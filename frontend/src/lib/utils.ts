import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-NG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatDateTime = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const calculateFee = (tenantCount: number, paymentType: 'monthly' | 'yearly'): number => {
  const monthlyRate = tenantCount * 1000;
  return paymentType === 'yearly' ? monthlyRate * 12 * 0.9 : monthlyRate;
};

export const generateTransactionId = (): string => {
  return `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
};

export const CDA_AREAS = [
  'CDA Sector A-1',
  'CDA Sector B-2',
  'CDA Sector C-3',
  'CDA Sector D-4',
  'CDA Sector E-5',
  'CDA Sector E-7',
  'CDA Sector F-6',
  'CDA Sector G-11',
  'CDA Sector H-8',
  'CDA Sector I-9',
];

export const LGA_AREAS = [
  'Alimosho LGA',
  'Ajeromi-Ifelodun LGA',
  'Kosofe LGA',
  'Mushin LGA',
  'Ojo LGA',
  'Oshodi-Isolo LGA',
  'Ikorodu LGA',
  'Epe LGA',
  'Badagry LGA',
  'Lagos Island LGA',
  'Lagos Mainland LGA',
  'Surulere LGA',
  'Agege LGA',
  'Ifako-Ijaiye LGA',
  'Somolu LGA',
  'Amuwo-Odofin LGA',
  'Apapa LGA',
  'Ikeja LGA',
  'Shomolu LGA',
  'Eti-Osa LGA',
];
