export type ActivityType = "success" | "info" | "warning";

export type WorkoutStatus = "Completed" | "In Review" | "Pending";

export type Profile = {
  name: string;
  role: string;
  email: string;
  location: string;
  bio: string;
  skills: string[];
  education: { degree: string; school: string; year: string }[];
};

export type NotificationSetting = {
  id: string;
  label: string;
  desc: string;
  enabled: boolean;
};

export type Settings = {
  account: {
    fullName: string;
    email: string;
    username: string;
    fitnessLevel: string;
  };
  darkMode: boolean;
  metricUnits: boolean;
  weeklyGoalSessions: number;
  notifications: NotificationSetting[];
};

export type Workout = {
  id: string;
  title: string;
  author: string;
  date: string;
  status: WorkoutStatus;
};

export type FitnessGoal = {
  id: string;
  name: string;
  progress: number;
  status: string;
};

export type RecentActivity = {
  id: string;
  action: string;
  project: string;
  time: string;
  type: ActivityType;
};

export type WeeklyGoalProgress = {
  label: string;
  value: number;
};

export type DashboardStats = {
  workoutsThisWeek: number;
  caloriesBurned: number;
  dailySteps: number;
  activeMinutes: number;
};

export type DashboardData = {
  profile: Profile;
  settings: Settings;
  workouts: Workout[];
  fitnessGoals: FitnessGoal[];
  recentActivities: RecentActivity[];
  weeklyGoals: WeeklyGoalProgress[];
  stats: DashboardStats;
  reportActivities: { id: string; action: string; time: string }[];
};
