import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Target, 
  PieChart, 
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  TrendingUpIcon
} from "lucide-react";
import heroImage from "@/assets/hero-finance.jpg";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-semibold">WealthForge</h1>
          </div>
          <Button variant="outline" size="sm" className="glass">
            <CreditCard className="w-4 h-4 mr-2" />
            Connect Bank
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="relative mb-12 rounded-3xl overflow-hidden glass-card">
          <div className="absolute inset-0">
            <img 
              src={heroImage} 
              alt="Financial Dashboard" 
              className="w-full h-full object-cover opacity-10"
            />
          </div>
          <div className="relative p-8 md:p-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
                Your Financial
                <span className="block gradient-primary bg-clip-text text-transparent">
                  Command Center
                </span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6 animate-slide-up">
                Track expenses, achieve goals, and build wealth with intelligent insights powered by advanced analytics.
              </p>
              <div className="flex gap-4 animate-scale-in">
                <Button className="gradient-primary glow-primary">
                  <TrendingUpIcon className="w-4 h-4 mr-2" />
                  Get Started
                </Button>
                <Button variant="outline" className="glass">
                  View Demo
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card transition-smooth hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Wallet className="w-5 h-5 text-primary" />
                <Badge variant="secondary" className="text-xs">+12.5%</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Total Balance</p>
                <p className="text-2xl font-bold">$24,680.50</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card transition-smooth hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingDown className="w-5 h-5 text-destructive" />
                <Badge variant="destructive" className="text-xs">-5.2%</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold">$3,245.80</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card transition-smooth hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-5 h-5 text-accent" />
                <Badge className="text-xs bg-accent text-accent-foreground">85%</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Goals Progress</p>
                <p className="text-2xl font-bold">$8,500</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card transition-smooth hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-success" />
                <Badge className="text-xs bg-success text-success-foreground">+18.7%</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Investments</p>
                <p className="text-2xl font-bold">$12,890.25</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Transactions */}
          <div className="lg:col-span-2">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Recent Transactions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Starbucks Coffee", amount: -4.85, category: "Food", time: "2 hours ago", type: "expense" },
                  { name: "Salary Deposit", amount: 3500.00, category: "Income", time: "1 day ago", type: "income" },
                  { name: "Netflix Subscription", amount: -15.99, category: "Entertainment", time: "2 days ago", type: "expense" },
                  { name: "Grocery Store", amount: -89.45, category: "Food", time: "3 days ago", type: "expense" },
                  { name: "Investment Return", amount: 125.50, category: "Investment", time: "5 days ago", type: "income" }
                ].map((transaction, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-smooth">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'income' ? 'bg-success/10' : 'bg-destructive/10'
                      }`}>
                        {transaction.type === 'income' ? 
                          <ArrowUpRight className={`w-4 h-4 text-success`} /> :
                          <ArrowDownRight className={`w-4 h-4 text-destructive`} />
                        }
                      </div>
                      <div>
                        <p className="font-medium">{transaction.name}</p>
                        <p className="text-sm text-muted-foreground">{transaction.category} • {transaction.time}</p>
                      </div>
                    </div>
                    <span className={`font-semibold ${
                      transaction.type === 'income' ? 'text-success' : 'text-destructive'
                    }`}>
                      {transaction.type === 'income' ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Savings Goals */}
          <div className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Savings Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { name: "Emergency Fund", current: 8500, target: 10000, color: "bg-primary" },
                  { name: "Vacation", current: 2400, target: 5000, color: "bg-accent" },
                  { name: "New Car", current: 15000, target: 25000, color: "bg-success" }
                ].map((goal, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between">
                      <span className="font-medium">{goal.name}</span>
                      <span className="text-sm text-muted-foreground">
                        ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={(goal.current / goal.target) * 100} className="h-2" />
                    <p className="text-sm text-muted-foreground">
                      {Math.round((goal.current / goal.target) * 100)}% complete
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Smart Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Spending Trend</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        You're spending 15% less on dining out this month. Keep it up!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
                  <div className="flex items-start gap-3">
                    <Target className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">Goal Achievement</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        At your current savings rate, you'll reach your vacation goal in 3 months.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;