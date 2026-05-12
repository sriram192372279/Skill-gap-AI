import React from 'react';
import { createFileRoute, useNavigate, Link } from '@tanstack/react-router';
import { useProfile } from '../lib/skillgap/useProfile';
import { generateWeeklyPlan } from '../lib/skillgap/weeklyPlan';
import { storage } from '../lib/skillgap/storage';
import { CheckCircle2, Circle, ChevronDown, ChevronUp, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// @ts-ignore
export const Route = createFileRoute('/roadmap')({
  component: RoadmapPage,
});

function RoadmapPage() {
  const { profile, loading } = useProfile();
  const navigate = useNavigate();
  const [expandedWeek, setExpandedWeek] = React.useState<number>(1);
  const [completedTasks, setCompletedTasks] = React.useState<Set<string>>(new Set());
  
  const tasks = React.useMemo(() => {
    if (!profile) return [];
    return generateWeeklyPlan(profile.analysis.roadmapPhases);
  }, [profile]);

  React.useEffect(() => {
    if (!loading && !profile) {
      navigate({ to: '/analyze' as any });
    }
    setCompletedTasks(storage.getProgress());
  }, [profile, loading, navigate]);

  if (loading || !profile) return null;

  const toggleTask = (taskId: string) => {
    const newCompleted = new Set(completedTasks);
    const isCompleted = newCompleted.has(taskId);
    
    if (isCompleted) {
      newCompleted.delete(taskId);
    } else {
      newCompleted.add(taskId);
    }
    
    setCompletedTasks(newCompleted);
    storage.saveProgress(taskId, !isCompleted);
  };

  const progress = Math.round((completedTasks.size / tasks.length) * 100);

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Learning Roadmap</h1>
          <p className="text-foreground/60">A 12-week day-by-day plan to bridge your skill gaps.</p>
        </div>
        <div className="flex flex-col gap-2 w-full md:w-64">
          <div className="flex justify-between text-sm font-bold">
            <span>Overall Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 bg-white/10 rounded-full overflow-hidden border border-border/40">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-primary"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[...Array(12)].map((_, i) => {
          const weekNum = i + 1;
          const weekTasks = tasks.filter(t => t.week === weekNum);
          const weekCompleted = weekTasks.filter(t => completedTasks.has(t.id)).length;
          const isExpanded = expandedWeek === weekNum;

          return (
            <div key={weekNum} className={`glass-card overflow-hidden transition-all ${isExpanded ? 'ring-2 ring-primary/50' : ''}`}>
              <button 
                onClick={() => setExpandedWeek(isExpanded ? 0 : weekNum)}
                className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold">
                    W{weekNum}
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold">Week {weekNum}: {getWeekTheme(weekNum)}</h3>
                    <p className="text-xs text-foreground/40">{weekCompleted} / 7 Tasks Completed</p>
                  </div>
                </div>
                {isExpanded ? <ChevronUp /> : <ChevronDown />}
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-border/40"
                  >
                    <div className="p-6 grid grid-cols-1 gap-3">
                      {weekTasks.map((task) => (
                        <div 
                          key={task.id}
                          onClick={() => toggleTask(task.id)}
                          className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center gap-4 group ${completedTasks.has(task.id) ? 'bg-primary/10 border-primary/30 opacity-60' : 'bg-white/5 border-border/40 hover:border-primary/50'}`}
                        >
                          {completedTasks.has(task.id) ? (
                            <CheckCircle2 className="w-6 h-6 text-primary" />
                          ) : (
                            <Circle className="w-6 h-6 text-foreground/20 group-hover:text-primary/50" />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-white/10 text-foreground/60">
                                Day {task.day} • {task.category}
                              </span>
                            </div>
                            <h4 className={`font-bold ${completedTasks.has(task.id) ? 'line-through' : ''}`}>
                              {task.title}
                            </h4>
                            <p className="text-sm text-foreground/60 mt-1">{task.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {progress === 100 && (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-12 glass shadow-glow text-center flex flex-col items-center gap-6"
        >
          <div className="p-6 bg-primary rounded-full shadow-glow">
            <Trophy className="w-16 h-16 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-bold">Course Completed!</h2>
          <p className="text-foreground/60 max-w-md">
            Congratulations! You've completed the entire 12-week roadmap. You're now ready to tackle interviews at top companies.
          </p>
          <Link to={"/interview" as any} className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold">
            Start Interview Prep
          </Link>
        </motion.div>
      )}
    </div>
  );
}

function getWeekTheme(week: number): string {
  if (week <= 4) return 'Laying the Foundation';
  if (week <= 8) return 'Building Core Competency';
  return 'Mastery & Portfolio Projects';
}
