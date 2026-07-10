"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CreatorProfile, emptyProfile } from "./types";

const STORAGE_KEY = "create-it:profile";

type ProfileContextValue = {
  profile: CreatorProfile;
  update: (patch: Partial<CreatorProfile>) => void;
  markComplete: (section: string) => void;
  reset: () => void;
  hydrated: boolean;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<CreatorProfile>(emptyProfile);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // One-time hydration from localStorage after mount, needed to avoid an
      // SSR/client markup mismatch (the server can't see localStorage).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setProfile({ ...emptyProfile(), ...JSON.parse(raw) });
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  }, [profile, hydrated]);

  const update = useCallback((patch: Partial<CreatorProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const markComplete = useCallback((section: string) => {
    setProfile((prev) =>
      prev.completedSections.includes(section)
        ? prev
        : { ...prev, completedSections: [...prev.completedSections, section] }
    );
  }, []);

  const reset = useCallback(() => setProfile(emptyProfile()), []);

  const value = useMemo(
    () => ({ profile, update, markComplete, reset, hydrated }),
    [profile, update, markComplete, reset, hydrated]
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within ProfileProvider");
  return ctx;
}
