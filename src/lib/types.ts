// Base entity interface
export interface BaseEntity {
  id: string
  created_at: string
  updated_at: string
}

// User types
export interface User extends BaseEntity {
  device_id: string
  name: string | null
}

export interface UserInsert {
  device_id: string
  name?: string
}

export interface UserUpdate {
  name?: string
}

// Category types
export interface Category extends BaseEntity {
  user_id: string
  name: string
  type: 'income' | 'expense'
  color: string
  icon: string
}

export interface CategoryInsert {
  user_id: string
  name: string
  type: 'income' | 'expense'
  color: string
  icon: string
}

export interface CategoryUpdate {
  name?: string
  type?: 'income' | 'expense'
  color?: string
  icon?: string
}

// Account types
export interface Account extends BaseEntity {
  user_id: string
  name: string
  type: 'checking' | 'savings' | 'credit' | 'cash' | 'investment'
  balance: number
  currency: string
  is_active: boolean
}

export interface AccountInsert {
  user_id: string
  name: string
  type: 'checking' | 'savings' | 'credit' | 'cash' | 'investment'
  balance: number
  currency?: string
  is_active?: boolean
}

export interface AccountUpdate {
  name?: string
  type?: 'checking' | 'savings' | 'credit' | 'cash' | 'investment'
  balance?: number
  currency?: string
  is_active?: boolean
}

// Transaction types
export interface Transaction extends BaseEntity {
  user_id: string
  account_id: string
  category_id: string
  amount: number
  type: 'income' | 'expense'
  description?: string
  date: string
}

export interface TransactionInsert {
  user_id: string
  account_id: string
  category_id: string
  amount: number
  type: 'income' | 'expense'
  description?: string
  date: string
}

export interface TransactionUpdate {
  account_id?: string
  category_id?: string
  amount?: number
  type?: 'income' | 'expense'
  description?: string
  date?: string
}

// Budget types
export interface Budget extends BaseEntity {
  user_id: string
  category_id: string
  amount: number
  period: 'monthly' | 'yearly'
  start_date: string
  end_date?: string
}

export interface BudgetInsert {
  user_id: string
  category_id: string
  amount: number
  period: 'monthly' | 'yearly'
  start_date: string
  end_date?: string
}

export interface BudgetUpdate {
  category_id?: string
  amount?: number
  period?: 'monthly' | 'yearly'
  start_date?: string
  end_date?: string
}

// Savings goal types
export interface SavingsGoal extends BaseEntity {
  user_id: string
  name: string
  target_amount: number
  current_amount: number
  target_date?: string
  description?: string
}

export interface SavingsGoalInsert {
  user_id: string
  name: string
  target_amount: number
  current_amount?: number
  target_date?: string
  description?: string
}

export interface SavingsGoalUpdate {
  name?: string
  target_amount?: number
  current_amount?: number
  target_date?: string
  description?: string
}

// Database types
export interface Database {
  users: User[]
  categories: Category[]
  accounts: Account[]
  transactions: Transaction[]
  budgets: Budget[]
  savings_goals: SavingsGoal[]
}

// Export all types
export type {
  User,
  UserInsert,
  UserUpdate,
  Category,
  CategoryInsert,
  CategoryUpdate,
  Account,
  AccountInsert,
  AccountUpdate,
  Transaction,
  TransactionInsert,
  TransactionUpdate,
  Budget,
  BudgetInsert,
  BudgetUpdate,
  SavingsGoal,
  SavingsGoalInsert,
  SavingsGoalUpdate
}
