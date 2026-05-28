export interface Candidate {
  id: string;
  name: string;
  resumeText: string;
}

export interface ScreenResult {
  candidateId: string;
  candidateName: string;
  email: string;
  phone: string;
  matchScore: number; // 0-100
  experienceLevel: string; // "Junior", "Intermediate", "Senior"
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  gaps: string[];
  interviewQuestions: string[];
  summary: string;
  decision: "Passed" | "Review" | "Rejected";
}

export interface ScreeningResponse {
  results: ScreenResult[];
}

export interface JobDescriptionPreset {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
}

export interface CandidatePreset {
  id: string;
  name: string;
  resumeText: string;
  summary: string;
}
