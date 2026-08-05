import { useAuth as useAuthOriginal } from "../contexts/AuthContext";
import { useSettings } from "../contexts/SettingsContext";
import { useNotification } from "../contexts/NotificationContext";
import { useOnlineStatus } from "./useOnlineStatus";
import { useFeatureFlags } from "../contexts/FeatureFlagsContext";
import { db } from "../lib/firebase";

export const useAuth = useAuthOriginal;
export { useSettings, useNotification, useOnlineStatus, useFeatureFlags };

export const useRole = () => {
  const { roles, user } = useAuth();
  if (roles.length > 0) {
    return roles.some(r => r.name.toLowerCase() === "investor") ? "investor" : "admin";
  }
  if (user?.email?.includes("investor")) return "investor";
  if (user) return "admin";
  return null;
};

export const usePortal = () => {
  const role = useRole();
  if (role === "investor") return "investor";
  if (role === "admin" || role === "officer") return "internal";
  return null;
};

export const useFirestore = () => {
  // Can be expanded to include generic collection fetching if needed
  return { db };
};

export const useSync = () => {
  // Placeholder for offline sync queue management
  return {
    isSyncing: false,
    pendingItems: 0,
    forceSync: async () => {
      console.log("Mock force sync");
    },
  };
};
