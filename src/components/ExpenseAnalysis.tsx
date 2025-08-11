import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  Calendar,
  DollarSign
} from "lucide-react";

interface Transaction {
  id: string;
  name: string;
  amount: number;
  category: string;
  time: string;
  type: 'income' | 'expense';
}

interface ExpenseAnalysisProps {
  transactions: Transaction[];
}

const ExpenseAnalysis = ({ transactions }: ExpenseAnalysisProps) => {
  // Calculate category data from actual transactions
  const expenses = transactions.filter(t => t.type === 'expense');
  const totalExpenses = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);
  
  const categoryTotals = expenses.reduce((acc, transaction) => {
    const category = transaction.category;
    acc[category] = (acc[category] || 0) + Math.abs(transaction.amount);
    return acc;
  }, {} as Record<string, number>);

  const categoryData = Object.entries(categoryTotals).map(([name, amount]) => ({
    name,
    amount,
    percentage: totalExpenses > 0 ? Math.round((amount / totalExpenses) * 100) : 0,
    trend: "stable" as const,
    change: "0%"
  })).sort((a, b) => b.amount - a.amount);

  // Simple monthly trend (assuming all transactions are from current month)
  const monthlyTrends = [
    { month: "Jan", amount: 0 },
    { month: "Feb", amount: 0 },
    { month: "Mar", amount: 0 },
    { month: "Apr", amount: 0 },
    { month: "May", amount: 0 },
    { month: "Current", amount: totalExpenses }
  ];

  const avgMonthly = 0; // No historical data yet
  const currentVsAvg = 0;

  if (transactions.length === 0) {
    return (
      <Card className="glass-card mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Expense Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground">Add some transactions to see your expense analysis</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Expense Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Monthly Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">This Month</span>
            </div>
            <p className="text-2xl font-bold">${totalExpenses.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">
              {currentVsAvg > 0 ? '+' : ''}{currentVsAvg.toFixed(1)}% vs avg
            </p>
          </div>
          
          <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Daily Average</span>
            </div>
            <p className="text-2xl font-bold">${(totalExpenses / 30).toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </div>
          
          <div className="p-4 rounded-xl bg-success/5 border border-success/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm font-medium">Top Category</span>
            </div>
            <p className="text-2xl font-bold">
              {categoryData.length > 0 ? `$${categoryData[0].amount.toFixed(2)}` : '$0.00'}
            </p>
            <p className="text-xs text-muted-foreground">
              {categoryData.length > 0 ? categoryData[0].name : 'No categories yet'}
            </p>
          </div>
        </div>

        {/* Category Breakdown */}
        <div>
          <h4 className="font-medium mb-4 flex items-center gap-2">
            <PieChart className="w-4 h-4" />
            Spending by Category
          </h4>
          <div className="space-y-4">
            {categoryData.length > 0 ? categoryData.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{category.name}</span>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="secondary"
                      className="text-xs"
                    >
                      {category.change}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      ${category.amount.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Progress value={category.percentage} className="flex-1 h-2" />
                  <span className="text-xs text-muted-foreground w-8">
                    {category.percentage}%
                  </span>
                </div>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No expenses to categorize yet
              </p>
            )}
          </div>
        </div>

        {/* Monthly Trend */}
        <div>
          <h4 className="font-medium mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            6-Month Trend
          </h4>
          <div className="grid grid-cols-6 gap-2">
            {monthlyTrends.map((month, index) => (
              <div key={index} className="text-center">
                <div className="h-20 bg-muted/20 rounded-lg mb-2 flex items-end justify-center p-1">
                  <div 
                    className={`w-full rounded-sm ${
                      index === monthlyTrends.length - 1 ? 'bg-primary' : 'bg-muted'
                    }`}
                    style={{ 
                      height: `${(month.amount / Math.max(...monthlyTrends.map(m => m.amount))) * 100}%`,
                      minHeight: '4px'
                    }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">{month.month}</p>
                <p className="text-xs font-medium">${month.amount}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="pt-4 border-t border-muted/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-warning/5 border border-warning/20">
              <div className="flex items-start gap-2">
                <TrendingUp className="w-4 h-4 text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Highest Spending Day</p>
                  <p className="text-xs text-muted-foreground">
                    Fridays average $67 more than other days
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-3 rounded-lg bg-success/5 border border-success/20">
              <div className="flex items-start gap-2">
                <TrendingDown className="w-4 h-4 text-success mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Savings Opportunity</p>
                  <p className="text-xs text-muted-foreground">
                    Cut dining out by 20% to save $97/month
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpenseAnalysis;