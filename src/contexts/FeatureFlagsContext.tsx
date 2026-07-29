import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type FeatureFlags = {
  monitoring: boolean;
  analytics: boolean;
  reports: boolean;
  gis: boolean;
  notifications: boolean;
  investorPortal: boolean;
  offlineMode: boolean;
  communications: boolean;
  erpIntegration: boolean;
};

const defaultFlags: FeatureFlags = {
  monitoring: false,
  analytics: false,
  reports: false,
  gis: false,
  notifications: false,
  investorPortal: true,
  offlineMode: false,
  communications: false,
  erpIntegration: false,
};

interface FeatureFlagsContextType {
  flags: FeatureFlags;
  setFlag: (key: keyof FeatureFlags, value: boolean) => void;
  resetFlags: () => void;
}

const FeatureFlagsContext = createContext<FeatureFlagsContextType | undefined>(undefined);

export const FeatureFlagsProvider = ({ children }: { children: ReactNode }) => {
  const [flags, setFlags] = useState<FeatureFlags>(() => {
    const saved = localStorage.getItem("tiseza_feature_flags");
    return saved ? { ...defaultFlags, ...JSON.parse(saved) } : defaultFlags;
  });

  useEffect(() => {
    localStorage.setItem("tiseza_feature_flags", JSON.stringify(flags));
  }, [flags]);

  const setFlag = (key: keyof FeatureFlags, value: boolean) => {
    setFlags((prev) => ({ ...prev, [key]: value }));
  };

  const resetFlags = () => {
    setFlags(defaultFlags);
  };

  return (
    <FeatureFlagsContext.Provider value={{ flags, setFlag, resetFlags }}>
      {children}
    </FeatureFlagsContext.Provider>
  );
};

export const useFeatureFlags = () => {
  const context = useContext(FeatureFlagsContext);
  if (context === undefined) {
    throw new Error("useFeatureFlags must be used within a FeatureFlagsProvider");
  }
  return context;
};
