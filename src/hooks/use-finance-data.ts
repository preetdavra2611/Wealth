import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
import {
  userService,
  accountService,
  categoryService,
  transactionService,
  budgetService,
  savingsGoalService
} from '../lib/services'
import type {
  User,
  Account,
  AccountInsert,
  AccountUpdate,
  Category,
  CategoryInsert,
  CategoryUpdate,
  Transaction,
  TransactionInsert,
  TransactionUpdate,
  Budget,
  BudgetInsert,
  BudgetUpdate,
  SavingsGoal,
  SavingsGoalInsert,
  SavingsGoalUpdate
} from '../lib/types'

export const useFinanceData = () => {
  // State
  const [user, setUser] = useState<User | null>(null)
  const [accounts, setAccounts] = useState<Account[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load initial data
  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Generate device ID and get or create user
      const deviceId = generateDeviceId()
      const currentUser = await userService.getOrCreate(deviceId)
      setUser(currentUser)
      
      // Load all data for the user
      const [
        accountsData,
        categoriesData,
        transactionsData,
        budgetsData,
        savingsGoalsData
      ] = await Promise.all([
        accountService.getAll(currentUser.id),
        categoryService.getAll(currentUser.id),
        transactionService.getAll(currentUser.id),
        budgetService.getAll(currentUser.id),
        savingsGoalService.getAll(currentUser.id)
      ])

      setAccounts(accountsData)
      setCategories(categoriesData)
      setTransactions(transactionsData)
      setBudgets(budgetsData)
      setSavingsGoals(savingsGoalsData)
      
      toast.success('Data loaded successfully from local database!')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load data'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [])

  // Generate device ID
  const generateDeviceId = (): string => {
    let deviceId = localStorage.getItem('wealthforge_device_id')
    
    if (!deviceId) {
      deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('wealthforge_device_id', deviceId)
    }
    
    return deviceId
  }

  // Account operations
  const createAccount = useCallback(async (account: Omit<AccountInsert, 'user_id'>) => {
    try {
      if (!user) throw new Error('User not initialized')
      const newAccount = await accountService.create({
        ...account,
        user_id: user.id
      })
      setAccounts(prev => [...prev, newAccount])
      toast.success('Account created successfully')
      return newAccount
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create account'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const updateAccount = useCallback(async (id: string, updates: AccountUpdate) => {
    try {
      if (!user) throw new Error('User not initialized')
      const updatedAccount = await accountService.update(id, updates, user.id)
      setAccounts(prev => prev.map(acc => acc.id === id ? updatedAccount : acc))
      toast.success('Account updated successfully')
      return updatedAccount
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update account'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const deleteAccount = useCallback(async (id: string) => {
    try {
      if (!user) throw new Error('User not initialized')
      await accountService.delete(id, user.id)
      setAccounts(prev => prev.filter(acc => acc.id !== id))
      toast.success('Account deleted successfully')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete account'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  // Category operations
  const createCategory = useCallback(async (category: Omit<CategoryInsert, 'user_id'>) => {
    try {
      if (!user) throw new Error('User not initialized')
      const newCategory = await categoryService.create({
        ...category,
        user_id: user.id
      })
      setCategories(prev => [...prev, newCategory])
      toast.success('Category created successfully')
      return newCategory
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create category'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const updateCategory = useCallback(async (id: string, updates: CategoryUpdate) => {
    try {
      if (!user) throw new Error('User not initialized')
      const updatedCategory = await categoryService.update(id, updates, user.id)
      setCategories(prev => prev.map(cat => cat.id === id ? updatedCategory : cat))
      toast.success('Category updated successfully')
      return updatedCategory
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update category'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const deleteCategory = useCallback(async (id: string) => {
    try {
      if (!user) throw new Error('User not initialized')
      await categoryService.delete(id, user.id)
      setCategories(prev => prev.filter(cat => cat.id !== id))
      toast.success('Category deleted successfully')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete category'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  // Transaction operations
  const createTransaction = useCallback(async (transaction: Omit<TransactionInsert, 'user_id'>) => {
    try {
      if (!user) throw new Error('User not initialized')
      const newTransaction = await transactionService.create({
        ...transaction,
        user_id: user.id
      })
      setTransactions(prev => [newTransaction, ...prev])
      toast.success('Transaction added successfully')
      return newTransaction
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add transaction'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const updateTransaction = useCallback(async (id: string, updates: TransactionUpdate) => {
    try {
      if (!user) throw new Error('User not initialized')
      const updatedTransaction = await transactionService.update(id, updates, user.id)
      setTransactions(prev => prev.map(trans => trans.id === id ? updatedTransaction : trans))
      toast.success('Transaction updated successfully')
      return updatedTransaction
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update transaction'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const deleteTransaction = useCallback(async (id: string) => {
    try {
      if (!user) throw new Error('User not initialized')
      await transactionService.delete(id, user.id)
      setTransactions(prev => prev.filter(trans => trans.id !== id))
      toast.success('Transaction deleted successfully')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete transaction'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  // Budget operations
  const createBudget = useCallback(async (budget: Omit<BudgetInsert, 'user_id'>) => {
    try {
      if (!user) throw new Error('User not initialized')
      const newBudget = await budgetService.create({
        ...budget,
        user_id: user.id
      })
      setBudgets(prev => [...prev, newBudget])
      toast.success('Budget created successfully')
      return newBudget
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create budget'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const updateBudget = useCallback(async (id: string, updates: BudgetUpdate) => {
    try {
      if (!user) throw new Error('User not initialized')
      const updatedBudget = await budgetService.update(id, updates, user.id)
      setBudgets(prev => prev.map(budget => budget.id === id ? updatedBudget : budget))
      toast.success('Budget updated successfully')
      return updatedBudget
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update budget'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const deleteBudget = useCallback(async (id: string) => {
    try {
      if (!user) throw new Error('User not initialized')
      await budgetService.delete(id, user.id)
      setBudgets(prev => prev.filter(budget => budget.id !== id))
      toast.success('Budget deleted successfully')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete budget'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  // Savings goal operations
  const createSavingsGoal = useCallback(async (goal: Omit<SavingsGoalInsert, 'user_id'>) => {
    try {
      if (!user) throw new Error('User not initialized')
      const newGoal = await savingsGoalService.create({
        ...goal,
        user_id: user.id
      })
      setSavingsGoals(prev => [...prev, newGoal])
      toast.success('Savings goal created successfully')
      return newGoal
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create savings goal'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const updateSavingsGoal = useCallback(async (id: string, updates: SavingsGoalUpdate) => {
    try {
      if (!user) throw new Error('User not initialized')
      const updatedGoal = await savingsGoalService.update(id, updates, user.id)
      setSavingsGoals(prev => prev.map(goal => goal.id === id ? updatedGoal : goal))
      toast.success('Savings goal updated successfully')
      return updatedGoal
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update savings goal'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  const deleteSavingsGoal = useCallback(async (id: string) => {
    try {
      if (!user) throw new Error('User not initialized')
      await savingsGoalService.delete(id, user.id)
      setSavingsGoals(prev => prev.filter(goal => goal.id !== id))
      toast.success('Savings goal deleted successfully')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete savings goal'
      toast.error(errorMessage)
      throw err
    }
  }, [user])

  // Utility functions
  const getCategoriesByType = useCallback((type: 'income' | 'expense') => {
    return categories.filter(cat => cat.type === type)
  }, [categories])

  const getTransactionsByAccount = useCallback((accountId: string) => {
    return transactions.filter(trans => trans.account_id === accountId)
  }, [transactions])

  const getTransactionsByDateRange = useCallback((startDate: string, endDate: string) => {
    return transactions.filter(trans => 
      trans.date >= startDate && trans.date <= endDate
    )
  }, [transactions])

  const refreshData = useCallback(() => {
    loadAllData()
  }, [loadAllData])

  return {
    // State
    user,
    accounts,
    categories,
    transactions,
    budgets,
    savingsGoals,
    loading,
    error,
    
    // Account operations
    createAccount,
    updateAccount,
    deleteAccount,
    
    // Category operations
    createCategory,
    updateCategory,
    deleteCategory,
    
    // Transaction operations
    createTransaction,
    updateTransaction,
    deleteTransaction,
    
    // Budget operations
    createBudget,
    updateBudget,
    deleteBudget,
    
    // Savings goal operations
    createSavingsGoal,
    updateSavingsGoal,
    deleteSavingsGoal,
    
    // Utility functions
    getCategoriesByType,
    getTransactionsByAccount,
    getTransactionsByDateRange,
    refreshData
  }
}
