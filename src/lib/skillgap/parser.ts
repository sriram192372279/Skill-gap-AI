import * as pdfjs from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set worker path for pdfjs
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export interface ResumeSections {
  raw: string;
  skills: string[];
  projects: string[];
  experience: string[];
  education: string[];
  metrics: {
    wordCount: number;
    bulletCount: number;
    hasGitHub: boolean;
    hasLinkedIn: boolean;
  };
}

export async function parseResume(file: File): Promise<ResumeSections> {
  let text = '';

  if (file.type === 'application/pdf') {
    text = await parsePDF(file);
  } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    text = await parseDOCX(file);
  } else {
    text = await file.text();
  }

  return extractSections(text);
}

async function parsePDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map((item: any) => item.str);
    fullText += strings.join(' ') + '\n';
  }

  return fullText;
}

async function parseDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

function extractSections(text: string): ResumeSections {
  const lowerText = text.toLowerCase();
  
  // Basic regex splitting - in a real app this would be more sophisticated
  const sections = {
    skills: extractByKeywords(text, ['skills', 'technologies', 'competencies']),
    projects: extractByKeywords(text, ['projects', 'personal projects', 'portfolio']),
    experience: extractByKeywords(text, ['experience', 'work history', 'employment']),
    education: extractByKeywords(text, ['education', 'academic', 'qualifications']),
  };

  const metrics = {
    wordCount: text.split(/\s+/).length,
    bulletCount: (text.match(/[•\-\*]/g) || []).length,
    hasGitHub: lowerText.includes('github.com'),
    hasLinkedIn: lowerText.includes('linkedin.com/in'),
  };

  return {
    raw: text,
    ...sections,
    metrics,
  };
}

function extractByKeywords(text: string, keywords: string[]): string[] {
  const lines = text.split('\n');
  let found = false;
  const sectionLines: string[] = [];

  for (const line of lines) {
    const isHeader = keywords.some(kw => line.toLowerCase().trim().startsWith(kw));
    if (isHeader) {
      found = true;
      continue;
    }
    
    // If we hit another likely header, stop
    if (found && line.length < 50 && /^[A-Z][A-Za-z\s]+$/.test(line.trim())) {
      // Check if it's a known header of another section
      const otherHeaders = ['experience', 'projects', 'education', 'summary', 'contact', 'links'];
      if (otherHeaders.some(h => line.toLowerCase().includes(h))) {
        break;
      }
    }

    if (found) {
      sectionLines.push(line.trim());
    }
  }

  return sectionLines.filter(l => l.length > 0);
}
