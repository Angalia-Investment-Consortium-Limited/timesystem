import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { onAuthStateChanged, signOut, sendPasswordResetEmail, User as FirebaseUser } from "firebase/auth";
import { auth } from "../lib/firebase";
import { UserProfile, Role, Permission } from "../types/identity";
import { userRepository, roleRepository } from "../services/repositories/identityRepository";

interface AuthContextType {
  user: FirebaseUser | { email: string; uid: string } | null;
  userProfile: UserProfile | null;
  roles: Role[];
  permissions: Permission[];
  loading: boolean;
  logout: () => Promise<void>;
  
  // Dev & Auth Enhancements
  switchUser: (email: string, profile: UserProfile, userRoles: Role[]) => void;
  clearSwitchedUser: () => void;
  sendUserInvitation: (email: string) => Promise<void>;
  
  // Derived state for quick checks
  hasPermission: (module: string, action: string) => boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userProfile: null,
  roles: [],
  permissions: [],
  loading: true,
  logout: async () => {},
  switchUser: () => {},
  clearSwitchedUser: () => {},
  sendUserInvitation: async () => {},
  hasPermission: () => false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<FirebaseUser | { email: string; uid: string } | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper to resolve profile and roles
  const resolveIdentity = async (uid: string) => {
    try {
      const profile = await userRepository.getByUid(uid);
      if (profile) {
        setUserProfile(profile);
        const resolvedRoles = await Promise.all(
          profile.roleIds.map(async (roleId) => {
            const r = await roleRepository.getById(roleId);
            return r;
          })
        );
        setRoles(resolvedRoles.filter((r) => r !== null) as Role[]);
      } else {
        setUserProfile(null);
        setRoles([]);
      }
    } catch (e) {
      console.error("Error resolving identity", e);
    }
  };

  useEffect(() => {
    // Check local storage for DEV switched user first
    const switchedUserStr = localStorage.getItem("tiseza_dev_switched_user");
    if (switchedUserStr) {
      try {
        const { email, profile, userRoles } = JSON.parse(switchedUserStr);
        setUser({ email, uid: profile.uid });
        setUserProfile(profile);
        setRoles(userRoles);
        setLoading(false);
        return;
      } catch (e) {
        console.error("Failed to parse switched user", e);
      }
    }

    // Otherwise use real Firebase auth
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await resolveIdentity(firebaseUser.uid);
      } else {
        setUserProfile(null);
        setRoles([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const switchUser = (email: string, profile: UserProfile, userRoles: Role[]) => {
    localStorage.setItem(
      "tiseza_dev_switched_user",
      JSON.stringify({ email, profile, userRoles })
    );
    setUser({ email, uid: profile.uid });
    setUserProfile(profile);
    setRoles(userRoles);
  };

  const clearSwitchedUser = () => {
    localStorage.removeItem("tiseza_dev_switched_user");
    // Reload page to re-trigger onAuthStateChanged naturally
    window.location.reload();
  };

  const logout = async () => {
    localStorage.removeItem("tiseza_dev_switched_user");
    try {
      await signOut(auth);
    } catch (e) {
      console.error("Logout error", e);
    }
    setUser(null);
    setUserProfile(null);
    setRoles([]);
  };

  const sendUserInvitation = async (email: string) => {
    // Send password reset email as invitation
    await sendPasswordResetEmail(auth, email);
  };

  // Compile permissions across all roles
  const permissions = roles.reduce((acc, role) => {
    role.permissions.forEach((perm) => {
      const existing = acc.find((p) => p.module === perm.module);
      if (existing) {
        // Merge actions
        existing.actions = Array.from(new Set([...existing.actions, ...perm.actions]));
      } else {
        acc.push({ ...perm });
      }
    });
    return acc;
  }, [] as Permission[]);

  const hasPermission = useCallback((moduleName: string, actionName: string) => {
    // If DEV role is system admin, maybe shortcut? We'll rely on actual permissions.
    const perm = permissions.find((p) => p.module === moduleName);
    if (!perm) return false;
    return perm.actions.includes(actionName as any);
  }, [permissions]);

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        roles,
        permissions,
        loading,
        logout,
        switchUser,
        clearSwitchedUser,
        sendUserInvitation,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
