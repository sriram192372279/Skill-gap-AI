export interface Role {
  id: string;
  name: string;
  description: string;
  skills: {
    name: string;
    weight: number; // 1-5
    keywords: string[];
  }[];
  projects: {
    name: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    description: string;
  }[];
  certifications: string[];
}

export const ROLES: Role[] = [
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    description: 'Interpret data and turn it into information which can offer ways to improve a business.',
    skills: [
      { name: 'SQL', weight: 5, keywords: ['sql', 'mysql', 'postgresql', 'queries', 'database'] },
      { name: 'Python', weight: 4, keywords: ['python', 'pandas', 'numpy', 'matplotlib', 'seaborn'] },
      { name: 'Excel', weight: 4, keywords: ['excel', 'vlookup', 'pivot tables', 'spreadsheets'] },
      { name: 'Tableau/PowerBI', weight: 3, keywords: ['tableau', 'powerbi', 'visualization', 'dashboards'] },
      { name: 'Statistics', weight: 3, keywords: ['statistics', 'hypothesis', 'probability', 'regression'] },
    ],
    projects: [
      { name: 'Sales Dashboard', difficulty: 'Beginner', description: 'Create a visualization of sales data using Excel or Tableau.' },
      { name: 'Customer Segmentation', difficulty: 'Intermediate', description: 'Use Python to cluster customers based on purchasing behavior.' },
      { name: 'Predictive Sales Model', difficulty: 'Advanced', description: 'Build a regression model to predict future sales trends.' },
    ],
    certifications: ['Google Data Analytics', 'Microsoft Certified: Data Analyst Associate'],
  },
  {
    id: 'software-dev',
    name: 'Software Developer',
    description: 'Design, develop, and maintain software systems and applications.',
    skills: [
      { name: 'JavaScript/TypeScript', weight: 5, keywords: ['javascript', 'typescript', 'js', 'ts', 'es6'] },
      { name: 'React/Vue', weight: 4, keywords: ['react', 'vue', 'frontend', 'components', 'hooks'] },
      { name: 'Node.js', weight: 4, keywords: ['node', 'express', 'backend', 'api', 'server'] },
      { name: 'Git', weight: 3, keywords: ['git', 'github', 'version control', 'commits', 'branching'] },
      { name: 'Algorithms', weight: 3, keywords: ['algorithms', 'data structures', 'sorting', 'complexity'] },
    ],
    projects: [
      { name: 'Todo App', difficulty: 'Beginner', description: 'A simple task management app with React.' },
      { name: 'E-commerce Site', difficulty: 'Intermediate', description: 'A full-stack store with cart functionality and auth.' },
      { name: 'Real-time Chat', difficulty: 'Advanced', description: 'A WebSocket based chat application with rooms.' },
    ],
    certifications: ['AWS Certified Developer', 'Meta Front-End Developer'],
  },
  {
    id: 'ai-engineer',
    name: 'AI Engineer',
    description: 'Build and deploy machine learning models and AI systems.',
    skills: [
      { name: 'PyTorch/TensorFlow', weight: 5, keywords: ['pytorch', 'tensorflow', 'keras', 'deep learning'] },
      { name: 'Machine Learning', weight: 5, keywords: ['machine learning', 'scikit-learn', 'models', 'training'] },
      { name: 'Python', weight: 4, keywords: ['python', 'numpy', 'scipy'] },
      { name: 'NLP', weight: 3, keywords: ['nlp', 'transformers', 'bert', 'gpt', 'tokenization'] },
      { name: 'Cloud AI Services', weight: 3, keywords: ['aws sageMaker', 'azure ml', 'vertex ai'] },
    ],
    projects: [
      { name: 'Image Classifier', difficulty: 'Beginner', description: 'Recognize handwritten digits using MNIST.' },
      { name: 'Sentiment Analysis', difficulty: 'Intermediate', description: 'Analyze movie reviews using NLP techniques.' },
      { name: 'LLM Fine-tuning', difficulty: 'Advanced', description: 'Fine-tune a language model for a specific domain task.' },
    ],
    certifications: ['AWS Machine Learning Specialty', 'Google Professional ML Engineer'],
  },
  {
    id: 'cloud-engineer',
    name: 'Cloud Engineer',
    description: 'Design and manage cloud infrastructure and services.',
    skills: [
      { name: 'AWS/Azure/GCP', weight: 5, keywords: ['aws', 'azure', 'gcp', 'cloud', 'infrastructure'] },
      { name: 'Docker/K8s', weight: 4, keywords: ['docker', 'kubernetes', 'containers', 'k8s', 'helm'] },
      { name: 'Terraform', weight: 4, keywords: ['terraform', 'iac', 'ansible', 'pulumi'] },
      { name: 'Networking', weight: 3, keywords: ['vpc', 'subnet', 'dns', 'load balancer', 'cdn'] },
      { name: 'Security', weight: 3, keywords: ['iam', 'kms', 'security groups', 'compliance'] },
    ],
    projects: [
      { name: 'Static Site Hosting', difficulty: 'Beginner', description: 'Host a website on S3 with CloudFront.' },
      { name: 'Auto-scaling App', difficulty: 'Intermediate', description: 'Deploy a containerized app with auto-scaling.' },
      { name: 'Multi-region Infra', difficulty: 'Advanced', description: 'Set up a highly available multi-region architecture using Terraform.' },
    ],
    certifications: ['AWS Solutions Architect', 'Google Cloud Architect'],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity Analyst',
    description: 'Protect organizations from cyber threats and vulnerabilities.',
    skills: [
      { name: 'Network Security', weight: 5, keywords: ['firewalls', 'vpn', 'ids', 'ips', 'wireshark'] },
      { name: 'Penetration Testing', weight: 4, keywords: ['metasploit', 'burp suite', 'nmap', 'kali linux'] },
      { name: 'Security Compliance', weight: 3, keywords: ['iso 27001', 'soc2', 'hipaa', 'gdpr'] },
      { name: 'Incident Response', weight: 4, keywords: ['siem', 'forensics', 'malware analysis'] },
      { name: 'Cryptography', weight: 3, keywords: ['encryption', 'pki', 'ssl', 'tls', 'hashing'] },
    ],
    projects: [
      { name: 'Vulnerability Scan', difficulty: 'Beginner', description: 'Run a Nessus scan on a local network.' },
      { name: 'CTF Challenge', difficulty: 'Intermediate', description: 'Solve a series of capture-the-flag security puzzles.' },
      { name: 'Security Audit', difficulty: 'Advanced', description: 'Perform a full security audit of a web application.' },
    ],
    certifications: ['CompTIA Security+', 'CISSP', 'CEH'],
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    description: 'Use advanced analytics and ML to extract insights from data.',
    skills: [
      { name: 'Python/R', weight: 5, keywords: ['python', 'r programming', 'pandas', 'tidyverse'] },
      { name: 'Machine Learning', weight: 5, keywords: ['ml', 'supervised', 'unsupervised', 'scikit-learn'] },
      { name: 'Data Wrangling', weight: 4, keywords: ['cleaning', 'preprocessing', 'etl', 'feature engineering'] },
      { name: 'Deep Learning', weight: 3, keywords: ['deep learning', 'neural networks', 'keras', 'pytorch'] },
      { name: 'Communication', weight: 3, keywords: ['storytelling', 'presentation', 'business value'] },
    ],
    projects: [
      { name: 'House Price Prediction', difficulty: 'Beginner', description: 'Predict prices using linear regression.' },
      { name: 'Movie Recommendation', difficulty: 'Intermediate', description: 'Build a collaborative filtering recommender.' },
      { name: 'Fraud Detection', difficulty: 'Advanced', description: 'Identify fraudulent transactions using anomaly detection.' },
    ],
    certifications: ['Google Data Science Professional', 'IBM Data Science Professional'],
  },
];
