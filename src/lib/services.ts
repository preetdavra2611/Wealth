import { getDatabase } from './database'
import type {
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
} from './types'

// User service
export const userService = {
  async getOrCreate(deviceId: string, name?: string): Promise<User> {
    const db = await getDatabase()
    
    // Try to find existing user
    const existingUser = await db.getByIndex<User>('users', 'device_id', deviceId)
    
    if (existingUser) {
      return existingUser
    }
    
    // Create new user
    const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const newUser: User = {
      id,
      device_id: deviceId,
      name: name || 'User',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    await db.add('users', newUser)
    
    // Create default data for new user
    await this.createDefaultData(newUser.id)
    
    return newUser
  },
  
  async createDefaultData(userId: string): Promise<void> {
    const db = await getDatabase()
    
    // Default categories
    const defaultCategories: Omit<CategoryInsert, 'user_id'>[] = [
      { name: 'Salary', type: 'income', color: '#10B981', icon: 'dollar-sign' },
      { name: 'Freelance', type: 'income', color: '#10B981', icon: 'briefcase' },
      { name: 'Investment', type: 'income', color: '#10B981', icon: 'trending-up' },
      { name: 'Food & Dining', type: 'expense', color: '#EF4444', icon: 'utensils' },
      { name: 'Transportation', type: 'expense', color: '#F59E0B', icon: 'car' },
      { name: 'Housing', type: 'expense', color: '#8B5CF6', icon: 'home' },
      { name: 'Utilities', type: 'expense', color: '#06B6D4', icon: 'zap' },
      { name: 'Entertainment', type: 'expense', color: '#EC4899', icon: 'film' },
      { name: 'Shopping', type: 'expense', color: '#F97316', icon: 'shopping-bag' },
      { name: 'Healthcare', type: 'expense', color: '#EF4444', icon: 'heart' },
      { name: 'Education', type: 'expense', color: '#3B82F6', icon: 'book-open' },
      { name: 'Travel', type: 'expense', color: '#10B981', icon: 'plane' }
    ]
    
    // Default accounts
    const defaultAccounts: Omit<AccountInsert, 'user_id'>[] = [
      { name: 'Main Checking', type: 'checking', balance: 0.00, currency: 'USD', is_active: true },
      { name: 'Savings Account', type: 'savings', balance: 0.00, currency: 'USD', is_active: true },
      { name: 'Credit Card', type: 'credit', balance: 0.00, currency: 'USD', is_active: true },
      { name: 'Cash', type: 'cash', balance: 0.00, currency: 'USD', is_active: true }
    ]
    
    // Insert categories
    for (const category of defaultCategories) {
      const id = `cat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const newCategory: Category = {
        id,
        user_id: userId,
        ...category,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      await db.add('categories', newCategory)
    }
    
    // Insert accounts
    for (const account of defaultAccounts) {
      const id = `acc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      const newAccount: Account = {
        id,
        user_id: userId,
        ...account,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
      await db.add('accounts', newAccount)
    }
  }
}

// Category service
export const categoryService = {
  async getAll(userId: string): Promise<Category[]> {
    const db = await getDatabase()
    const categories = await db.getAll<Category>('categories', 'user_id', userId)
    return categories.sort((a, b) => a.name.localeCompare(b.name))
  },
  
  async getById(id: string, userId: string): Promise<Category | null> {
    const db = await getDatabase()
    const category = await db.get<Category>('categories', id)
    return category && category.user_id === userId ? category : null
  },
  
  async create(category: CategoryInsert): Promise<Category> {
    const db = await getDatabase()
    const id = `cat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const newCategory: Category = {
      id,
      ...category,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    await db.add('categories', newCategory)
    return newCategory
  },
  
  async update(id: string, updates: CategoryUpdate, userId: string): Promise<Category> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Category not found')
    
    const updatedCategory: Category = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    await db.update('categories', updatedCategory)
    return updatedCategory
  },
  
  async delete(id: string, userId: string): Promise<void> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Category not found')
    
    await db.delete('categories', id)
  }
}

// Account service
export const accountService = {
  async getAll(userId: string): Promise<Account[]> {
    const db = await getDatabase()
    const accounts = await db.getAll<Account>('accounts', 'user_id', userId)
    return accounts.sort((a, b) => a.name.localeCompare(b.name))
  },
  
  async getById(id: string, userId: string): Promise<Account | null> {
    const db = await getDatabase()
    const account = await db.get<Account>('accounts', id)
    return account && account.user_id === userId ? account : null
  },
  
  async create(account: AccountInsert): Promise<Account> {
    const db = await getDatabase()
    const id = `acc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const newAccount: Account = {
      id,
      ...account,
      currency: account.currency || 'USD',
      is_active: account.is_active !== undefined ? account.is_active : true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    await db.add('accounts', newAccount)
    return newAccount
  },
  
  async update(id: string, updates: AccountUpdate, userId: string): Promise<Account> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Account not found')
    
    const updatedAccount: Account = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    await db.update('accounts', updatedAccount)
    return updatedAccount
  },
  
  async delete(id: string, userId: string): Promise<void> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Account not found')
    
    await db.delete('accounts', id)
  }
}

// Transaction service
export const transactionService = {
  async getAll(userId: string): Promise<Transaction[]> {
    const db = await getDatabase()
    const transactions = await db.getAll<Transaction>('transactions', 'user_id', userId)
    return transactions.sort((a, b) => {
      // Sort by date descending, then by creation time
      const dateCompare = new Date(b.date).getTime() - new Date(a.date).getTime()
      if (dateCompare !== 0) return dateCompare
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })
  },
  
  async getById(id: string, userId: string): Promise<Transaction | null> {
    const db = await getDatabase()
    const transaction = await db.get<Transaction>('transactions', id)
    return transaction && transaction.user_id === userId ? transaction : null
  },
  
  async create(transaction: TransactionInsert): Promise<Transaction> {
    const db = await getDatabase()
    const id = `trans_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const newTransaction: Transaction = {
      id,
      ...transaction,
      description: transaction.description || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    await db.add('transactions', newTransaction)
    return newTransaction
  },
  
  async update(id: string, updates: TransactionUpdate, userId: string): Promise<Transaction> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Transaction not found')
    
    const updatedTransaction: Transaction = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    await db.update('transactions', updatedTransaction)
    return updatedTransaction
  },
  
  async delete(id: string, userId: string): Promise<void> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Transaction not found')
    
    await db.delete('transactions', id)
  }
}

// Budget service
export const budgetService = {
  async getAll(userId: string): Promise<Budget[]> {
    const db = await getDatabase()
    const budgets = await db.getAll<Budget>('budgets', 'user_id', userId)
    return budgets.sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime())
  },
  
  async getById(id: string, userId: string): Promise<Budget | null> {
    const db = await getDatabase()
    const budget = await db.get<Budget>('budgets', id)
    return budget && budget.user_id === userId ? budget : null
  },
  
  async create(budget: BudgetInsert): Promise<Budget> {
    const db = await getDatabase()
    const id = `budget_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const newBudget: Budget = {
      id,
      ...budget,
      end_date: budget.end_date || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    await db.add('budgets', newBudget)
    return newBudget
  },
  
  async update(id: string, updates: BudgetUpdate, userId: string): Promise<Budget> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Budget not found')
    
    const updatedBudget: Budget = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    await db.update('budgets', updatedBudget)
    return updatedBudget
  },
  
  async delete(id: string, userId: string): Promise<void> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Budget not found')
    
    await db.delete('budgets', id)
  }
}

