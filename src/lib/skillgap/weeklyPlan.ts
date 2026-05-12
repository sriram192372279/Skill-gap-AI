export interface Task {
  id: string;
  day: number;
  week: number;
  title: string;
  description: string;
  category: 'Fundamentals' | 'Practice' | 'Exercise' | 'Apply' | 'Deepen' | 'Ship' | 'Review';
}

export function generateWeeklyPlan(phases: { name: string; skills: string[] }[]): Task[] {
  const tasks: Task[] = [];
  const categories: Task['category'][] = ['Fundamentals', 'Practice', 'Exercise', 'Apply', 'Deepen', 'Ship', 'Review'];

  let taskCount = 0;
  
  phases.forEach((phase, phaseIdx) => {
    // Each phase is 4 weeks
    for (let w = 1; w <= 4; w++) {
      const weekNum = phaseIdx * 4 + w;
      
      for (let d = 1; d <= 7; d++) {
        taskCount++;
        const category = categories[d - 1];
        const skill = phase.skills[taskCount % (phase.skills.length || 1)] || 'General Skill';
        
        tasks.push({
          id: `w${weekNum}-d${d}`,
          day: d,
          week: weekNum,
          category,
          title: getTaskTitle(category, skill),
          description: getTaskDescription(category, skill),
        });
      }
    }
  });

  return tasks;
}

function getTaskTitle(category: string, skill: string): string {
  switch (category) {
    case 'Fundamentals': return `Learn ${skill} Basics`;
    case 'Practice': return `${skill} Hands-on Practice`;
    case 'Exercise': return `Mini ${skill} Challenge`;
    case 'Apply': return `Integrate ${skill} into Project`;
    case 'Deepen': return `Advanced ${skill} Concepts`;
    case 'Ship': return `Submit ${skill} Module`;
    case 'Review': return `Weekly ${skill} Review`;
    default: return `Study ${skill}`;
  }
}

function getTaskDescription(category: string, skill: string): string {
  switch (category) {
    case 'Fundamentals': return `Read documentation and watch tutorial videos on ${skill}.`;
    case 'Practice': return `Complete 3 small coding exercises using ${skill} patterns.`;
    case 'Exercise': return `Solve a medium-difficulty problem involving ${skill}.`;
    case 'Apply': return `Add a new feature to your portfolio project using ${skill}.`;
    case 'Deepen': return `Learn about performance optimization and best practices in ${skill}.`;
    case 'Ship': return `Document your progress and push your code to GitHub.`;
    case 'Review': return `Self-assess your understanding and identify areas for improvement.`;
    default: return `Deep dive into ${skill} implementation.`;
  }
}
