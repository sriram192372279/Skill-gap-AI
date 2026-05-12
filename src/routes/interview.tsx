import React from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { COMPANIES } from '../lib/skillgap/companies';
import { useProfile } from '../lib/skillgap/useProfile';
import { Search, MapPin, Star, Clock, Info, MessageCircle } from 'lucide-react';

// @ts-ignore
export const Route = createFileRoute('/interview')({
  component: InterviewPage,
});

function InterviewPage() {
  const { profile } = useProfile();
  const [selectedCompanyId, setSelectedCompanyId] = React.useState(COMPANIES[0].id);
  const [search, setSearch] = React.useState('');

  const selectedCompany = COMPANIES.find(c => c.id === selectedCompanyId)!;
  
  const filteredCompanies = COMPANIES.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8 py-8 h-[calc(100vh-200px)]">
      <div>
        <h1 className="text-4xl font-bold mb-2">Interview Playbook</h1>
        <p className="text-foreground/60">Preparation guides for top tech companies, tailored to your profile.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 flex-1 min-h-0">
        {/* Sidebar: Company List */}
        <div className="w-full lg:w-80 flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <input 
              type="text" 
              placeholder="Search companies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-border/40 rounded-lg focus:outline-none focus:border-primary transition-all text-sm"
            />
          </div>
          <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-2 custom-scrollbar">
            {filteredCompanies.map((company) => (
              <button
                key={company.id}
                onClick={() => setSelectedCompanyId(company.id)}
                className={`p-4 rounded-xl border transition-all text-left flex items-center gap-4 ${selectedCompanyId === company.id ? 'bg-primary/10 border-primary/40 shadow-glow' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
              >
                <div className="w-10 h-10 bg-white rounded-lg p-2 flex items-center justify-center shrink-0">
                  <img src={company.logo} alt={company.name} className="max-h-full" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{company.name}</h4>
                  <p className="text-[10px] text-foreground/40 uppercase font-bold tracking-wider">{company.tier} • {company.difficulty}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content: Company Details */}
        <div className="flex-1 glass-card overflow-y-auto custom-scrollbar">
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-white rounded-2xl p-4 flex items-center justify-center">
                  <img src={selectedCompany.logo} alt={selectedCompany.name} className="max-h-full" />
                </div>
                <div>
                  <h2 className="text-3xl font-extrabold">{selectedCompany.name}</h2>
                  <div className="flex gap-4 mt-2">
                    <span className="flex items-center gap-1 text-sm text-foreground/60"><Star className="w-4 h-4 text-yellow-500" /> {selectedCompany.difficulty} Difficulty</span>
                    <span className="flex items-center gap-1 text-sm text-foreground/60"><MapPin className="w-4 h-4 text-red-500" /> Global Offices</span>
                  </div>
                </div>
              </div>
              {profile && (
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl text-center">
                  <p className="text-[10px] text-primary font-bold uppercase">Match Score</p>
                  <p className="text-2xl font-black text-primary">{profile.analysis.overallScore}%</p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Interview Rounds */}
              <section>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" /> Interview Process
                </h3>
                <div className="flex flex-col gap-4">
                  {selectedCompany.rounds.map((round, i) => (
                    <div key={i} className="p-4 bg-white/5 border border-border/40 rounded-xl relative">
                      <div className="absolute -left-2 top-4 w-4 h-4 bg-primary rounded-full border-4 border-background" />
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-primary">{round.name}</h4>
                        <span className="text-xs font-bold text-foreground/40 bg-white/5 px-2 py-1 rounded">{round.duration}</span>
                      </div>
                      <p className="text-sm text-foreground/60 mb-2">{round.format}</p>
                      <div className="flex items-start gap-2 text-xs bg-primary/5 p-2 rounded text-primary/80">
                        <Info className="w-3 h-3 mt-0.5 shrink-0" />
                        <span><strong>Pro Tip:</strong> {round.tip}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Top Questions */}
              <section>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" /> Frequently Asked
                </h3>
                <div className="flex flex-col gap-4">
                  {selectedCompany.questions.map((q, i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <div className="p-4 bg-white/5 border-l-4 border-primary rounded-r-xl">
                        <span className="text-[10px] font-bold text-primary uppercase">{q.category}</span>
                        <p className="font-bold text-sm mt-1">{q.question}</p>
                      </div>
                      <div className="p-4 bg-white/5 border-l-4 border-foreground/20 rounded-r-xl opacity-60">
                        <p className="text-sm italic">"{q.answer}"</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                   <h3 className="text-xl font-bold mb-4">Required Skills</h3>
                   <div className="flex flex-wrap gap-2">
                     {selectedCompany.skills.map((skill, i) => (
                       <span key={i} className="px-3 py-1 bg-white/5 border border-border/40 rounded-lg text-xs font-medium">
                         {skill}
                       </span>
                     ))}
                   </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
