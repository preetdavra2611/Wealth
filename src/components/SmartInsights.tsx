import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  PieChart, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  AlertTriangle,
  Lightbulb,
  RefreshCw
} from "lucide-react";

interface Insight {
  id: string;
  type: 'positive' | 'negative' | 'neutral' | 'warning';
  title: string;
  description: string;
  icon: any;
  action?: string;
}

interface Transaction {
  id: string;
  name: string;
  amount: number;
  category: string;
  time: string;
  type: 'income' | 'expense';
}

interface SmartInsightsProps {
  transactions: Transaction[];
}

const SmartInsights = ({ transactions }: SmartInsightsProps) => {
  const generateInsights = (transactions: Transaction[]): Insight[] => {
    if (transactions.length === 0) {
      return [{
        id: '1',
        type: 'neutral',
        title: 'Welcome to WealthForge',
        description: "Start adding transactions to get personalized financial insights.",
        icon: Lightbulb
      }];
    }

    const insights: Insight[] = [];
    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');
    
    // Expense insights
    if (expenses.length > 0) {
      const totalExpenses = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);
      const avgExpense = totalExpenses / expenses.length;
      
      insights.push({
        id: '1',
        type: 'neutral',
        title: 'Spending Pattern',
        description: `You've made ${expenses.length} transactions with an average of $${avgExpense.toFixed(2)} per transaction.`,
        icon: TrendingUp
      });
    }

    // Income insights
    if (income.length > 0) {
      const totalIncome = income.reduce((sum, t) => sum + Math.abs(t.amount), 0);
      insights.push({
        id: '2',
        type: 'positive',
        title: 'Income Tracking',
        description: `You've recorded $${totalIncome.toFixed(2)} in income across ${income.length} transactions.`,
        icon: Target
      });
    }

    // Category insights
    const categoryTotals = expenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {} as Record<string, number>);

    const topCategory = Object.entries(categoryTotals).sort(([,a], [,b]) => b - a)[0];
    if (topCategory) {
      insights.push({
        id: '3',
        type: 'warning',
        title: 'Top Spending Category',
        description: `${topCategory[0]} is your highest expense category at $${topCategory[1].toFixed(2)}.`,
        icon: AlertTriangle,
        action: 'Review Spending'
      });
    }

    return insights;
  };

  const [insights, setInsights] = useState<Insight[]>(generateInsights(transactions));

  // Update insights when transactions change
  useEffect(() => {
    setInsights(generateInsights(transactions));
  }, [transactions]);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshInsights = () => {
    setIsRefreshing(true);
    
    // Regenerate insights based on current transactions
    setTimeout(() => {
      setInsights(generateInsights(transactions));
      setIsRefreshing(false);
    }, 1500);
  };

  const getInsightStyles = (type: string) => {
    switch (type) {
      case 'positive':
        return 'bg-success/5 border-success/20';
      case 'negative':
        return 'bg-destructive/5 border-destructive/20';
      case 'warning':
        return 'bg-warning/5 border-warning/20';
      default:
        return 'bg-primary/5 border-primary/20';
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-destructive';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-primary';
    }
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <PieChart className="w-5 h-5" />
            Smart Insights
          </CardTitle>
          <Button 
            size="sm" 
            variant="outline"
            onClick={refreshInsights}
            disabled={isRefreshing}
            className="glass"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => {
          const IconComponent = insight.icon;
          return (
            <div 
              key={insight.id} 
              className={`p-4 rounded-xl border transition-smooth hover:scale-[1.02] ${getInsightStyles(insight.type)}`}
            >
              <div className="flex items-start gap-3">
                <IconComponent className={`w-5 h-5 mt-0.5 ${getIconColor(insight.type)}`} />
                <div className="flex-1">
                  <p className="font-medium text-sm mb-1">{insight.title}</p>
                  <p className="text-xs text-muted-foreground mb-3">
                    {insight.description}
                  </p>
                  {insight.action && (
                    <Button size="sm" variant="outline" className="text-xs h-7">
                      {insight.action}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        
        <div className="pt-4 border-t border-muted/20">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Lightbulb className="w-4 h-4" />
            <span>Insights are updated daily based on your spending patterns</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SmartInsights;