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

const ExpenseAnalysis = () => {
  const categoryData = [
    { name: "Food & Dining", amount: 485.30, percentage: 35, trend: "up", change: "+8%" },
    { name: "Entertainment", amount: 245.80, percentage: 18, trend: "down", change: "-12%" },
    { name: "Transport", amount: 180.50, percentage: 13, trend: "up", change: "+5%" },
    { name: "Shopping", amount: 320.75, percentage: 23, trend: "up", change: "+15%" },
    { name: "Bills & Utilities", amount: 150.00, percentage: 11, trend: "stable", change: "0%" }
  ];

  const monthlyTrends = [
    { month: "Jan", amount: 1250 },
    { month: "Feb", amount: 1180 },
    { month: "Mar", amount: 1320 },
    { month: "Apr", amount: 1100 },
    { month: "May", amount: 1380 },
    { month: "Current", amount: 1382 }
  ];

  const totalSpent = categoryData.reduce((sum, cat) => sum + cat.amount, 0);
  const avgMonthly = monthlyTrends.slice(0, -1).reduce((sum, month) => sum + month.amount, 0) / 5;
  const currentVsAvg = ((monthlyTrends[5].amount - avgMonthly) / avgMonthly * 100);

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
            <p className="text-2xl font-bold">${totalSpent.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">
              {currentVsAvg > 0 ? '+' : ''}{currentVsAvg.toFixed(1)}% vs avg
            </p>
          </div>
          
          <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Daily Average</span>
            </div>
            <p className="text-2xl font-bold">${(totalSpent / 30).toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">
              Last 30 days
            </p>
          </div>
          
          <div className="p-4 rounded-xl bg-success/5 border border-success/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-sm font-medium">Top Category</span>
            </div>
            <p className="text-2xl font-bold">${categoryData[0].amount}</p>
            <p className="text-xs text-muted-foreground">
              {categoryData[0].name}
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
            {categoryData.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{category.name}</span>
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={category.trend === 'up' ? 'destructive' : category.trend === 'down' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {category.trend === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
                      {category.trend === 'down' && <TrendingDown className="w-3 h-3 mr-1" />}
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
            ))}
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