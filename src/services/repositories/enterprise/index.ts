import { BaseRepository } from "../baseRepository";
import { 
  SystemSettings, 
  Organization, 
  AuditLog, 
  Role, 
  Permission,
  ActivityFeedEntry,
  Integration,
  SystemHealth,
  FeatureFlag,
  PersistentNotification,
  DashboardPreference
} from "../../../types/enterprise";
import { db } from "../../../lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

// Specialized settings repo for a singleton document (global settings)
export class SettingsRepository extends BaseRepository<SystemSettings> {
  constructor() {
    super("settings");
  }

  async getGlobalSettings(): Promise<SystemSettings | null> {
    const docRef = doc(db, this.collectionName, "global");
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as SystemSettings;
    }
    return null;
  }

  async saveGlobalSettings(data: Omit<SystemSettings, "id" | "createdAt" | "updatedAt" | "isDeleted">): Promise<void> {
    const docRef = doc(db, this.collectionName, "global");
    await setDoc(docRef, {
      ...data,
      updatedAt: Date.now(),
      // only set createdAt if it doesn't exist? Actually let's just use setDoc with merge for parts
    }, { merge: true });
  }
}

// Instantiate and export standard repositories
export const settingsRepo = new SettingsRepository();
export const organizationRepo = new BaseRepository<Organization>("organization");
export const auditLogRepo = new BaseRepository<AuditLog>("auditLogs");
export const roleRepo = new BaseRepository<Role>("roles");
export const permissionRepo = new BaseRepository<Permission>("permissions");
export const activityFeedRepo = new BaseRepository<ActivityFeedEntry>("activityFeed");
export const integrationRepo = new BaseRepository<Integration>("integrations");
export const systemHealthRepo = new BaseRepository<SystemHealth>("systemHealth");
export const featureFlagRepo = new BaseRepository<FeatureFlag>("featureFlags");
export const persistentNotificationRepo = new BaseRepository<PersistentNotification>("notifications");
export const dashboardPreferenceRepo = new BaseRepository<DashboardPreference>("dashboardPreferences");
