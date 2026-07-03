"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  createInitialStore,
  getDefaultDataForUser,
  loadStoreFromStorage,
  MULTI_STORAGE_KEY,
  USER_LIST,
  type MultiUserStore,
  type UserId,
} from "@/lib/users";
import type {
  DashboardData,
  FitnessGoal,
  NotificationSetting,
  Profile,
  RecentActivity,
  Settings,
  WeeklyGoalProgress,
  Workout,
  WorkoutStatus,
} from "@/lib/types";

type DashboardContextValue = {
  data: DashboardData;
  activeUserId: UserId;
  userList: typeof USER_LIST;
  isLoaded: boolean;
  switchUser: (userId: UserId) => void;
  updateProfile: (profile: Profile) => void;
  updateSettings: (settings: Settings) => void;
  updateAccount: (account: Settings["account"]) => void;
  toggleDarkMode: () => void;
  toggleMetricUnits: () => void;
  setWeeklyGoalSessions: (sessions: number) => void;
  toggleNotification: (id: string) => void;
  addWorkout: (workout: Omit<Workout, "id">) => void;
  updateWorkout: (id: string, workout: Partial<Workout>) => void;
  deleteWorkout: (id: string) => void;
  addFitnessGoal: (goal: Omit<FitnessGoal, "id">) => void;
  updateFitnessGoal: (id: string, goal: Partial<FitnessGoal>) => void;
  deleteFitnessGoal: (id: string) => void;
  updateWeeklyGoal: (label: string, value: number) => void;
  updateStats: (stats: Partial<DashboardData["stats"]>) => void;
  addRecentActivity: (activity: Omit<RecentActivity, "id">) => void;
  resetData: () => void;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

const initialStore = createInitialStore();

function applyTheme(dark: boolean) {
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  localStorage.setItem("theme", dark ? "dark" : "light");
}

function nextWorkoutId(workouts: Workout[]) {
  const nums = workouts
    .map((w) => parseInt(w.id.replace("WRK-", ""), 10))
    .filter((n) => !Number.isNaN(n));
  const next = nums.length ? Math.max(...nums) + 1 : 1;
  return `WRK-${String(next).padStart(3, "0")}`;
}

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState<MultiUserStore>(initialStore);
  const [isLoaded, setIsLoaded] = useState(false);

  const data = store.users[store.activeUserId];

  useEffect(() => {
    const loaded = loadStoreFromStorage();
    setStore(loaded);
    applyTheme(loaded.users[loaded.activeUserId].settings.darkMode);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(MULTI_STORAGE_KEY, JSON.stringify(store));
  }, [store, isLoaded]);

  const updateUserData = useCallback(
    (updater: (prev: DashboardData) => DashboardData) => {
      setStore((prev) => ({
        ...prev,
        users: {
          ...prev.users,
          [prev.activeUserId]: updater(prev.users[prev.activeUserId]),
        },
      }));
    },
    []
  );

  const switchUser = useCallback((userId: UserId) => {
    setStore((prev) => {
      if (!prev.users[userId]) return prev;
      applyTheme(prev.users[userId].settings.darkMode);
      return { ...prev, activeUserId: userId };
    });
  }, []);

  const updateProfile = useCallback(
    (profile: Profile) => {
      updateUserData((prev) => ({
        ...prev,
        profile,
        settings: {
          ...prev.settings,
          account: {
            ...prev.settings.account,
            fullName: profile.name,
            email: profile.email,
          },
        },
      }));
    },
    [updateUserData]
  );

  const updateSettings = useCallback(
    (settings: Settings) => {
      updateUserData((prev) => ({ ...prev, settings }));
      applyTheme(settings.darkMode);
    },
    [updateUserData]
  );

  const updateAccount = useCallback(
    (account: Settings["account"]) => {
      updateUserData((prev) => ({
        ...prev,
        settings: { ...prev.settings, account },
        profile: {
          ...prev.profile,
          name: account.fullName,
          email: account.email,
        },
      }));
    },
    [updateUserData]
  );

  const toggleDarkMode = useCallback(() => {
    updateUserData((prev) => {
      const darkMode = !prev.settings.darkMode;
      applyTheme(darkMode);
      return {
        ...prev,
        settings: { ...prev.settings, darkMode },
      };
    });
  }, [updateUserData]);

  const toggleMetricUnits = useCallback(() => {
    updateUserData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        metricUnits: !prev.settings.metricUnits,
      },
    }));
  }, [updateUserData]);

  const setWeeklyGoalSessions = useCallback(
    (sessions: number) => {
      updateUserData((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          weeklyGoalSessions: Math.max(1, Math.min(14, sessions)),
        },
      }));
    },
    [updateUserData]
  );

  const toggleNotification = useCallback(
    (id: string) => {
      updateUserData((prev) => ({
        ...prev,
        settings: {
          ...prev.settings,
          notifications: prev.settings.notifications.map((n) =>
            n.id === id ? { ...n, enabled: !n.enabled } : n
          ),
        },
      }));
    },
    [updateUserData]
  );

  const addWorkout = useCallback(
    (workout: Omit<Workout, "id">) => {
      updateUserData((prev) => {
        const id = nextWorkoutId(prev.workouts);
        return { ...prev, workouts: [...prev.workouts, { ...workout, id }] };
      });
    },
    [updateUserData]
  );

  const updateWorkout = useCallback(
    (id: string, workout: Partial<Workout>) => {
      updateUserData((prev) => ({
        ...prev,
        workouts: prev.workouts.map((w) => (w.id === id ? { ...w, ...workout } : w)),
      }));
    },
    [updateUserData]
  );

  const deleteWorkout = useCallback(
    (id: string) => {
      updateUserData((prev) => ({
        ...prev,
        workouts: prev.workouts.filter((w) => w.id !== id),
      }));
    },
    [updateUserData]
  );

  const addFitnessGoal = useCallback(
    (goal: Omit<FitnessGoal, "id">) => {
      updateUserData((prev) => ({
        ...prev,
        fitnessGoals: [
          ...prev.fitnessGoals,
          { ...goal, id: `goal-${Date.now()}` },
        ],
      }));
    },
    [updateUserData]
  );

  const updateFitnessGoal = useCallback(
    (id: string, goal: Partial<FitnessGoal>) => {
      updateUserData((prev) => ({
        ...prev,
        fitnessGoals: prev.fitnessGoals.map((g) =>
          g.id === id ? { ...g, ...goal } : g
        ),
      }));
    },
    [updateUserData]
  );

  const deleteFitnessGoal = useCallback(
    (id: string) => {
      updateUserData((prev) => ({
        ...prev,
        fitnessGoals: prev.fitnessGoals.filter((g) => g.id !== id),
      }));
    },
    [updateUserData]
  );

  const updateWeeklyGoal = useCallback(
    (label: string, value: number) => {
      updateUserData((prev) => ({
        ...prev,
        weeklyGoals: prev.weeklyGoals.map((g) =>
          g.label === label ? { ...g, value: Math.max(0, Math.min(100, value)) } : g
        ),
      }));
    },
    [updateUserData]
  );

  const updateStats = useCallback(
    (stats: Partial<DashboardData["stats"]>) => {
      updateUserData((prev) => ({
        ...prev,
        stats: { ...prev.stats, ...stats },
      }));
    },
    [updateUserData]
  );

  const addRecentActivity = useCallback(
    (activity: Omit<RecentActivity, "id">) => {
      updateUserData((prev) => ({
        ...prev,
        recentActivities: [
          { ...activity, id: `act-${Date.now()}` },
          ...prev.recentActivities,
        ].slice(0, 10),
      }));
    },
    [updateUserData]
  );

  const resetData = useCallback(() => {
    setStore((prev) => {
      const resetUser = getDefaultDataForUser(prev.activeUserId);
      applyTheme(resetUser.settings.darkMode);
      return {
        ...prev,
        users: {
          ...prev.users,
          [prev.activeUserId]: resetUser,
        },
      };
    });
  }, []);

  const value = useMemo(
    () => ({
      data,
      activeUserId: store.activeUserId,
      userList: USER_LIST,
      isLoaded,
      switchUser,
      updateProfile,
      updateSettings,
      updateAccount,
      toggleDarkMode,
      toggleMetricUnits,
      setWeeklyGoalSessions,
      toggleNotification,
      addWorkout,
      updateWorkout,
      deleteWorkout,
      addFitnessGoal,
      updateFitnessGoal,
      deleteFitnessGoal,
      updateWeeklyGoal,
      updateStats,
      addRecentActivity,
      resetData,
    }),
    [
      data,
      store.activeUserId,
      isLoaded,
      switchUser,
      updateProfile,
      updateSettings,
      updateAccount,
      toggleDarkMode,
      toggleMetricUnits,
      setWeeklyGoalSessions,
      toggleNotification,
      addWorkout,
      updateWorkout,
      deleteWorkout,
      addFitnessGoal,
      updateFitnessGoal,
      deleteFitnessGoal,
      updateWeeklyGoal,
      updateStats,
      addRecentActivity,
      resetData,
    ]
  );

  return (
    <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard must be used within DashboardProvider");
  }
  return ctx;
}

export type { WorkoutStatus, NotificationSetting, WeeklyGoalProgress, UserId };
