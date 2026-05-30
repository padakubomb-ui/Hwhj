export type CharacterClass = 'Hacker' | 'Netrunner' | 'Techie' | 'StreetSamurai' | 'BioMedic';

export interface AvatarConfig {
  classType: CharacterClass;
  skinColor: string;
  hairStyle: string;
  hairColor: string;
  eyeColor: string;
  clothingStyle: string;
  cyberware: string;
}

export interface SkillAttributes {
  strength: number;      // Exercises, gym, hydration
  intelligence: number;  // Reading, studying, learning coding
  discipline: number;    // Routine tasks, meditation, focus
  creativity: number;    // Writing, designing, music, creating
  health: number;        // Sleep, water, healthy eating
  socialSkills: number;  // Networking, family, community support
}

export type QuestType = 'daily' | 'weekly' | 'monthly';
export type QuestDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Elite';

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: QuestType;
  difficulty: QuestDifficulty;
  completed: boolean;
  xpReward: number;
  goldReward: number;
  completedAt?: string;
  category: keyof SkillAttributes;
}

export interface Habit {
  id: string;
  title: string;
  frequency: 'daily' | 'weekly';
  category: keyof SkillAttributes;
  difficulty: QuestDifficulty;
  streak: number;
  lastCompleted?: string; // Date string
  completedToday: boolean;
  xpReward: number;
  goldReward: number;
}

export interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  damageValue: number;
}

export interface BossBattle {
  id: string;
  name: string;
  alias: string;
  description: string;
  maxHealth: number;
  health: number;
  isDefeated: boolean;
  milestones: Milestone[];
  rewardXp: number;
  rewardGold: number;
  avatarClass: string; // Tailwinds styling / colors for this boss
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  icon: string; // Lucide icon name
  unlockedAt?: string;
  pointsReward: number;
}

export interface CoachMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface GameState {
  hasCompletedOnboarding: boolean;
  name: string;
  avatar: AvatarConfig;
  level: number;
  xp: number;
  xpNeeded: number;
  gold: number;
  skillPoints: number;
  attributes: SkillAttributes;
  quests: Quest[];
  habits: Habit[];
  bosses: BossBattle[];
  achievements: Achievement[];
  streak: number; // Daily streak of doing at least 1 task
  lastActiveDate?: string;
  log: { date: string; xpGained: number; goldGained: number; activity: string }[];
}
