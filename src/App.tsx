/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sidebar, TopNav } from './components/Layout';
import { StatCard, SalesTable } from './components/SalesLedger';
import { MOCK_SALES } from './constants';
import { CalendarDays, Download, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Sidebar />
      <TopNav />

      <main className="ml-[280px] pt-16 p-8 min-h-screen">
        <div className="max-w-[1200px] mx-auto">
          {/* Header & Actions */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-8 gap-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-bold text-secondary mb-1">Sales Ledger</h2>
              <p className="text-sm text-on-surface-variant font-medium">Historical view of recorded transactions.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <button className="flex items-center border border-outline rounded-lg bg-white px-4 py-2 text-on-surface text-sm font-medium cursor-pointer hover:border-secondary transition-colors group">
                <CalendarDays className="mr-2 text-on-surface-variant group-hover:text-secondary transition-colors" size={16} />
                <span>Oct 1, 2023 - Oct 31, 2023</span>
                <ChevronDown className="ml-2 text-on-surface-variant" size={16} />
              </button>
              
              <button className="px-4 py-2 border border-secondary text-secondary font-bold text-xs rounded-lg hover:bg-secondary-container/10 transition-colors flex items-center gap-2 uppercase tracking-wide">
                <Download size={16} />
                Export CSV
              </button>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard 
              label="Total Revenue"
              value="$12,450.00"
              subtext="+14% from last month"
              trend="+14% from last month"
            />
            <StatCard 
              label="Number of Sales"
              value="342"
              subtext="Transactions this period"
            />
            <StatCard 
              label="Average Order Value"
              value="$36.40"
              subtext="Progress 65%"
              variant="progress"
            />
          </div>

          {/* Data Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <SalesTable sales={MOCK_SALES} />
          </motion.div>
        </div>
      </main>
    </div>
  );
}
