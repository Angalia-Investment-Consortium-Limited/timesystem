import { useState, useEffect } from "react";
import { disableNetwork, enableNetwork } from "firebase/firestore";
import { db } from "../lib/firebase";

export const useOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [isForcedOffline, setIsForcedOffline] = useState<boolean>(() => {
    return localStorage.getItem("tiseza_forced_offline") === "true";
  });

  useEffect(() => {
    const handleOnline = () => {
      if (!isForcedOffline) {
        setIsOnline(true);
      }
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [isForcedOffline]);

  useEffect(() => {
    const applyNetworkState = async () => {
      try {
        if (isForcedOffline) {
          await disableNetwork(db);
          setIsOnline(false);
        } else {
          await enableNetwork(db);
          setIsOnline(navigator.onLine);
        }
      } catch (error) {
        console.error("Error toggling Firestore network state:", error);
      }
    };

    applyNetworkState();
    localStorage.setItem("tiseza_forced_offline", isForcedOffline.toString());
  }, [isForcedOffline]);

  const toggleForcedOffline = () => {
    setIsForcedOffline((prev) => !prev);
  };

  return {
    isOnline,
    isForcedOffline,
    toggleForcedOffline,
  };
};
