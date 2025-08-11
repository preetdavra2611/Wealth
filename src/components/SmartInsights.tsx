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

const SmartInsights = () => {
  const [insights, setInsights] = useState<Insight[]>([
    {
      id: '1',
      type: 'positive',
      title: 'Spending Trend',
      description: "You're spending 15% less on dining out this month. Keep it up!",
      icon: TrendingUp
    },
    {
      id: '2',
      type: 'neutral',
      title: 'Goal Achievement',
      description: "At your current savings rate, you'll reach your vacation goal in 3 months.",
      icon: Target
    },
    {
      id: '3',
      type: 'warning',
      title: 'Budget Alert',
      description: "You've exceeded your entertainment budget by $85 this month.",
      icon: AlertTriangle,
      action: 'Adjust Budget'
    }
  ]);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshInsights = () => {
    setIsRefreshing(true);
    
    // Simulate API call to generate new insights
    setTimeout(() => {
      const newInsights = [
        {
          id: Date.now().toString(),
          type: 'positive' as const,
          title: 'Investment Growth',
          description: "Your portfolio gained $234 this week, outperforming the market by 2.3%.",
          icon: TrendingUp
        },
        {
          id: (Date.now() + 1).toString(),
          type: 'negative' as const,
          title: 'Recurring Charges',
          description: "You have 3 unused subscriptions costing $47/month. Consider canceling them.",
          icon: TrendingDown,
          action: 'Review Subscriptions'
        },
        {
          id: (Date.now() + 2).toString(),
          type: 'neutral' as const,
          title: 'Savings Opportunity',
          description: "You could save $120/month by switching to a high-yield savings account.",
          icon: Lightbulb,
          action: 'Explore Options'
        }
      ];
      
      setInsights(newInsights);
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