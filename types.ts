export enum AppView {
  DASHBOARD = 'DASHBOARD',
  LOGO_GENERATOR = 'LOGO_GENERATOR',
  THUMBNAIL_GENERATOR = 'THUMBNAIL_GENERATOR',
  TIPS_GUIDE = 'TIPS_GUIDE',
  TECH_SUPPORT = 'TECH_SUPPORT'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: number;
}

export interface TechSpec {
  name: string;
  value: string;
}

export interface DesignIdea {
  title: string;
  description: string;
  imagePrompt: string;
}

export interface DashboardStat {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
}