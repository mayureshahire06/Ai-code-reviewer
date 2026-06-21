export interface Repository {
  id: string;
  name: string;
  tech: string;
  health: number; // score from 0 to 100
  type: 'frontend' | 'backend' | 'security';
  status: 'clean' | 'degraded' | 'scanning';
  issuesCount: number;
}

export interface ScanIssue {
  id: string;
  filePath: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  issueType: 'security' | 'performance' | 'style';
  originalCode: string;
  fixedCode: string;
  explanation: string;
  line: number;
}

export interface RecentScan {
  id: string;
  repoName: string;
  status: 'clean' | 'issues_found' | 'scanning';
  issuesFound: number;
  time: string;
}

export interface Commit {
  id: string;
  author: string;
  avatar: string;
  message: string;
  time: string;
}

export interface Session {
  user: {
    email: string;
    name?: string;
    provider: 'github' | 'google' | 'email';
    avatarUrl?: string;
    isReal?: boolean;
  };
}

export interface RunScanResponse {
  healthScore: number;
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  issues: ScanIssue[];
}
