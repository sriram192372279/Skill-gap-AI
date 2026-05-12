import type { Role } from './roles';
import type { ResumeSections } from './parser';

export interface AnalysisResults {
  overallScore: number;
  categoryScores: {
    technical: number;
    communication: number;
    projects: number;
    experience: number;
  };
  matchedSkills: string[];
  missingSkills: { name: string; weight: number }[];
  badges: string[];
  improvements: string[];
  roadmapPhases: {
    name: string;
    skills: string[];
  }[];
}

export function analyzeGap(resume: ResumeSections, role: Role): AnalysisResults {
  const matchedSkills: string[] = [];
  const missingSkills: { name: string; weight: number }[] = [];
  
  let totalWeight = 0;
  let earnedWeight = 0;

  const rawResume = resume.raw.toLowerCase();

  role.skills.forEach(skill => {
    totalWeight += skill.weight;
    const isMatched = skill.keywords.some(kw => rawResume.includes(kw.toLowerCase()));
    
    if (isMatched) {
      earnedWeight += skill.weight;
      matchedSkills.push(skill.name);
    } else {
      missingSkills.push({ name: skill.name, weight: skill.weight });
    }
  });

  const technicalScore = Math.round((earnedWeight / totalWeight) * 100);
  
  // Communication score based on word count and bullet points (simple heuristic)
  const communicationScore = Math.min(100, Math.round((resume.metrics.bulletCount / 15) * 50 + (resume.metrics.wordCount / 400) * 50));
  
  // Projects score based on project section length and keywords
  const projectsScore = Math.min(100, resume.projects.length * 20 + (resume.metrics.hasGitHub ? 20 : 0));
  
  // Experience score based on experience section length
  const experienceScore = Math.min(100, resume.experience.length * 10);

  const overallScore = Math.round(
    technicalScore * 0.5 + 
    communicationScore * 0.1 + 
    projectsScore * 0.2 + 
    experienceScore * 0.2
  );

  const badges = [];
  if (overallScore > 80) badges.push('🏆 Role-Ready');
  else if (overallScore > 60) badges.push('🚀 Almost There');
  else badges.push('🛠️ Project Builder');

  if (resume.metrics.hasGitHub) badges.push('💻 Open Sourcer');
  if (resume.metrics.bulletCount > 20) badges.push('📝 Detailed');

  const improvements = [];
  if (!resume.metrics.hasGitHub) improvements.push('Add a link to your GitHub profile to showcase your code.');
  if (!resume.metrics.hasLinkedIn) improvements.push('Include your LinkedIn profile for professional networking.');
  if (resume.metrics.bulletCount < 10) improvements.push('Use more bullet points to describe your achievements with metrics.');
  
  missingSkills.forEach(skill => {
    if (skill.weight >= 4) {
      improvements.push(`Critical: You are missing ${skill.name}, which is highly valued for this role.`);
    }
  });

  // Roadmap phases
  const roadmapPhases = [
    {
      name: 'Phase 1: Foundations (Week 1-4)',
      skills: missingSkills.filter(s => s.weight <= 2).map(s => s.name).concat(missingSkills.length === 0 ? ['Advanced Patterns'] : [])
    },
    {
      name: 'Phase 2: Core Proficiency (Week 5-8)',
      skills: missingSkills.filter(s => s.weight === 3 || s.weight === 4).map(s => s.name)
    },
    {
      name: 'Phase 3: Mastery & Projects (Week 9-12)',
      skills: missingSkills.filter(s => s.weight === 5).map(s => s.name).concat(role.projects.map(p => p.name))
    }
  ];

  return {
    overallScore,
    categoryScores: {
      technical: technicalScore,
      communication: communicationScore,
      projects: projectsScore,
      experience: experienceScore,
    },
    matchedSkills,
    missingSkills,
    badges,
    improvements,
    roadmapPhases,
  };
}
