import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  Bot,
  Upload,
  ArrowRight,
  Sparkles,
  PiggyBank,
  Search,
} from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Smart Analytics',
    description: 'Beautiful dashboards with real-time insights into your spending patterns, income trends, and savings goals.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Bot,
    title: 'AI-Powered Chat',
    description: 'Ask questions about your finances in plain English. Powered by RAG — no hallucinations, only your real data.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Upload,
    title: 'Bank Statement Import',
    description: 'Upload PDF or CSV bank statements. We extract and categorize every transaction automatically.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Sparkles,
    title: 'Auto Categorization',
    description: 'Rule-based + LLM-powered categorization ensures every transaction is properly tagged.',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: PiggyBank,
    title: 'Budget Tracking',
    description: 'Set budgets per category, track spending in real-time, and get alerts before you overspend.',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    icon: Search,
    title: 'Hybrid Search',
    description: 'Semantic + keyword search finds any transaction instantly. Cross-encoder re-ranking for precision.',
    gradient: 'from-indigo-500 to-violet-500',
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      {/* ─── Navbar ──────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full z-50 bg-[var(--color-bg-primary)]/80 backdrop-blur-xl border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 shadow-glow">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">Finance RAG</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              id="nav-login"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn-gradient text-sm"
              id="nav-register"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero Section ────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-pulse-slow animate-delay-200" />
        <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow animate-delay-400" />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-200 dark:border-brand-800 text-brand-600 dark:text-brand-400 text-sm font-medium mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>Powered by RAG + Gemini AI</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up text-balance">
            Your finances,{' '}
            <span className="gradient-text">understood by AI</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10 animate-slide-up animate-delay-100 text-balance">
            Track spending, upload bank statements, set budgets, and ask your AI assistant anything about your money — with zero hallucinations.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 animate-slide-up animate-delay-200">
            <Link
              to="/register"
              className="btn-gradient inline-flex items-center gap-2 text-lg px-8 py-3"
              id="hero-cta"
            >
              Start for Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-3 rounded-xl text-lg font-semibold border border-[var(--color-border)] hover:border-brand-500 hover:text-brand-600 transition-all duration-300"
              id="hero-signin"
            >
              Sign In
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center justify-center gap-8 mt-12 text-sm text-[var(--color-text-muted)] animate-fade-in animate-delay-300">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-success-500" />
              <span>Bank-level Security</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-warning-500" />
              <span>Real-time Insights</span>
            </div>
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-brand-500" />
              <span>AI-Powered</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Features Grid ───────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[var(--color-bg-secondary)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to{' '}
              <span className="gradient-text">master your money</span>
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              From automatic categorization to AI-powered insights, we've built every feature you need to take control of your financial life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass-card-hover p-6 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Tech Stack Banner ───────────────────────────────────────────── */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-muted)] mb-6">
            Built with Modern Tech
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[var(--color-text-muted)]">
            {['React', 'FastAPI', 'PostgreSQL', 'LangChain', 'FAISS', 'Gemini AI', 'Docker', 'TypeScript'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-sm font-medium hover:border-brand-500 hover:text-brand-600 transition-colors cursor-default"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────────────────────── */}
      <footer className="py-8 px-6 border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm text-[var(--color-text-muted)]">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-brand-500" />
            <span className="font-medium">Finance RAG</span>
          </div>
          <p>© {new Date().getFullYear()} Finance RAG. Built with ❤️ and AI.</p>
        </div>
      </footer>
    </div>
  );
}
