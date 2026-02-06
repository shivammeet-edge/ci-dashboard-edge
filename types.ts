
export type View = 'dashboard' | 'hiring' | 'results' | 'login' | 'profile' | 'report';
export type UserType = 'guest' | 'partner';

export interface CandidateMetrics {
  dsa: number;
  codingSpeed: number;
  csFundamentals: number;
  communication: number;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  score: number;
  college: string;
  stack: string[];
  project: string;
  availability: string;
  metrics: CandidateMetrics;
  rank: string;
}

export interface Stack {
  name: string;
  available: string;
  avgCtc: string;
  fillTime: string;
}

export interface Competitor {
  name: string;
  hired: string | number;
  speed: string;
}

export interface IndustryMetrics {
  timeToHire: number;
  industryAvg: number;
  selectionRatio: string;
  marketRatio: string;
}

export interface IndustrySector {
  companies: string[];
  metrics: IndustryMetrics;
  competitorA: Competitor;
  competitorB: Competitor;
  stacks: Stack[];
}

export interface IndustryData {
  [key: string]: IndustrySector;
}
