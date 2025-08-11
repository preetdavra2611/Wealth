import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Wallet,
  TrendingUpIcon,
  Target
} from "lucide-react";
import heroImage from "@/assets/hero-finance.jpg";
import ExpenseTracker from "./ExpenseTracker";
import SavingsGoals from "./SavingsGoals";
import SmartInsights from "./SmartInsights";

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
          {/* Expense Tracker */}
          <div className="lg:col-span-2">
            <ExpenseTracker />
          </div>

          {/* Savings Goals and Smart Insights */}
          <div className="space-y-6">
            <SavingsGoals />
            <SmartInsights />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;