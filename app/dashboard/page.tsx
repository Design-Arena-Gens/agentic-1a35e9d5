'use client';

import { useState } from 'react';
import { useBudget } from '@/contexts/BudgetContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DashboardOverview from '@/components/dashboard/DashboardOverview';
import TransactionForm from '@/components/dashboard/TransactionForm';
import BudgetManager from '@/components/dashboard/BudgetManager';
import Reports from '@/components/dashboard/Reports';
import Settings from '@/components/dashboard/Settings';
import { LayoutDashboard, PlusCircle, Target, BarChart3, Settings as SettingsIcon, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-teal-50">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-teal-700 hover:text-teal-800 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="text-xl font-bold">BudgetWise</span>
            </Link>
            <div className="text-sm text-gray-500">Financial Dashboard</div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid bg-white p-1 shadow-sm">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Overview</span>
              </TabsTrigger>
              <TabsTrigger value="transactions" className="flex items-center gap-2">
                <PlusCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Transactions</span>
              </TabsTrigger>
              <TabsTrigger value="budgets" className="flex items-center gap-2">
                <Target className="w-4 h-4" />
                <span className="hidden sm:inline">Budgets</span>
              </TabsTrigger>
              <TabsTrigger value="reports" className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Reports</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <SettingsIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Settings</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <DashboardOverview />
            </TabsContent>

            <TabsContent value="transactions" className="space-y-6">
              <TransactionForm />
            </TabsContent>

            <TabsContent value="budgets" className="space-y-6">
              <BudgetManager />
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <Reports />
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Settings />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
