import { TrendingUp, ArrowUpRight, ArrowDownRight, Wallet, CreditCard } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

/**
 * Dashboard placeholder — will be fully built in Milestone 5.
 * For now, shows a preview of the layout with sample KPI cards.
 */

const sampleKPIs = [
  {
    title: 'Total Balance',
    value: 245000,
    change: '+12.5%',
    isPositive: true,
    icon: Wallet,
    gradient: 'from-brand-500 to-purple-600',
  },
  {
    title: 'Income',
    value: 85000,
    change: '+8.2%',
    isPositive: true,
    icon: ArrowUpRight,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    title: 'Expenses',
    value: 42500,
    change: '-3.1%',
    isPositive: false,
    icon: ArrowDownRight,
    gradient: 'from-rose-500 to-red-600',
  },
  {
    title: 'Subscriptions',
    value: 2999,
    change: '6 active',
    isPositive: true,
    icon: CreditCard,
    gradient: 'from-amber-500 to-orange-600',
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-[var(--color-text-secondary)] mt-1">
          Welcome back! Here's your financial overview.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sampleKPIs.map((kpi, index) => (
          <div
            key={kpi.title}
            className="glass-card-hover p-5 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                {kpi.title}
              </span>
              <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${kpi.gradient} flex items-center justify-center shadow-sm`}
              >
                <kpi.icon className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold">{formatCurrency(kpi.value)}</span>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  kpi.isPositive
                    ? 'text-success-600 bg-success-50 dark:bg-success-500/10'
                    : 'text-danger-600 bg-danger-50 dark:bg-danger-500/10'
                }`}
              >
                {kpi.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder charts area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 h-80 flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-[var(--color-text-muted)] mx-auto mb-3" />
            <p className="text-[var(--color-text-secondary)] font-medium">Monthly Spending Chart</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">Coming in Milestone 5</p>
          </div>
        </div>
        <div className="glass-card p-6 h-80 flex items-center justify-center">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-[var(--color-text-muted)] mx-auto mb-3" />
            <p className="text-[var(--color-text-secondary)] font-medium">Category Distribution</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">Coming in Milestone 5</p>
          </div>
        </div>
      </div>
    </div>
  );
}
