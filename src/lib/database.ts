// Browser-compatible database using IndexedDB
class FinanceDatabase {
  private db: IDBDatabase | null = null
  private readonly dbName = 'WealthForgeDB'
  private readonly version = 1

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result
        
        // Create object stores
        if (!db.objectStoreNames.contains('users')) {
          const userStore = db.createObjectStore('users', { keyPath: 'id' })
          userStore.createIndex('device_id', 'device_id', { unique: true })
        }
        
        if (!db.objectStoreNames.contains('categories')) {
          const categoryStore = db.createObjectStore('categories', { keyPath: 'id' })
          categoryStore.createIndex('user_id', 'user_id', { unique: false })
        }
        
        if (!db.objectStoreNames.contains('accounts')) {
          const accountStore = db.createObjectStore('accounts', { keyPath: 'id' })
          accountStore.createIndex('user_id', 'user_id', { unique: false })
        }
        
        if (!db.objectStoreNames.contains('transactions')) {
          const transactionStore = db.createObjectStore('transactions', { keyPath: 'id' })
          transactionStore.createIndex('user_id', 'user_id', { unique: false })
          transactionStore.createIndex('account_id', 'account_id', { unique: false })
          transactionStore.createIndex('category_id', 'category_id', { unique: false })
          transactionStore.createIndex('date', 'date', { unique: false })
        }
        
        if (!db.objectStoreNames.contains('budgets')) {
          const budgetStore = db.createObjectStore('budgets', { keyPath: 'id' })
          budgetStore.createIndex('user_id', 'user_id', { unique: false })
        }
        
        if (!db.objectStoreNames.contains('savings_goals')) {
          const goalStore = db.createObjectStore('savings_goals', { keyPath: 'id' })
          goalStore.createIndex('user_id', 'user_id', { unique: false })
        }
      }
    })
  }

  private getTransaction(storeName: string, mode: IDBTransactionMode = 'readonly'): IDBObjectStore {
    if (!this.db) throw new Error('Database not initialized')
    const transaction = this.db.transaction(storeName, mode)
    return transaction.objectStore(storeName)
  }

  async add<T>(storeName: string, item: T): Promise<T> {
    return new Promise((resolve, reject) => {
      const store = this.getTransaction(storeName, 'readwrite')
      const request = store.add(item)
      
      request.onsuccess = () => resolve(item)
      request.onerror = () => reject(request.error)
    })
  }

  async get<T>(storeName: string, id: string): Promise<T | null> {
    return new Promise((resolve, reject) => {
      const store = this.getTransaction(storeName)
      const request = store.get(id)
      
      request.onsuccess = () => resolve(request.result || null)
      request.onerror = () => reject(request.error)
    })
  }

  async getAll<T>(storeName: string, indexName?: string, value?: string): Promise<T[]> {
    return new Promise((resolve, reject) => {
      const store = this.getTransaction(storeName)
      let request: IDBRequest
      
      if (indexName && value) {
        const index = store.index(indexName)
        request = index.getAll(value)
      } else {
        request = store.getAll()
      }
      
      request.onsuccess = () => resolve(request.result || [])
      request.onerror = () => reject(request.error)
    })
  }

  async update<T>(storeName: string, item: T): Promise<T> {
    return new Promise((resolve, reject) => {
      const store = this.getTransaction(storeName, 'readwrite')
      const request = store.put(item)
      
      request.onsuccess = () => resolve(item)
      request.onerror = () => reject(request.error)
    })
  }

  async delete(storeName: string, id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const store = this.getTransaction(storeName, 'readwrite')
      const request = store.delete(id)
      
      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  }

  async getByIndex<T>(storeName: string, indexName: string, value: string): Promise<T | null> {
    return new Promise((resolve, reject) => {
      const store = this.getTransaction(storeName)
      const index = store.index(indexName)
      const request = index.get(value)
      
      request.onsuccess = () => resolve(request.result || null)
      request.onerror = () => reject(request.error)
    })
  }
}

// Database singleton
let db: FinanceDatabase | null = null

// Initialize database
export const initDatabase = async (): Promise<FinanceDatabase> => {
  if (db) return db
  
  db = new FinanceDatabase()
  await db.init()
  
  return db
}

// Get database instance
export const getDatabase = async (): Promise<FinanceDatabase> => {
  if (!db) {
    return await initDatabase()
  }
  return db
}

// Close database
export const closeDatabase = () => {
  db = null
}
