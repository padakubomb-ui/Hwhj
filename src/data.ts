import { GameState, CharacterClass, Quest, Habit, BossBattle, Achievement, SkillAttributes } from './types';

export const CLASS_DESCRIPTIONS: Record<CharacterClass, string> = {
  Hacker: 'Synaptic specialists who convert complex logic quests into massive discipline and intelligence gains. Proficient in digital organization.',
  Netrunner: 'Neural network pioneers. Excel at continuous high-frequency learning, web research, and optimizing memory registers (studying & reading).',
  Techie: 'Hardware and systems creators. Convert real-world building, designing, and coding labs into immense intelligence and creativity multipliers.',
  StreetSamurai: 'High-discipline, physical calibrators. Turn intense physical conditioning, gym marathons, and structural routines into strength and social power.',
  BioMedic: 'Bio-hacking experts centered on perfect sleep architecture, hydration integration, and chemical calibration (nutrition and health metrics).'
};

export const CHARACTER_CLASSES: CharacterClass[] = ['Hacker', 'Netrunner', 'Techie', 'StreetSamurai', 'BioMedic'];

export const SKIN_COLORS = ['#0ef0ff', '#a855f7', '#f97316', '#10b981', '#ef4444', '#f59e0b', '#3b82f6'];
export const HAIR_STYLES = ['Neonic Mohawk', 'Synaptic Dreadlocks', 'Chrome Pixie', 'Defraged Buzz', 'Holographic Spikes', 'Cyber-Braid', 'Quantum Pompadour'];
export const HAIR_COLORS = ['#ff007f', '#0ef0ff', '#bc13fe', '#39ff14', '#ffff00', '#ffffff', '#000000'];
export const EYE_COLORS = ['#0ef0ff', '#ff3366', '#39ff14', '#ffdd00', '#ffffff', '#bc13fe'];
export const CLOTHING_STYLES = ['Carbon Fiber Coat', 'Grid-Runner Exo-suit', 'Street Samurai Vest', 'Neon Punk Leather', 'Bio-Mesh Skin-tight', 'Minimal Monolithic Robes'];
export const CYBERWARE = ['Optical HUD V3', 'Neural Command Chip', 'Subdermal Plating', 'Bionic Synapse Relay', 'None (Organic Purist)', 'Thermal Sight MK.2'];

export const INITIAL_HABITS: Habit[] = [
  {
    id: 'h1',
    title: 'Hydration Integration (2L Water)',
    frequency: 'daily',
    category: 'health',
    difficulty: 'Easy',
    streak: 0,
    completedToday: false,
    xpReward: 10,
    goldReward: 5
  },
  {
    id: 'h2',
    title: 'Neural Rest protocol (7-8 hr sleep)',
    frequency: 'daily',
    category: 'health',
    difficulty: 'Medium',
    streak: 0,
    completedToday: false,
    xpReward: 15,
    goldReward: 8
  },
  {
    id: 'h3',
    title: 'Deep Focus Matrix (60-min studying)',
    frequency: 'daily',
    category: 'intelligence',
    difficulty: 'Medium',
    streak: 0,
    completedToday: false,
    xpReward: 20,
    goldReward: 10
  },
  {
    id: 'h4',
    title: 'Physical Calibration (Exercise/Gym)',
    frequency: 'daily',
    category: 'strength',
    difficulty: 'Medium',
    streak: 0,
    completedToday: false,
    xpReward: 25,
    goldReward: 12
  },
  {
    id: 'h5',
    title: 'Synaptic Stimulation (Read 10 pages)',
    frequency: 'daily',
    category: 'intelligence',
    difficulty: 'Easy',
    streak: 0,
    completedToday: false,
    xpReward: 10,
    goldReward: 5
  },
  {
    id: 'h6',
    title: 'Mind Reset (15m Meditation)',
    frequency: 'daily',
    category: 'discipline',
    difficulty: 'Easy',
    streak: 0,
    completedToday: false,
    xpReward: 12,
    goldReward: 6
  }
];

