import React from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useProfile } from '../lib/skillgap/useProfile';
import { CheckCircle, AlertCircle, Sparkles, FileText, Share2, Download } from 'lucide-react';

// @ts-ignore
export const Route = createFileRoute('/improve')({
  component: ImprovePage,
});

function ImprovePage() {
  const { profile, loading } = useProfile();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!loading && !profile) {
      navigate({ to: '/analyze' as any });
    }
  }, [profile, loading, navigate]);

  if (loading || !profile) return null;

  const { analysis, resume } = profile;

  const atsChecklist = [
    { title: 'Standard Fonts', status: 'pass', tip: 'Use Arial, Calibri, or Roboto for better readability.' },
    { title: 'Keyword Density', status: analysis.overallScore > 70 ? 'pass' : 'fail', tip: 'Increase mentions of core role-specific skills.' },
    { title: 'Metric-Driven', status: resume.metrics.bulletCount > 15 ? 'pass' : 'fail', tip: 'Use numbers (%, $, #) to quantify your impact.' },
    { title: 'Section Headers', status: 'pass', tip: 'Clearly label Education, Experience, and Skills.' },
    { title: 'Profile Links', status: resume.metrics.hasGitHub && resume.metrics.hasLinkedIn ? 'pass' : 'fail', tip: 'Ensure GitHub and LinkedIn links are clickable.' },
  ];

  return (
    <div className="flex flex-col gap-12 py-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold mb-2">Resume Optimizer</h1>
        <p className="text-foreground/60">Recruiter-grade checklist to make your resume ATS-friendly.</p>
      </div>

      {/* ATS Checklist */}
      <section className="glass-card p-8">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" /> ATS Compatibility Check
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {atsChecklist.map((item, i) => (
            <div key={i} className="p-4 bg-white/5 border border-border/40 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                {item.status === 'pass' ? (
                  <CheckCircle className="w-6 h-6 text-green-500" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-yellow-500" />
                )}
                <div>
                  <h4 className="font-bold text-sm">{item.title}</h4>
                  <p className="text-xs text-foreground/40 mt-0.5">{item.tip}</p>
                </div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${item.status === 'pass' ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'}`}>
                {item.status === 'pass' ? 'Optimized' : 'Needs Work'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* AI Suggestions */}
      <section className="glass-card p-8">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" /> Smart Suggestions
        </h3>
        <div className="flex flex-col gap-6">
          {analysis.improvements.map((imp, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs shrink-0 mt-1">
                {i + 1}
              </div>
              <p className="text-foreground/80 leading-relaxed">{imp}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button className="px-8 py-4 bg-primary text-primary-foreground rounded-xl font-bold flex items-center gap-2 hover:shadow-glow transition-all">
          <Download className="w-5 h-5" /> Download PDF Guide
        </button>
        <button className="px-8 py-4 glass text-foreground rounded-xl font-bold flex items-center gap-2 hover:bg-white/5 transition-all">
          <Share2 className="w-5 h-5" /> Share Report
        </button>
      </div>
    </div>
  );
}
