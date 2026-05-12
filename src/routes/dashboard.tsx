import React from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useProfile } from '../lib/skillgap/useProfile';
import { SkillRadar, CategoryBar } from '../components/skillgap/Charts';
import { TrendingUp, AlertTriangle, Award, CheckCircle2, ArrowRight, Briefcase, ShieldCheck } from 'lucide-react';
import { ROLES } from '../lib/skillgap/roles';

// @ts-ignore
export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
});

function DashboardPage() {
  const { profile, loading } = useProfile();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!loading && !profile) {
      navigate({ to: '/analyze' as any });
    }
  }, [profile, loading, navigate]);

  if (loading || !profile) return null;

  const { analysis, roleId } = profile;
  const role = ROLES.find(r => r.id === roleId)!;

  const radarData = [
    { name: 'Technical', value: analysis.categoryScores.technical },
    { name: 'Comm.', value: analysis.categoryScores.communication },
    { name: 'Projects', value: analysis.categoryScores.projects },
    { name: 'Exp.', value: analysis.categoryScores.experience },
    { name: 'Fit', value: analysis.overallScore },
  ];

  const barData = [
    { name: 'Technical', value: analysis.categoryScores.technical },
    { name: 'Communication', value: analysis.categoryScores.communication },
    { name: 'Projects', value: analysis.categoryScores.projects },
    { name: 'Experience', value: analysis.categoryScores.experience },
  ];

  return (
    <div className="flex flex-col gap-12 py-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-card p-6 flex flex-col gap-2">
          <p className="text-sm text-foreground/60">Overall Fit</p>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-extrabold text-primary">{analysis.overallScore}%</span>
            <TrendingUp className="w-6 h-6 text-primary mb-1" />
          </div>
        </div>
        <div className="glass-card p-6 flex flex-col gap-2">
          <p className="text-sm text-foreground/60">Skills Matched</p>
          <div className="flex items-end gap-2 text-green-500">
            <span className="text-4xl font-extrabold">{analysis.matchedSkills.length}</span>
            <CheckCircle2 className="w-6 h-6 mb-1" />
          </div>
        </div>
        <div className="glass-card p-6 flex flex-col gap-2">
          <p className="text-sm text-foreground/60">Skills to Acquire</p>
          <div className="flex items-end gap-2 text-yellow-500">
            <span className="text-4xl font-extrabold">{analysis.missingSkills.length}</span>
            <AlertTriangle className="w-6 h-6 mb-1" />
          </div>
        </div>
        <div className="glass-card p-6 flex flex-col gap-2">
          <p className="text-sm text-foreground/60">Target Role</p>
          <div className="flex items-end gap-2">
            <span className="text-xl font-extrabold truncate">{role.name}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Radar Chart */}
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" /> Skill Distribution
          </h3>
          <SkillRadar data={radarData} />
        </div>

        {/* Bar Chart */}
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> Category Breakdown
          </h3>
          <CategoryBar data={barData} />
        </div>
      </div>

      {/* Skills Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-6 text-green-500 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> Your Matched Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.matchedSkills.map((skill, i) => (
              <span key={i} className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg text-sm text-green-500">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-6 text-yellow-500 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> Skills to Improve
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.missingSkills.map((skill, i) => (
              <span key={i} className="px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-lg text-sm text-yellow-500">
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Certifications */}
        <div className="glass-card p-8 flex flex-col gap-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" /> Recommended Certifications
          </h3>
          <div className="flex flex-col gap-3">
            {role.certifications.map((cert, i) => (
              <div key={i} className="p-3 bg-white/5 border border-border/40 rounded-xl text-sm font-medium flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary" />
                {cert}
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Projects */}
        <div className="lg:col-span-2 glass-card p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" /> Required Projects
            </h3>
            <Link to={"/roadmap" as any} className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
              Start Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {role.projects.map((project, i) => (
              <div key={i} className="p-4 bg-white/5 border border-border/40 rounded-xl flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">{project.name}</h4>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                    project.difficulty === 'Beginner' ? 'bg-green-500/10 text-green-500' :
                    project.difficulty === 'Intermediate' ? 'bg-blue-500/10 text-blue-500' :
                    'bg-purple-500/10 text-purple-500'
                  }`}>
                    {project.difficulty}
                  </span>
                </div>
                <p className="text-xs text-foreground/60 leading-relaxed">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <Link 
          to={"/roadmap" as any} 
          className="px-12 py-5 bg-primary text-primary-foreground rounded-2xl font-bold text-xl hover:shadow-glow transition-all flex items-center gap-4 group"
        >
          View Your Personalized Roadmap
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

