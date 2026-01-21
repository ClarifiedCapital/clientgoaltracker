
export enum GoalStatus {
  NOT_STARTED = 'Not Started',
  IN_PROGRESS = 'In Progress',
  STUCK = 'Stuck',
  COMPLETED = 'Completed'
}

export enum GoalPriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum GoalCategory {
  HEALTH = 'Health',
  CAREER = 'Career',
  FINANCE = 'Finance',
  PERSONAL = 'Personal',
  SKILLS = 'Skills'
}

export interface Milestone {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface Goal {
  id: string;
  clientId: string;
  title: string;
  description: string;
  category: GoalCategory;
  status: GoalStatus;
  priority: GoalPriority;
  progress: number;
  deadline: string;
  milestones: Milestone[];
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  avatar: string;
  industry: string;
  onboardingDate: string;
  bio: string;
  notes: string;
}
