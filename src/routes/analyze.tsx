import React from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { Upload, AlertCircle } from 'lucide-react';
import { parseResume } from '../lib/skillgap/parser';
import { analyzeGap } from '../lib/skillgap/analyzer';
import { ROLES } from '../lib/skillgap/roles';
import { useProfile } from '../lib/skillgap/useProfile';

// @ts-ignore
export const Route = createFileRoute('/analyze')({
  component: AnalyzePage,
});

function AnalyzePage() {
  const [step, setStep] = React.useState(1);
  const [file, setFile] = React.useState<File | null>(null);
  const [selectedRoleId, setSelectedRoleId] = React.useState('');
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [isExtracting, setIsExtracting] = React.useState(false);
  const [resumeData, setResumeData] = React.useState<any>(null);
  const [error, setError] = React.useState('');
  const navigate = useNavigate();
  const { updateProfile } = useProfile();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'].includes(selected.type)) {
        setFile(selected);
        setError('');
        setIsExtracting(true);
        try {
          const parsed = await parseResume(selected);
          setResumeData(parsed);
          setStep(2); // Auto-advance to role selection
        } catch (err) {
          setError('Failed to read file. Please try another one.');
        } finally {
          setIsExtracting(false);
        }
      } else {
        setError('Unsupported file format. Please upload PDF, DOCX, or TXT.');
      }
    }
  };

  const handleStartAnalysis = async () => {
    if (!resumeData || !selectedRoleId) return;

    setIsAnalyzing(true);
    try {
      const role = ROLES.find(r => r.id === selectedRoleId)!;
      const analysis = analyzeGap(resumeData, role);

      updateProfile({
        resume: resumeData,
        roleId: selectedRoleId,
        analysis,
        timestamp: Date.now(),
      });

      // Artificial delay for UX "wow" factor
      setTimeout(() => {
        navigate({ to: '/dashboard' as any });
      }, 1500);
    } catch (err) {
      setError('Failed to analyze resume. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 flex flex-col gap-8">
      <div className="text-center mb-4">
        <h1 className="text-4xl font-bold mb-4">SkillGap Analysis</h1>
        <div className="flex items-center justify-center gap-4 text-sm font-medium">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-foreground/40'}`}>
            <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${step >= 1 ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>1</span>
            Upload
          </div>
          <div className="w-8 h-px bg-border" />
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-foreground/40'}`}>
            <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${step >= 2 ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>2</span>
            Target Role
          </div>
          <div className="w-8 h-px bg-border" />
          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-primary' : 'text-foreground/40'}`}>
            <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs ${step >= 3 ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>3</span>
            Analyze
          </div>
        </div>
      </div>

      <div className="glass-card p-8 min-h-[400px] flex flex-col">
        {step === 1 && (
          <div className="flex-1 flex flex-col items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="p-6 bg-primary/10 rounded-full relative">
              <Upload className="w-16 h-16 text-primary" />
              {isExtracting && (
                <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              )}
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">
                {isExtracting ? 'Reading Resume...' : 'Upload Your Resume'}
              </h2>
              <p className="text-foreground/60 max-w-sm">
                {isExtracting 
                  ? 'We are extracting your skills and experience using local AI processing.' 
                  : "We'll extract your skills and experience to find the perfect career path for you."}
              </p>
            </div>
            {!isExtracting && (
              <div className="relative w-full max-w-md h-32 border-2 border-dashed border-border hover:border-primary/50 rounded-2xl transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group">
                <input 
                  type="file" 
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleFileChange}
                  accept=".pdf,.docx,.txt"
                />
                <p className="font-bold text-foreground/40 group-hover:text-primary transition-colors">Click or drag & drop</p>
                <p className="text-xs text-foreground/30">PDF, DOCX, or TXT (Max 5MB)</p>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Choose Your Target Role</h2>
              <button onClick={() => setStep(1)} className="text-sm text-foreground/40 hover:text-primary transition-colors">Change Resume</button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {ROLES.map((role) => (
                <button
                  key={role.id}
                  onClick={() => {
                    setSelectedRoleId(role.id);
                    setStep(3);
                  }}
                  className={`p-6 rounded-2xl border-2 text-left transition-all hover:scale-[1.02] active:scale-[0.98] ${selectedRoleId === role.id ? 'border-primary bg-primary/5 shadow-glow' : 'border-border bg-white/5 hover:border-primary/30'}`}
                >
                  <h4 className="font-bold mb-1">{role.name}</h4>
                  <p className="text-xs text-foreground/60 line-clamp-2">{role.description}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Ready for Analysis</h2>
                <p className="text-sm text-foreground/60">Extracted {resumeData.skills.length} skills from your resume.</p>
              </div>
              <button onClick={() => setStep(2)} className="text-sm text-foreground/40 hover:text-primary transition-colors">Change Role</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-foreground/40">Extracted Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.slice(0, 15).map((skill: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-white/5 border border-border/40 rounded-full text-xs">
                      {skill}
                    </span>
                  ))}
                  {resumeData.skills.length > 15 && <span className="text-xs text-foreground/40">+{resumeData.skills.length - 15} more</span>}
                </div>
              </div>
              
              <div className="p-6 bg-primary/5 rounded-2xl border border-primary/20">
                <h4 className="font-bold mb-2">Analysis Preview</h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Target Role</span>
                    <span className="font-bold text-primary">{ROLES.find(r => r.id === selectedRoleId)?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Resume Name</span>
                    <span className="font-bold truncate max-w-[150px]">{file?.name}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              disabled={isAnalyzing}
              onClick={handleStartAnalysis}
              className={`mt-auto w-full py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-all ${isAnalyzing ? 'bg-white/5 text-foreground/20' : 'bg-primary text-primary-foreground hover:shadow-glow shadow-primary/20 shadow-lg'}`}
            >
              {isAnalyzing ? (
                <>
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating Your Career Roadmap...
                </>
              ) : (
                'Generate Analysis'
              )}
            </button>
          </div>
        )}
      </div>


      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500">
          <AlertCircle className="w-5 h-5" />
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}

