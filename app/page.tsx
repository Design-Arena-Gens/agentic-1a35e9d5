'use client';

import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, PieChart, Target, Shield, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      icon: PieChart,
      title: 'Visual Dashboard',
      description: 'Get a complete overview of your finances with beautiful charts and graphs that update in real-time.'
    },
    {
      icon: TrendingUp,
      title: 'Smart Tracking',
      description: 'Track income and expenses effortlessly with intelligent categorization and insights.'
    },
    {
      icon: Target,
      title: 'Budget Goals',
      description: 'Set and achieve your financial goals with visual progress tracking and alerts.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your financial data stays safe with industry-standard security practices.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white">
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-teal-700 flex items-center gap-2"
        >
          <Sparkles className="w-6 h-6" />
          BudgetWise
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link href="/dashboard">
            <Button className="bg-teal-600 hover:bg-teal-700">Get Started</Button>
          </Link>
        </motion.div>
      </nav>

      <section className="container mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Take Control of Your
            <span className="text-teal-600"> Financial Future</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Smart budgeting made simple. Track expenses, set goals, and achieve financial freedom with our intuitive platform.
          </p>
          <Link href="/dashboard">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-lg px-8 py-6">
              Start Managing Your Budget
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-emerald-400 blur-3xl opacity-20 rounded-full"></div>
          <img
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=600&fit=crop"
            alt="Dashboard Preview"
            className="rounded-lg shadow-2xl relative z-10 mx-auto max-w-4xl"
          />
        </motion.div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center text-gray-900 mb-16"
        >
          Everything You Need to Succeed
        </motion.h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card className="p-6 h-full border-teal-100 hover:shadow-lg transition-shadow">
                <feature.icon className="w-12 h-12 text-teal-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-teal-600 py-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Finances?
            </h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              Join thousands of users who are taking control of their financial future today.
            </p>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="bg-white text-teal-600 hover:bg-teal-50 text-lg px-8 py-6">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">© 2025 BudgetWise. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