// Savings goal service
export const savingsGoalService = {
  async getAll(userId: string): Promise<SavingsGoal[]> {
    const db = await getDatabase()
    const goals = await db.getAll<SavingsGoal>('savings_goals', 'user_id', userId)
    return goals.sort((a, b) => {
      // Sort by target date ascending, null dates last
      if (!a.target_date && !b.target_date) return 0
      if (!a.target_date) return 1
      if (!b.target_date) return -1
      return new Date(a.target_date).getTime() - new Date(b.target_date).getTime()
    })
  },
  
  async getById(id: string, userId: string): Promise<SavingsGoal | null> {
    const db = await getDatabase()
    const goal = await db.get<SavingsGoal>('savings_goals', id)
    return goal && goal.user_id === userId ? goal : null
  },
  
  async create(goal: SavingsGoalInsert): Promise<SavingsGoal> {
    const db = await getDatabase()
    const id = `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    const newGoal: SavingsGoal = {
      id,
      ...goal,
      current_amount: goal.current_amount || 0,
      target_date: goal.target_date || null,
      description: goal.description || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    await db.add('savings_goals', newGoal)
    return newGoal
  },
  
  async update(id: string, updates: SavingsGoalUpdate, userId: string): Promise<SavingsGoal> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Savings goal not found')
    
    const updatedGoal: SavingsGoal = {
      ...existing,
      ...updates,
      updated_at: new Date().toISOString()
    }
    
    await db.update('savings_goals', updatedGoal)
    return updatedGoal
  },
  
  async delete(id: string, userId: string): Promise<void> {
    const db = await getDatabase()
    const existing = await this.getById(id, userId)
    if (!existing) throw new Error('Savings goal not found')
    
    await db.delete('savings_goals', id)
  }
}
