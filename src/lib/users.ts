import type { DashboardData } from "./types";

export type UserId = "lovelyn" | "francine";

export type UserMeta = {
  id: UserId;
  name: string;
  role: string;
};

export const USER_LIST: UserMeta[] = [
  { id: "lovelyn", name: "Lovelyn Marquez", role: "Fitness Enthusiast" },
  { id: "francine", name: "Francine Mae Bocala", role: "Fitness Enthusiast" },
];

export const MULTI_STORAGE_KEY = "fitpulse-multi-user-data";
export const LEGACY_STORAGE_KEY = "fitpulse-dashboard-data";

export type MultiUserStore = {
  activeUserId: UserId;
  users: Record<UserId, DashboardData>;
};

const lovelynData: DashboardData = {
  profile: {
    name: "Lovelyn Marquez",
    role: "Fitness Enthusiast",
    email: "lovelynmarquez@gmail.com",
    location: "Roxas City, Capiz",
    bio: "Dedicated to building strength, endurance, and a healthy lifestyle. Passionate about weight training, running, and mindful recovery. Always chasing the next personal best.",
    skills: [
      "Weight Training",
      "Running",
      "HIIT",
      "Yoga",
      "Meal Planning",
      "Stretching",
      "Cardio",
      "Core Workouts",
    ],
    education: [
      {
        degree: "CPR & First Aid Certified",
        school: "Philippine Red Cross",
        year: "2025",
      },
      {
        degree: "Basic Fitness Coaching Workshop",
        school: "FitPro Academy Philippines",
        year: "2024",
      },
      {
        degree: "Bachelor of Science in Computer Science",
        school: "Filamer Christian University Inc.",
        year: "2026 – Present",
      },
    ],
  },
  settings: {
    account: {
      fullName: "Lovelyn Marquez",
      email: "lovelynmarquez@gmail.com",
      username: "lovelynmarquez",
      fitnessLevel: "Intermediate",
    },
    darkMode: true,
    metricUnits: true,
    weeklyGoalSessions: 5,
    notifications: [
      {
        id: "workout-reminders",
        label: "Workout reminders",
        desc: "Daily nudge to stay on schedule",
        enabled: true,
      },
      {
        id: "goal-milestones",
        label: "Goal milestones",
        desc: "Celebrate when you hit a target",
        enabled: true,
      },
      {
        id: "weekly-report",
        label: "Weekly progress report",
        desc: "Summary every Sunday evening",
        enabled: true,
      },
      {
        id: "rest-day-alerts",
        label: "Rest day alerts",
        desc: "Reminder to take recovery days",
        enabled: false,
      },
    ],
  },
  workouts: [
    {
      id: "WRK-001",
      title: "Upper Body Strength",
      author: "Lovelyn Marquez",
      date: "Jun 22, 2026",
      status: "Completed",
    },
    {
      id: "WRK-002",
      title: "Morning 5K Run",
      author: "Lovelyn Marquez",
      date: "Jun 21, 2026",
      status: "Completed",
    },
    {
      id: "WRK-003",
      title: "HIIT Circuit Training",
      author: "Lovelyn Marquez",
      date: "Jun 20, 2026",
      status: "Completed",
    },
    {
      id: "WRK-004",
      title: "Leg Day — Squats & Lunges",
      author: "Lovelyn Marquez",
      date: "Jun 18, 2026",
      status: "Completed",
    },
    {
      id: "WRK-005",
      title: "Yoga & Recovery Session",
      author: "Lovelyn Marquez",
      date: "Jun 17, 2026",
      status: "In Review",
    },
    {
      id: "WRK-006",
      title: "Swimming — 30 Laps",
      author: "Lovelyn Marquez",
      date: "Jun 15, 2026",
      status: "Pending",
    },
  ],
  fitnessGoals: [
    { id: "goal-1", name: "Lose 3 kg by August", progress: 60, status: "On Track" },
    { id: "goal-2", name: "Run a Half Marathon", progress: 45, status: "In Progress" },
    { id: "goal-3", name: "100 Push-ups Challenge", progress: 72, status: "On Track" },
    { id: "goal-4", name: "Daily 10K Steps Streak", progress: 90, status: "Almost Done" },
  ],
  recentActivities: [
    {
      id: "act-1",
      action: "Completed Upper Body Strength",
      project: "45 min · 320 cal burned",
      time: "2 hours ago",
      type: "success",
    },
    {
      id: "act-2",
      action: "Morning Run — 5K",
      project: "28 min · 285 cal burned",
      time: "5 hours ago",
      type: "info",
    },
    {
      id: "act-3",
      action: "Logged daily water intake",
      project: "2.5L / 3L goal",
      time: "Today",
      type: "warning",
    },
    {
      id: "act-4",
      action: "Yoga & Stretching session",
      project: "30 min · Flexibility",
      time: "Yesterday",
      type: "info",
    },
    {
      id: "act-5",
      action: "Hit weekly step goal!",
      project: "50,000 steps milestone",
      time: "2 days ago",
      type: "success",
    },
  ],
  weeklyGoals: [
    { label: "Workout Sessions", value: 71 },
    { label: "Calorie Target", value: 82 },
    { label: "Step Goal", value: 68 },
    { label: "Hydration", value: 85 },
  ],
  stats: {
    workoutsThisWeek: 5,
    caloriesBurned: 2840,
    dailySteps: 8432,
    activeMinutes: 156,
  },
  reportActivities: [
    { id: "ra-1", action: "New personal best: 5K in 26:14", time: "1 hour ago" },
    { id: "ra-2", action: "Weekly calorie goal achieved", time: "3 hours ago" },
    { id: "ra-3", action: "Rest day reminder scheduled", time: "6 hours ago" },
    { id: "ra-4", action: "Updated weight log: 58 kg", time: "1 day ago" },
  ],
};