export const INITIAL_QUESTS: Quest[] = [
  // Dailies
  {
    id: 'q1',
    title: 'Clear Inbox & Defrag Workspace',
    description: 'Archive digital folders, organize desk space, and isolate visual noise to start hyper-productivity.',
    type: 'daily',
    difficulty: 'Easy',
    completed: false,
    xpReward: 15,
    goldReward: 10,
    category: 'discipline'
  },
  {
    id: 'q2',
    title: 'Calorie Matrix Loging',
    description: 'Input all nutritional coordinates and bio-data into tracking systems today.',
    type: 'daily',
    difficulty: 'Easy',
    completed: false,
    xpReward: 15,
    goldReward: 10,
    category: 'health'
  },
  // Weeklies
  {
    id: 'q3',
    title: 'Acquire New Tech Schematic',
    description: 'Complete 2 detailed online programming, scientific, or expert-level video tutorials.',
    type: 'weekly',
    difficulty: 'Medium',
    completed: false,
    xpReward: 50,
    goldReward: 30,
    category: 'intelligence'
  },
  {
    id: 'q4',
    title: 'Forge Physical Dominance',
    description: 'Complete 3 heavy compound lifting exercises, sprints, or endurance tests this week.',
    type: 'weekly',
    difficulty: 'Medium',
    completed: false,
    xpReward: 60,
    goldReward: 40,
    category: 'strength'
  },
  {
    id: 'q5',
    title: 'Creative Synapse Synthesis',
    description: 'Draft one technical tutorial, write a blog entry, or build a functional UI mockup.',
    type: 'weekly',
    difficulty: 'Hard',
    completed: false,
    xpReward: 80,
    goldReward: 50,
    category: 'creativity'
  },
  // Monthlies
  {
    id: 'q6',
    title: 'Archive 1 Complete Text',
    description: 'Read an entire fiction or non-fiction manual covering self-realization or deep technology.',
    type: 'monthly',
    difficulty: 'Hard',
    completed: false,
    xpReward: 200,
    goldReward: 120,
    category: 'intelligence'
  },
  {
    id: 'q7',
    title: 'Establish Social Core Relay',
    description: 'Attend 2 live meetups, networking conferences, or set up career consultations with mentors.',
    type: 'monthly',
    difficulty: 'Elite',
    completed: false,
    xpReward: 350,
    goldReward: 200,
    category: 'socialSkills'
  }
];

export const INITIAL_BOSSES: BossBattle[] = [
  {
    id: 'b1',
    name: 'Procrastination Overlord',
    alias: 'The Synaptic Siphon',
    description: 'A creeping, glowing-purple server construct that siphons willpower and feeds on "I will do it tomorrow" excuses.',
    maxHealth: 100,
    health: 100,
    isDefeated: false,
    rewardXp: 180,
    rewardGold: 100,
    avatarClass: 'from-purple-900 via-violet-950 to-pink-900 border-purple-500 shadow-purple-500/50',
    milestones: [
      { id: 'bm1_1', title: 'Power down comms & social nodes for 4 consecutive hours', completed: false, damageValue: 25 },
      { id: 'bm1_2', title: 'Schedule and complete the single most dreaded priority task', completed: false, damageValue: 30 },
      { id: 'bm1_3', title: 'Deploy a custom digital lock script restricting access to distracting URLs', completed: false, damageValue: 20 },
      { id: 'bm1_4', title: 'Conduct an evening bio-retrospective explaining output failures', completed: false, damageValue: 25 }
    ]
  },
  {
    id: 'b2',
    name: 'The Doomscroll Demon',
    alias: 'Siren of the Endless Feed',
    description: 'An aggressive holographic entity consisting of flashing screen feeds, clickbait notifications, and attention-splicing code.',
    maxHealth: 120,
    health: 120,
    isDefeated: false,
    rewardXp: 220,
    rewardGold: 150,
    avatarClass: 'from-blue-950 via-cyan-900 to-indigo-950 border-cyan-500 shadow-cyan-500/50',
    milestones: [
      { id: 'bm2_1', title: 'Uninstall or hide all feed apps from main command deck', completed: false, damageValue: 30 },
      { id: 'bm2_2', title: 'Cap interactive social feeds to exactly 15 minutes today', completed: false, damageValue: 30 },
      { id: 'bm2_3', title: 'Engage in 2 hours of solid analog flow (physical book/sketching)', completed: false, damageValue: 30 },
      { id: 'bm2_4', title: 'Execute "Off-Grid Downtime" starting precisely by 10:00 PM', completed: false, damageValue: 30 }
    ]
  },
  {
    id: 'b3',
    name: 'Sofa Sloth',
    alias: 'The Inertia Core',
    description: 'A massive heavy carbon monstrosity that locks and triggers thermal stagnation, keeping bio-mechanical operations locked to a cushion.',
    maxHealth: 150,
    health: 150,
    isDefeated: false,
    rewardXp: 300,
    rewardGold: 200,
    avatarClass: 'from-orange-950 via-red-950 to-amber-950 border-orange-500 shadow-orange-500/50',
    milestones: [
      { id: 'bm3_1', title: 'Complete a 10,000 Step Recon Mission in nature/city', completed: false, damageValue: 40 },
      { id: 'bm3_2', title: 'Execute full high-intensity anaerobic interval protocol (HIIT)', completed: false, damageValue: 40 },
      { id: 'bm3_3', title: 'Engage in 15 minutes of dynamic sensory skeletal stretching', completed: false, damageValue: 30 },
      { id: 'bm3_4', title: 'Override nutrition protocol: completely avoid refined sugar today', completed: false, damageValue: 40 }
    ]
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'Quantum Synapse Initialized',
    description: 'Complete your first ever Quest inside the Ascend grid.',
    unlocked: false,
    icon: 'Zap',
    pointsReward: 1
  },
  {
    id: 'a2',
    title: 'Biological Synthesizer',
    description: 'Maintain a perfect biological calibration streak of 5 days on any habit.',
    unlocked: false,
    icon: 'Activity',
    pointsReward: 2
  },
  {
    id: 'a3',
    title: 'Core Mainframe Refactoring',
    description: 'Reach Level 5 and earn elite status recognition.',
    unlocked: false,
    icon: 'Cpu',
    pointsReward: 3
  },
  {
    id: 'a4',
    title: 'Tactical Exterminator',
    description: 'Launch damage protocols and completely defeat your first boss battle.',
    unlocked: false,
    icon: 'Flame',
    pointsReward: 3
  },
  {
    id: 'a5',
    title: 'Vast Neural Directory',
    description: 'Level up your Intelligence attribute to Level 8 using points.',
    unlocked: false,
    icon: 'BookOpen',
    pointsReward: 2
  },
  {
    id: 'a6',
    title: 'Cyber Syndicate Overlord',
    description: 'Amass over 500 Gold credits inside the central account vaults.',
    unlocked: false,
    icon: 'Coins',
    pointsReward: 2
  }
];

