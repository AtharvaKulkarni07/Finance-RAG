/**
 * TypeScript Type Definitions
 * ============================
 * Centralized types for the entire frontend.
 * These mirror the Pydantic schemas on the backend.
 */

// ─── Auth ───────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  user: User;
}

// ─── Transactions ───────────────────────────────────────────────────────────
export type TransactionType = 'income' | 'expense';
export type PaymentMethod = 'cash' | 'upi' | 'card' | 'bank_transfer' | 'other';

export interface Transaction {
  id: string;
  user_id: string;
  category_id: number;
  category_name?: string;
  transaction_date: string;
  merchant: string;
  description: string;
  amount: number;
  transaction_type: TransactionType;
  payment_method: PaymentMethod;
  source: 'manual' | 'csv' | 'pdf';
  balance_after: number | null;
  created_at: string;
}

// ─── Categories ─────────────────────────────────────────────────────────────
export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
}

// ─── Budgets ────────────────────────────────────────────────────────────────
export interface Budget {
  id: string;
  user_id: string;
  category_id: number;
  category_name?: string;
  amount: number;
  spent: number;
  period: 'monthly' | 'yearly';
  month: number;
  year: number;
}

// ─── Goals ──────────────────────────────────────────────────────────────────
export interface Goal {
  id: string;
  user_id: string;
  name: string;
  target_amount: number;
  current_amount: number;
  deadline: string;
  status: 'active' | 'completed' | 'cancelled';
}

// ─── Subscriptions ──────────────────────────────────────────────────────────
export interface Subscription {
  id: string;
  user_id: string;
  name: string;
  merchant: string;
  amount: number;
  frequency: 'monthly' | 'yearly' | 'weekly';
  next_billing_date: string;
  is_active: boolean;
}

// ─── Chat ───────────────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  message: string;
  citations: Citation[] | null;
  confidence_score: number | null;
  created_at: string;
}

export interface Citation {
  transaction_id: string;
  merchant: string;
  amount: number;
  date: string;
  description: string;
}

// ─── API Response ───────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

// ─── Dashboard ──────────────────────────────────────────────────────────────
export interface DashboardData {
  total_balance: number;
  total_income: number;
  total_expense: number;
  total_subscriptions: number;
  monthly_spending: { month: string; amount: number }[];
  category_distribution: { category: string; amount: number; color: string }[];
  top_merchants: { merchant: string; amount: number; count: number }[];
  recent_transactions: Transaction[];
}
