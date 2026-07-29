import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "../lib/firebase";

interface AuthContextType {
  user: User | { email: string; uid: string } | null;
  loading: boolean;
  logout: () => Promise<void>;
  loginAsMock: (email: string) => void;
  role: "admin" | "investor" | null; // Simulated role for now
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
  loginAsMock: () => {},
  role: null,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | { email: string; uid: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<"admin" | "investor" | null>(null);

  useEffect(() => {
    // Check local storage for mock user first for prototype
    const mockUserStr = localStorage.getItem("tiseza_mock_user");
    if (mockUserStr) {
      try {
        const mockUser = JSON.parse(mockUserStr);
        setUser(mockUser);
        setRole(mockUser.email.includes("admin") || mockUser.email.includes("tiseza") ? "admin" : "investor");
        setLoading(false);
        return;
      } catch (e) {
        console.error("Failed to parse mock user", e);
      }
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      // For prototype, if email contains "admin" or "tiseza", we assign admin role
      if (firebaseUser?.email?.includes("admin") || firebaseUser?.email?.includes("tiseza")) {
        setRole("admin");
      } else if (firebaseUser) {
        setRole("investor");
      } else {
        setRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const loginAsMock = (email: string) => {
    const mockUser = { email, uid: `mock-${Date.now()}` };
    localStorage.setItem("tiseza_mock_user", JSON.stringify(mockUser));
    setUser(mockUser);
    setRole(email.includes("admin") || email.includes("tiseza") ? "admin" : "investor");
  };

  const logout = async () => {
    localStorage.removeItem("tiseza_mock_user");
    try {
      await signOut(auth);
    } catch (e) {
      // Ignore firebase sign out errors if we were mock logged in
    }
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout, loginAsMock, role }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
