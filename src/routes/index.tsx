import { createFileRoute, Link } from '@tanstack/react-router';
import { Rocket, Shield, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

// @ts-ignore
export const Route = createFileRoute('/')({
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="flex flex-col items-center text-center gap-16 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl flex flex-col gap-6"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium self-center">
          <Rocket className="w-4 h-4" />
          <span>Beta v1.0 • Fully Local</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Bridge the Gap Between <span className="text-gradient">Your Resume</span> and Your <span className="text-gradient">Dream Job</span>
        </h1>
        <p className="text-xl text-foreground/60 leading-relaxed">
          The recruiter-grade career guidance engine that runs entirely in your browser. 
          No servers, no tracking, just results.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
          <Link 
            to={"/analyze" as any} 
            className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:shadow-glow transition-all glow-hover"
          >
            Start Free Analysis
          </Link>
          <button className="px-8 py-4 glass text-foreground rounded-xl font-bold text-lg hover:bg-white/5 transition-all">
            See How it Works
          </button>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {[
          {
            icon: Shield,
            title: "100% Privacy",
            description: "Your resume never leaves your computer. Analysis is done purely in TypeScript in your browser."
          },
          {
            icon: Zap,
            title: "Instant Results",
            description: "Get your score, gap analysis, and 12-week roadmap in less than 100ms."
          },
          {
            icon: Target,
            title: "Actionable Path",
            description: "No vague advice. We give you a daily task-by-task plan to master the skills you're missing."
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="p-8 glass-card flex flex-col items-center gap-4"
          >
            <div className="p-3 bg-primary/20 rounded-xl text-primary">
              <feature.icon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold">{feature.title}</h3>
            <p className="text-foreground/60 leading-relaxed">{feature.description}</p>
          </motion.div>
        ))}
      </div>
      
      {/* Social Proof Placeholder */}
      <div className="mt-12 opacity-50 flex flex-wrap justify-center gap-8 items-center grayscale">
        <span className="text-2xl font-bold italic">Google</span>
        <span className="text-2xl font-bold italic">Amazon</span>
        <span className="text-2xl font-bold italic">Meta</span>
        <span className="text-2xl font-bold italic">Netflix</span>
        <span className="text-2xl font-bold italic">Microsoft</span>
      </div>
    </div>
  );
}