export const DEFAULT_STATE: GameState = {
  hasCompletedOnboarding: false,
  name: 'V_Runner',
  avatar: {
    classType: 'Netrunner',
    skinColor: '#0ef0ff',
    hairStyle: 'Neonic Mohawk',
    hairColor: '#ff007f',
    eyeColor: '#39ff14',
    clothingStyle: 'Grid-Runner Exo-suit',
    cyberware: 'Optical HUD V3'
  },
  level: 1,
  xp: 0,
  xpNeeded: 100,
  gold: 50,
  skillPoints: 2,
  attributes: {
    strength: 1,
    intelligence: 1,
    discipline: 1,
    creativity: 1,
    health: 1,
    socialSkills: 1
  },
  quests: INITIAL_QUESTS,
  habits: INITIAL_HABITS,
  bosses: INITIAL_BOSSES,
  achievements: INITIAL_ACHIEVEMENTS,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  log: [
    {
      date: new Date().toISOString().split('T')[0],
      xpGained: 0,
      goldGained: 50,
      activity: 'Bios initialized. Security protocols active.'
    }
  ]
};

// Help evaluate XP levels
export function calculateXpForNextLevel(currentLevel: number): number {
  return currentLevel * 100 + (currentLevel - 1) * 50;
}

// Global functions to mutate State and verify level ups / achievement unlocks
export function addXpAndGold(state: GameState, xpGained: number, goldGained: number, logMessage: string): GameState {
  const updatedState = { ...state };
  updatedState.xp += xpGained;
  updatedState.gold += goldGained;
  
  // Format log entry
  const currentDate = new Date().toISOString().split('T')[0];
  updatedState.log = [
    { date: currentDate, xpGained, goldGained, activity: logMessage },
    ...updatedState.log.slice(0, 49) // Limiting to top 50 log records
  ];

  // Level Up logic recursion
  while (updatedState.xp >= updatedState.xpNeeded) {
    updatedState.xp -= updatedState.xpNeeded;
    updatedState.level += 1;
    updatedState.skillPoints += 2; // Gaining 2 points to allocate per level!
    updatedState.xpNeeded = calculateXpForNextLevel(updatedState.level);
    
    // Log level up activity
    updatedState.log = [
      { 
        date: currentDate, 
        xpGained: 0, 
        goldGained: 50, // level bonus!
        activity: `🔴 CRITICAL UPGRADE: Level Up! Advanced to Tier ${updatedState.level}. Received 2 Skill Points & 50 credits!` 
      },
      ...updatedState.log
    ];
    updatedState.gold += 50;
  }

  // Check achievements after state mutations
  updatedState.achievements = updatedState.achievements.map(ach => {
    if (ach.unlocked) return ach;
    
    let shouldUnlock = false;
    
    if (ach.id === 'a1' && updatedState.quests.some(q => q.completed)) {
      shouldUnlock = true;
    } else if (ach.id === 'a2' && updatedState.habits.some(h => h.streak >= 5)) {
      shouldUnlock = true;
    } else if (ach.id === 'a3' && updatedState.level >= 5) {
      shouldUnlock = true;
    } else if (ach.id === 'a4' && updatedState.bosses.some(b => b.isDefeated)) {
      shouldUnlock = true;
    } else if (ach.id === 'a5' && updatedState.attributes.intelligence >= 8) {
      shouldUnlock = true;
    } else if (ach.id === 'a6' && updatedState.gold >= 500) {
      shouldUnlock = true;
    }

    if (shouldUnlock) {
      // Award achievement rewards
      updatedState.skillPoints += ach.pointsReward;
      updatedState.log = [
        {
          date: currentDate,
          xpGained: 0,
          goldGained: 30, // static reward
          activity: `🏆 ACHIEVEMENT UNLOCKED: "${ach.title}". Gained ${ach.pointsReward} Skill Points & 30 credits!`
        },
        ...updatedState.log
      ];
      updatedState.gold += 30;
      return { ...ach, unlocked: true, unlockedAt: new Date().toISOString() };
    }
    return ach;
  });

  return updatedState;
}
