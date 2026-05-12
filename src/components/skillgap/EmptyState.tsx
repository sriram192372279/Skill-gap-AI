import { Link } from '@tanstack/react-router';
import { FileSearch } from 'lucide-react';

export function EmptyState({ message = "No analysis found. Start by uploading your resume." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-20 glass-card">
      <div className="p-6 bg-white/5 rounded-full">
        <FileSearch className="w-16 h-16 text-foreground/20" />
      </div>
      <div className="text-center">
        <p className="text-xl font-bold">{message}</p>
        <p className="text-foreground/40 mt-2">We need to see your resume to give you a roadmap.</p>
      </div>
      <Link 
        to={"/analyze" as any} 
        className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:shadow-glow transition-all"
      >
        Go to Analysis
      </Link>
    </div>
  );
}
