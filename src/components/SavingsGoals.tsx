import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Target, Plus, Edit2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Goal {
  id: string;
  name: string;
  current: number;
  target: number;
  color: string;
}

const STORAGE_KEY = 'wf_goals';

const SavingsGoals = () => {
  const { toast } = useToast();
  const [goals, setGoals] = useState<Goal[]>([]);
  
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    current: '',
    target: ''
  });

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Goal[];
        if (Array.isArray(parsed)) setGoals(parsed);
      }
    } catch {}
  }, []);

  // Persist to localStorage whenever goals change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
    } catch {}
  }, [goals]);

  const addOrUpdateGoal = () => {
    if (!formData.name || !formData.current || !formData.target) {
      toast({
        title: "Error",
        description: "Please fill all fields",
        variant: "destructive"
      });
      return;
    }

    const goalData = {
      name: formData.name,
      current: Number(formData.current),
      target: Number(formData.target),
      color: "bg-primary"
    };

    if (editingId) {
      setGoals(goals.map(goal => 
        goal.id === editingId ? { ...goal, ...goalData } : goal
      ));
      toast({
        title: "Success",
        description: "Goal updated successfully"
      });
    } else {
      const newGoal: Goal = {
        id: Date.now().toString(),
        ...goalData
      };
      setGoals([...goals, newGoal]);
      toast({
        title: "Success",
        description: "Goal added successfully"
      });
    }

    setFormData({ name: '', current: '', target: '' });
    setShowForm(false);
    setEditingId(null);
  };

  const editGoal = (goal: Goal) => {
    setFormData({
      name: goal.name,
      current: goal.current.toString(),
      target: goal.target.toString()
    });
    setEditingId(goal.id);
    setShowForm(true);
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter(goal => goal.id !== id));
    toast({
      title: "Success",
      description: "Goal deleted successfully"
    });
  };

  const addFunds = (id: string, amount: number) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, current: Math.min(goal.current + amount, goal.target) } : goal
    ));
    toast({
      title: "Success",
      description: `$${amount} added to goal`
    });
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Savings Goals
          </CardTitle>
          <Button 
            size="sm" 
            onClick={() => setShowForm(!showForm)}
            className="gradient-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Goal
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {showForm && (
          <div className="p-4 rounded-xl bg-muted/20 border border-muted space-y-4">
            <div>
              <Label htmlFor="goalName">Goal Name</Label>
              <Input
                id="goalName"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter goal name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="current">Current Amount</Label>
                <Input
                  id="current"
                  type="number"
                  value={formData.current}
                  onChange={(e) => setFormData({ ...formData, current: e.target.value })}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="target">Target Amount</Label>
                <Input
                  id="target"
                  type="number"
                  value={formData.target}
                  onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                  placeholder="0"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={addOrUpdateGoal} className="gradient-primary">
                {editingId ? 'Update Goal' : 'Add Goal'}
              </Button>
              <Button variant="outline" onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setFormData({ name: '', current: '', target: '' });
              }}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {goals.length > 0 ? goals.map((goal) => (
          <div key={goal.id} className="space-y-3 p-4 rounded-xl bg-muted/10 border border-muted/20">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{goal.name}</span>
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => editGoal(goal)}>
                      <Edit2 className="w-3 h-3" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => deleteGoal(goal.id)}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {Math.round((goal.current / goal.target) * 100)}% complete
                  </span>
                </div>
                <Progress value={(goal.current / goal.target) * 100} className="h-2 mb-3" />
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => addFunds(goal.id, 100)}>
                    +$100
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => addFunds(goal.id, 500)}>
                    +$500
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No savings goals yet. Add your first goal to get started!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SavingsGoals;