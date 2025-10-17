'use client';

import { useState } from 'react';
import { useBudget } from '@/contexts/BudgetContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Trash2, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export default function BudgetManager() {
  const { budgets, categories, addBudget, deleteBudget } = useBudget();
  const [category, setCategory] = useState('');
  const [limit, setLimit] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const expenseCategories = categories.filter(c => c.type === 'expense');
  const currentMonth = format(new Date(), 'yyyy-MM');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!category) {
      newErrors.category = 'Please select a category';
    }

    if (!limit || parseFloat(limit) <= 0) {
      newErrors.limit = 'Please enter a valid budget limit';
    }

    const existingBudget = budgets.find(
      b => b.category === category && b.month === currentMonth
    );
    if (existingBudget) {
      newErrors.category = 'Budget already exists for this category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    addBudget({
      category,
      limit: parseFloat(limit),
      month: currentMonth
    });

    setCategory('');
    setLimit('');
    setErrors({});
    setShowSuccess(true);

    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleDelete = (id: string) => {
    deleteBudget(id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Budget Manager</h1>
        <p className="text-gray-500 mt-1">Set and track your monthly spending limits.</p>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <Alert className="bg-emerald-50 border-emerald-200">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
              <AlertDescription className="text-emerald-800">
                Budget created successfully!
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      <Card>
        <CardHeader>
          <CardTitle>Create New Budget</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className={errors.category ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {expenseCategories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.name}>
                        <span className="flex items-center gap-2">
                          <span>{cat.icon}</span>
                          <span>{cat.name}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-red-600">{errors.category}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="limit">Monthly Limit *</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                  <Input
                    id="limit"
                    type="number"
                    step="0.01"
                    value={limit}
                    onChange={(e) => setLimit(e.target.value)}
                    className={`pl-7 ${errors.limit ? 'border-red-500' : ''}`}
                    placeholder="0.00"
                  />
                </div>
                {errors.limit && <p className="text-sm text-red-600">{errors.limit}</p>}
              </div>
            </div>

            <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">
              Create Budget
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {budgets.length === 0 ? (
          <Card className="lg:col-span-2">
            <CardContent className="py-12">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No budgets created yet. Start by creating your first budget above!</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          budgets.map((budget, index) => {
            const percentage = (budget.spent / budget.limit) * 100;
            const isOverBudget = percentage > 100;
            const isWarning = percentage > 80 && !isOverBudget;
            
            return (
              <motion.div
                key={budget.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`overflow-hidden ${isOverBudget ? 'border-red-300 bg-red-50' : isWarning ? 'border-orange-300 bg-orange-50' : ''}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{budget.category}</CardTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          {format(new Date(), 'MMMM yyyy')}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(budget.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-baseline">
                        <span className="text-2xl font-bold text-gray-900">
                          ${budget.spent.toFixed(2)}
                        </span>
                        <span className="text-sm text-gray-500">
                          of ${budget.limit.toFixed(2)}
                        </span>
                      </div>
                      <Progress 
                        value={Math.min(percentage, 100)} 
                        className={`h-3 ${
                          isOverBudget 
                            ? '[&>div]:bg-red-500' 
                            : isWarning 
                            ? '[&>div]:bg-orange-500' 
                            : '[&>div]:bg-teal-500'
                        }`}
                      />
                      <div className="flex justify-between items-center text-sm">
                        <span className={`font-medium ${
                          isOverBudget 
                            ? 'text-red-600' 
                            : isWarning 
                            ? 'text-orange-600' 
                            : 'text-teal-600'
                        }`}>
                          {percentage.toFixed(1)}% used
                        </span>
                        <span className="text-gray-500">
                          ${(budget.limit - budget.spent).toFixed(2)} remaining
                        </span>
                      </div>
                    </div>

                    {isOverBudget && (
                      <Alert className="bg-red-100 border-red-300">
                        <AlertTriangle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-800 text-sm">
                          Over budget by ${(budget.spent - budget.limit).toFixed(2)}
                        </AlertDescription>
                      </Alert>
                    )}

                    {isWarning && (
                      <Alert className="bg-orange-100 border-orange-300">
                        <AlertTriangle className="h-4 w-4 text-orange-600" />
                        <AlertDescription className="text-orange-800 text-sm">
                          Warning: Approaching budget limit
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
