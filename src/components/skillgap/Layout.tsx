import React from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { LayoutDashboard, Compass, Briefcase, FileText, Menu, X, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Roadmap', path: '/roadmap', icon: Compass },
    { name: 'Interview Prep', path: '/interview', icon: Briefcase },
    { name: 'Improve Resume', path: '/improve', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border/40 px-6 py-4 flex items-center justify-between">
        <Link to={'/' as any} className="flex items-center gap-2 group">
          <div className="p-2 bg-primary rounded-lg group-hover:shadow-glow transition-all">
            <Rocket className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gradient">SkillGap AI</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path as any}
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === item.path ? 'text-primary' : 'text-foreground/70'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </Link>
          ))}
        </nav>

        <button 
          className="md:hidden p-2 hover:bg-white/5 rounded-lg"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background md:hidden pt-24 px-6"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path as any}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-4 text-lg font-medium p-4 glass-card"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="py-12 border-t border-border/40 text-center text-foreground/40 text-sm">
        <p>© 2026 SkillGap AI. Built for the future of work.</p>
        <p className="mt-2 italic">Privacy-first • Fully On-device • No tracking</p>
      </footer>
    </div>
  );
}