const francineData: DashboardData = {
  profile: {
    name: "Francine Mae B. Bocala",
    role: "Fitness Enthusiast",
    email: "bocalafrancine18@gmail.com",
    location: "Roxas City, Capiz",
    bio: "Dedicated to building strength, endurance, and a healthy lifestyle. Passionate about weight training, running, and mindful recovery. Always chasing the next personal best.",
    skills: [
      "Powerlifting",
      "Calisthenics",
      "Crossfit",
      "Marathons",
      "Bodybuilding",
      "Yoga",
      "HYROX",
    ],
    education: [
      {
        degree: "CSCS Certified Strength and Conditioning Specialist",
        school: "NSCA",
        year: "2025",
      },
      {
        degree: "NASM Corrective Exercise Specialist",
        school: "National Academy of Sports Medicine",
        year: "2026",
      },
    ],
  },
  settings: {
    account: {
      fullName: "Francine Mae Bocala",
      email: "bocalafrancine18@gmail.com",
      username: "franzz_bcl",
      fitnessLevel: "Advanced",
    },
    darkMode: false,
    metricUnits: true,
    weeklyGoalSessions: 6,
    notifications: [
      {
        id: "workout-reminders",
        label: "Workout reminders",
        desc: "Daily nudge to stay on schedule",
        enabled: true,
      },
      {
        id: "goal-milestones",
        label: "Goal milestones",
        desc: "Celebrate when you hit a target",
        enabled: false,
      },
      {
        id: "weekly-report",
        label: "Weekly progress report",
        desc: "Summary every Sunday evening",
        enabled: true,
      },
      {
        id: "rest-day-alerts",
        label: "Rest day alerts",
        desc: "Reminder to take recovery days",
        enabled: true,
      },
    ],
  },
  workouts: [
    {
      id: "WRK-001",
      title: "40K Tempo Ride",
      author: "Francine Bocala",
      date: "Jun 23, 2026",
      status: "Completed",
    },
    {
      id: "WRK-002",
      title: "Open Water Swim — 2K",
      author: "Francine Bocala",
      date: "Jun 22, 2026",
      status: "Completed",
    },
    {
      id: "WRK-003",
      title: "Brick: Bike + 5K Run",
      author: "Francine Bocala",
      date: "Jun 20, 2026",
      status: "Completed",
    },
    {
      id: "WRK-004",
      title: "Recovery Spin",
      author: "Francine Bocala",
      date: "Jun 19, 2026",
      status: "Completed",
    },
    {
      id: "WRK-005",
      title: "Long Run — 15K",
      author: "Francine Bocala",
      date: "Jun 17, 2026",
      status: "In Review",
    },
  ],
  fitnessGoals: [
    { id: "goal-1", name: "Sub-2:30 Olympic Triathlon", progress: 55, status: "In Progress" },
    { id: "goal-2", name: "Century Ride (160 km)", progress: 38, status: "On Track" },
    { id: "goal-3", name: "Swim 3K Non-stop", progress: 80, status: "Almost Done" },
  ],
  recentActivities: [
    {
      id: "act-1",
      action: "Completed 40K Tempo Ride",
      project: "95 min · 890 cal burned",
      time: "1 hour ago",
      type: "success",
    },
    {
      id: "act-2",
      action: "Logged sleep score: 82",
      project: "7h 45m recovery",
      time: "This morning",
      type: "info",
    },
    {
      id: "act-3",
      action: "Hydration below target",
      project: "1.8L / 3L goal",
      time: "Today",
      type: "warning",
    },
    {
      id: "act-4",
      action: "New FTP estimate: 268W",
      project: "Cycling benchmark",
      time: "Yesterday",
      type: "success",
    },
  ],
  weeklyGoals: [
    { label: "Workout Sessions", value: 83 },
    { label: "Calorie Target", value: 76 },
    { label: "Step Goal", value: 54 },
    { label: "Hydration", value: 62 },
  ],
  stats: {
    workoutsThisWeek: 6,
    caloriesBurned: 4120,
    dailySteps: 6210,
    activeMinutes: 342,
  },
  reportActivities: [
    { id: "ra-1", action: "PR on 40K ride average speed", time: "2 hours ago" },
    { id: "ra-2", action: "Weekly volume target hit", time: "5 hours ago" },
    { id: "ra-3", action: "Recovery day added to plan", time: "1 day ago" },
  ],
};

