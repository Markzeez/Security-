import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
  }).format(amount);
};

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}




export const CDA_AREAS = [
  "Agbado/Oke-Odo",
  "Agboyi/Ketu",
  "Ayobo/Ipaja",
  "Bariga",
  "Coker Aguda",
  "Egbe Idimu",
  "Ejigbo",
  "Eredo",
  "Eti Osa East",
  "Eti Osa West",
  "Iba",
  "Ikosi Ejinrin",
  "Ikorodu North",
  "Ikorodu West",
  "Iru/Victoria Island",
  "Itire Ikate",
  "Igando/Ikotun",
  "Igbogbo/Bayeku",
  "Ijede",
  "Ikoyi-Obalende",
  "Imota",
  "Mosan/Okunola",
  "Odi Olowo/Ojuwoye",
  "Ojodu",
  "Ojokoro",
  "Olorunda",
  "Onigbongbo",
  "Oriade",
  "Orile Agege",
  "Oto-Awori",
  "Yaba"
];

export const LGA_AREAS = [
  "Agege",
  "Ajeromi-Ifelodun",
  "Alimosho",
  "Amuwo-Odofin",
  "Apapa",
  "Badagry",
  "Epe",
  "Eti-Osa",
  "Ibeju-Lekki",
  "Ifako-Ijaiye",
  "Ikeja",
  "Ikorodu",
  "Kosofe",
  "Lagos Island",
  "Lagos Mainland",
  "Mushin",
  "Ojo",
  "Oshodi-Isolo",
  "Shomolu",
  "Surulere"
];


export const formatDateTime = (date: string | Date): string => {
  return new Intl.DateTimeFormat('en-NG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

// export const calculateFee = (tenantCount: number, paymentType: 'monthly' | 'yearly'): number => {
//   const monthlyRate = tenantCount * 1000;
//   return paymentType === 'yearly' ? monthlyRate * 12 * 0.9 : monthlyRate;
// };

export const generateTransactionId = (): string => {
  return `TXN-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
};

// export const CDA_AREAS = [
//   'CDA Sector A-1',
//   'CDA Sector B-2',
//   'CDA Sector C-3',
//   'CDA Sector D-4',
//   'CDA Sector E-5',
//   'CDA Sector E-7',
//   'CDA Sector F-6',
//   'CDA Sector G-11',
//   'CDA Sector H-8',
//   'CDA Sector I-9',
// ];

