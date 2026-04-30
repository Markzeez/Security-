import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Resident {
  _id: string;
  fullName: string;
  landlordName: string;
  propertyAddress: string;
  localGovernmentArea: string;
  communityDevelopmentArea: string;
  tenantCount: number;
  email?: string;
  phone?: string;
  paymentStatus: 'paid' | 'unpaid' | 'pending';
  paymentType: 'monthly' | 'yearly';
  lastPaymentDate?: string;
  nextPaymentDue?: string;
  transactionId?: string;
  amountPaid?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  _id: string;
  transactionId: string;
  residentId: Resident | string;
  landlordName: string;
  propertyAddress: string;
  communityDevelopmentArea: string;
  amount: number;
  paymentType: 'monthly' | 'yearly';
  paymentMethod: 'card' | 'transfer';
  status: 'paid' | 'unpaid' | 'pending' | 'failed';
  monnifyReference?: string;
  monnifyTransactionRef?: string;
  paidAt?: string;
  createdAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: Pagination;
}

export interface DashboardStats {
  totalProperties: number;
  paidCount: number;
  unpaidCount: number;
  pendingCount: number;
  totalCollections: number;
  activePercentage: number;
}

export interface Payment {
  _id: string;
  transactionId: string;
  residentId: Resident | string;
  landlordName: string;
  propertyAddress: string;
  communityDevelopmentArea: string;
  amount: number;
  paymentType: 'monthly' | 'yearly';
  paymentMethod: 'card' | 'transfer';
  status: 'paid' | 'unpaid' | 'pending' | 'failed';
  monnifyReference?: string;
  monnifyTransactionRef?: string;
  paidAt?: string;
  createdAt: string;
}

export interface ResidentFormData {
  fullName: string;
  landlordName: string;
  propertyAddress: string;
  localGovernmentArea: string;
  communityDevelopmentArea: string;
  tenantCount: number;
  email?: string;
  phone?: string;
  paymentType: 'monthly' | 'yearly';
}

// ─── Auth API ────────────────────────────────────────────────────────────────

export const authApi = {
  login: (username: string, password: string) =>
    api.post<ApiResponse<{ token: string; admin: { username: string; role: string } }>>(
      '/auth/login', { username, password }
    ),
  verify: () => api.get<ApiResponse<null>>('/auth/verify'),
};

// ─── Residents API ───────────────────────────────────────────────────────────

export const residentsApi = {
  getPaid: (page = 1, limit = 10, search = '') =>
    api.get<ApiResponse<Resident[]>>(`/residents/paid?page=${page}&limit=${limit}&search=${search}`),

  getAll: (params: { page?: number; limit?: number; search?: string; status?: string; cda?: string }) =>
    api.get<ApiResponse<Resident[]>>('/residents', { params }),

  create: (data: ResidentFormData) =>
    api.post<ApiResponse<Resident>>('/residents', data),

  getStats: () =>
    api.get<ApiResponse<DashboardStats>>('/residents/stats'),

  lookup: (q: string) =>
    api.get<ApiResponse<Resident[]>>(`/residents/lookup?q=${encodeURIComponent(q)}`),

  getPaymentHistory: (id: string) =>
    api.get<ApiResponse<Payment[]>>(`/residents/${id}/payments`),
};

// ─── Payments API ────────────────────────────────────────────────────────────

export const paymentsApi = {
  initialize: (residentId: string, paymentType: 'monthly' | 'yearly', paymentMethod: 'card' | 'transfer') =>
    api.post<ApiResponse<{ paymentId: string; transactionId: string; amount: number; checkoutUrl: string | null; monnifyReference: string }>>(
      '/payments/initialize', { residentId, paymentType, paymentMethod }
    ),

  verify: (transactionId: string, monnifyRef?: string) =>
    api.post<ApiResponse<Payment>>('/payments/verify', { transactionId, monnifyRef }),

  simulateSuccess: (transactionId: string) =>
    api.post<ApiResponse<Payment>>('/payments/simulate-success', { transactionId }),

  getAll: (params: { page?: number; limit?: number; status?: string; cda?: string; search?: string }) =>
    api.get<ApiResponse<Payment[]>>('/payments', { params }),

  getReceipt: (transactionId: string) =>
    api.get<ApiResponse<Payment>>(`/payments/receipt/${transactionId}`),
};
