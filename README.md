# 🚀 WealthForge - Personal Finance Dashboard

A modern, beautiful personal finance dashboard built with React, TypeScript, and IndexedDB.

## ✨ Features

- 💰 **Expense Tracking** - Monitor your spending habits
- 📊 **Income Management** - Track all your income sources
- 🎯 **Budget Planning** - Set and track monthly budgets
- 🏦 **Account Management** - Manage multiple bank accounts
- 🎯 **Savings Goals** - Set and track financial goals
- 📱 **Responsive Design** - Works on all devices
- 🗄️ **Browser Database** - IndexedDB for instant data persistence
- 🎨 **Modern UI** - Built with shadcn/ui components

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <your-repo-url>
cd wealthforge-apple-vision

# Install dependencies
npm install

# Start development server
npm run dev
```

### Database Setup
**No setup required!** The application automatically:
- Creates a browser IndexedDB database
- Sets up all necessary object stores and indexes
- Populates default categories and accounts
- Manages data persistence automatically

## 🗄️ Database

This application uses **IndexedDB** as the database, which provides:

- ✅ **Zero Configuration** - Works immediately
- ✅ **Browser Storage** - All data stored in your browser
- ✅ **Fast Performance** - No network latency
- ✅ **Automatic Persistence** - Data survives refreshes and browser restarts
- ✅ **Offline Support** - Works without internet
- ✅ **Large Capacity** - Can store gigabytes of data

The database (`WealthForgeDB`) is automatically created in your browser's IndexedDB storage.

## 🏗️ Architecture

```
src/
├── components/          # React components
│   ├── Dashboard.tsx   # Main dashboard
│   ├── ExpenseTracker.tsx
│   ├── SavingsGoals.tsx
│   └── ui/            # shadcn/ui components
├── hooks/              # Custom React hooks
│   └── use-finance-data.ts
├── lib/                # Database and utilities
│   ├── database.ts     # IndexedDB setup
│   ├── services.ts     # Database operations
│   └── types.ts        # TypeScript types
└── pages/              # Page components
    └── Index.tsx       # Main page
```

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Database Operations
All database operations are handled through the service layer in `src/lib/services.ts`:
- `userService` - User management
- `categoryService` - Category operations
- `accountService` - Account operations
- `transactionService` - Transaction operations
- `budgetService` - Budget operations
- `savingsGoalService` - Savings goal operations

## 📱 Usage

1. **Add Transactions**: Track your income and expenses
2. **Manage Accounts**: Keep track of your bank accounts
3. **Set Budgets**: Plan your monthly spending
4. **Track Goals**: Monitor your savings progress
5. **View Analytics**: Get insights into your finances

## 🎨 UI Components

Built with [shadcn/ui](https://ui.shadcn.com/) components:
- Modern, accessible design
- Dark/light mode support
- Responsive layout
- Beautiful animations

## 🔒 Data Privacy

- **100% Browser Storage** - Your data never leaves your device
- **No Cloud Dependencies** - Works completely offline
- **Browser Isolation** - Each browser gets its own database
- **Native Browser Support** - Uses built-in IndexedDB

## 🚨 Important Notes

- Data is stored in your browser's IndexedDB
- Data persists across browser sessions
- Each browser/device gets its own database
- Data is not synced between devices

## 🌐 Browser Support

- **Chrome/Edge**: Full support ✅
- **Firefox**: Full support ✅
- **Safari**: Full support ✅
- **Mobile browsers**: Full support ✅

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎉 Support

If you have any questions or need help:
- Check the `DATABASE_SETUP.md` for detailed setup information
- Review the code comments for implementation details
- Open an issue for bugs or feature requests

---

**Built with ❤️ using React, TypeScript, and IndexedDB**
"# Wealth" 