export const defaultUsersData: Record<UserId, DashboardData> = {
  lovelyn: lovelynData,
  francine: francineData,
};

export function getDefaultDataForUser(userId: UserId): DashboardData {
  return structuredClone(defaultUsersData[userId]);
}

export function createInitialStore(): MultiUserStore {
  return {
    activeUserId: "lovelyn",
    users: {
      lovelyn: structuredClone(lovelynData),
      francine: structuredClone(francineData),
    },
  };
}

function mergeWithDefaults(stored: Partial<DashboardData>, userId: UserId): DashboardData {
  const defaults = defaultUsersData[userId];
  return {
    ...defaults,
    ...stored,
    profile: { ...defaults.profile, ...stored.profile },
    settings: {
      ...defaults.settings,
      ...stored.settings,
      account: { ...defaults.settings.account, ...stored.settings?.account },
      notifications:
        stored.settings?.notifications ?? defaults.settings.notifications,
    },
    stats: { ...defaults.stats, ...stored.stats },
  };
}

export function loadStoreFromStorage(): MultiUserStore {
  const initial = createInitialStore();

  try {
    const multiRaw = localStorage.getItem(MULTI_STORAGE_KEY);
    if (multiRaw) {
      const parsed = JSON.parse(multiRaw) as Partial<MultiUserStore>;
      return {
        activeUserId: parsed.activeUserId === "francine" ? "francine" : "lovelyn",
        users: {
          lovelyn: mergeWithDefaults(parsed.users?.lovelyn ?? {}, "lovelyn"),
          francine: mergeWithDefaults(parsed.users?.francine ?? {}, "francine"),
        },
      };
    }

    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as Partial<DashboardData>;
      localStorage.removeItem(LEGACY_STORAGE_KEY);
      return {
        activeUserId: "lovelyn",
        users: {
          lovelyn: mergeWithDefaults(legacy, "lovelyn"),
          francine: structuredClone(francineData),
        },
      };
    }
  } catch {
    /* use initial store */
  }

  return initial;
}
