export interface Company {
  id: string;
  name: string;
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  difficulty: 'Hard' | 'Medium' | 'Easy';
  logo: string;
  skills: string[];
  rounds: {
    name: string;
    duration: string;
    format: string;
    tip: string;
  }[];
  questions: {
    question: string;
    answer: string;
    category: string;
  }[];
}

export const COMPANIES: Company[] = [
  {
    id: 'google',
    name: 'Google',
    tier: 'Tier 1',
    difficulty: 'Hard',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
    skills: ['Data Structures', 'Algorithms', 'System Design', 'Scalability'],
    rounds: [
      { name: 'Online Assessment', duration: '90m', format: 'Coding', tip: 'Focus on LeetCode Medium/Hard.' },
      { name: 'Technical Phone Screen', duration: '45m', format: 'Video Call', tip: 'Explain your thought process clearly.' },
      { name: 'Onsite Interview', duration: '5-6h', format: 'Mixed', tip: 'Prepare for complex algorithmic challenges.' },
    ],
    questions: [
      { category: 'Technical', question: 'How would you find the shortest path in a dynamic graph?', answer: 'Dijkstra or A* depending on the constraints.' },
      { category: 'Behavioral', question: 'Tell me about a time you had a conflict with a teammate.', answer: 'Focus on resolution and professional growth.' },
    ],
  },
  {
    id: 'amazon',
    name: 'Amazon',
    tier: 'Tier 1',
    difficulty: 'Hard',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    skills: ['Leadership Principles', 'System Design', 'Coding', 'Bar Raiser'],
    rounds: [
      { name: 'Online Assessment', duration: '2h', format: 'Coding + LP', tip: 'Leadership Principles are as important as code.' },
      { name: 'Technical Screen', duration: '1h', format: 'Coding', tip: 'Optimize your solution for time and space.' },
      { name: 'Loop Interview', duration: '5h', format: 'LP + Technical', tip: 'Use the STAR method for behavioral questions.' },
    ],
    questions: [
      { category: 'Leadership', question: 'Describe a time you took ownership of a project.', answer: 'Detail the initiative and the positive outcome.' },
      { category: 'Technical', question: 'How would you design a rate limiter?', answer: 'Token bucket or sliding window logs.' },
    ],
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    tier: 'Tier 1',
    difficulty: 'Hard',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
    skills: ['C#/.NET', 'Cloud (Azure)', 'Data Structures', 'OS Concepts'],
    rounds: [
      { name: 'Initial Screening', duration: '30m', format: 'HR/Tech', tip: 'Show enthusiasm for the Microsoft ecosystem.' },
      { name: 'Coding Rounds', duration: '1h each', format: 'Live Coding', tip: 'Focus on clean, maintainable code.' },
      { name: 'Architecture Round', duration: '1h', format: 'System Design', tip: 'Understand microservices and cloud integration.' },
    ],
    questions: [
      { category: 'Technical', question: 'Explain the difference between a process and a thread.', answer: 'Processes have independent memory space; threads share memory.' },
    ],
  },
  {
    id: 'meta',
    name: 'Meta',
    tier: 'Tier 1',
    difficulty: 'Hard',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg',
    skills: ['Product Architecture', 'Coding Speed', 'React/Mobile', 'Scale'],
    rounds: [
      { name: 'Initial Screen', duration: '45m', format: '2 Coding Qs', tip: 'Speed is key. Aim for 2 questions in 40 mins.' },
      { name: 'Onsite Loop', duration: '4h', format: 'Mixed', tip: 'Focus on product-oriented system design.' },
    ],
    questions: [
      { category: 'Technical', question: 'How would you implement a news feed system?', answer: 'Pull vs Push model based on follower counts.' },
    ],
  },
  {
    id: 'apple',
    name: 'Apple',
    tier: 'Tier 1',
    difficulty: 'Hard',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    skills: ['Hardware/Software Integration', 'Low-level Coding', 'Privacy', 'User Experience'],
    rounds: [
      { name: 'Screening Call', duration: '45m', format: 'Technical', tip: 'Demonstrate deep understanding of your stack.' },
      { name: 'Onsite Interview', duration: '6h', format: 'Intensive', tip: 'Expect detailed questions about past projects.' },
    ],
    questions: [
      { category: 'Technical', question: 'How does memory management work in Swift/Objective-C?', answer: 'Automatic Reference Counting (ARC).' },
    ],
  },
  {
    id: 'netflix',
    name: 'Netflix',
    tier: 'Tier 1',
    difficulty: 'Hard',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
    skills: ['Performance Engineering', 'Culture Fit', 'Distributed Systems', 'Java'],
    rounds: [
      { name: 'Culture Screen', duration: '45m', format: 'HR', tip: 'Read the Netflix Culture Memo multiple times.' },
      { name: 'Technical Rounds', duration: '1h each', format: 'Deep Dive', tip: 'Be ready to justify every technical decision.' },
    ],
    questions: [
      { category: 'Culture', question: 'Why should we hire you instead of someone more experienced?', answer: 'Alignment with freedom and responsibility.' },
    ],
  },
  {
    id: 'tcs',
    name: 'TCS',
    tier: 'Tier 2',
    difficulty: 'Medium',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg',
    skills: ['Java/C++', 'Aptitude', 'DBMS', 'SDLC'],
    rounds: [
      { name: 'NQT (National Qualifier Test)', duration: '3h', format: 'Aptitude/Coding', tip: 'Practice quantitative aptitude.' },
      { name: 'Technical Interview', duration: '30m', format: 'Face-to-face', tip: 'Brush up on your final year project.' },
    ],
    questions: [
      { category: 'Technical', question: 'What are the four pillars of OOPs?', answer: 'Abstraction, Encapsulation, Inheritance, Polymorphism.' },
    ],
  },
  {
    id: 'infosys',
    name: 'Infosys',
    tier: 'Tier 2',
    difficulty: 'Medium',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg',
    skills: ['Problem Solving', 'Communication', 'Software Engineering Basics'],
    rounds: [
      { name: 'Online Test', duration: '100m', format: 'MCQ/Coding', tip: 'Focus on logical reasoning.' },
      { name: 'Technical Interview', duration: '30m', format: 'Video Call', tip: 'Be clear with your basics.' },
    ],
    questions: [
      { category: 'Technical', question: 'What is a join in SQL?', answer: 'Combining rows from two or more tables based on a related column.' },
    ],
  },
  {
    id: 'accenture',
    name: 'Accenture',
    tier: 'Tier 2',
    difficulty: 'Medium',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Accenture.svg',
    skills: ['Consulting', 'Tech Trends', 'Project Management', 'Agile'],
    rounds: [
      { name: 'Cognitive & Technical Assessment', duration: '90m', format: 'Online', tip: 'Timed test, maintain speed.' },
      { name: 'Technical Interview', duration: '45m', format: 'Discussion', tip: 'Showcase your adaptability to new technologies.' },
    ],
    questions: [
      { category: 'Technical', question: 'What is Agile methodology?', answer: 'Iterative approach to software development and project management.' },
    ],
  },
  {
    id: 'wipro',
    name: 'Wipro',
    tier: 'Tier 2',
    difficulty: 'Medium',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Wipro_Primary_Logo_Color_RGB.svg',
    skills: ['Coding', 'Aptitude', 'Basic Engineering Subjects'],
    rounds: [
      { name: 'Elite NLTH', duration: '2h', format: 'Online Test', tip: 'Practice basic coding in C/Java/Python.' },
      { name: 'HR/Technical Interview', duration: '30m', format: 'Mixed', tip: 'Be confident and honest.' },
    ],
    questions: [
      { category: 'Technical', question: 'What is the purpose of a constructor?', answer: 'To initialize an object when it is created.' },
    ],
  },
];
