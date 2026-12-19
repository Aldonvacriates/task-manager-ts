/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const DEMO_MODE_KEY = "tm_demo_mode";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
};

export type SignUpResult = {
  needsEmailConfirmation: boolean;
};

export interface AuthContextValue {
  isConfigured: boolean;
  isAuthenticated: boolean;
  isLoading: boolean;
  isDemoMode: boolean;
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName?: string) => Promise<SignUpResult>;
  signOut: () => Promise<void>;
  enterDemoMode: () => void;
  exitDemoMode: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function toAuthUser(raw: User | null): AuthUser | null {
  if (!raw) return null;
  const metaName =
    typeof raw.user_metadata?.full_name === "string"
      ? raw.user_metadata.full_name.trim()
      : "";
  const email = raw.email ?? "";
  return {
    id: raw.id,
    email,
    name: metaName || email.split("@")[0] || "User",
    createdAt: raw.created_at,
  };
}

function readDemoFlag(): boolean {
  try {
    return sessionStorage.getItem(DEMO_MODE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeDemoFlag(enabled: boolean): void {
  try {
    if (enabled) sessionStorage.setItem(DEMO_MODE_KEY, "1");
    else sessionStorage.removeItem(DEMO_MODE_KEY);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(configured);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() =>
    configured ? readDemoFlag() : true
  );

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!mounted) return;
        const nextUser = toAuthUser(data.session?.user ?? null);
        setUser(nextUser);
        if (nextUser) {
          writeDemoFlag(false);
          setIsDemoMode(false);
        }
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const nextUser = toAuthUser(session?.user ?? null);
      setUser(nextUser);
      if (nextUser) {
        writeDemoFlag(false);
        setIsDemoMode(false);
      }
      setIsLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      throw new Error("Supabase is not configured in this environment.");
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) throw new Error(error.message);
    writeDemoFlag(false);
    setIsDemoMode(false);
  }, []);

  const signUp = useCallback(
    async (email: string, password: string, fullName?: string): Promise<SignUpResult> => {
      if (!supabase) {
        throw new Error("Supabase is not configured in this environment.");
      }
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/callback`,
          data: fullName?.trim() ? { full_name: fullName.trim() } : undefined,
        },
      });
      if (error) throw new Error(error.message);
      const needsEmailConfirmation = !data.session;
      if (data.session) {
        writeDemoFlag(false);
        setIsDemoMode(false);
      }
      return { needsEmailConfirmation };
    },
    []
  );

  const signOut = useCallback(async () => {
    writeDemoFlag(false);
    setIsDemoMode(false);
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  }, []);

  const enterDemoMode = useCallback(() => {
    writeDemoFlag(true);
    setIsDemoMode(true);
  }, []);

  const exitDemoMode = useCallback(() => {
    writeDemoFlag(false);
    setIsDemoMode(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isConfigured: configured,
      isAuthenticated: Boolean(user),
      isLoading,
      isDemoMode,
      user,
      signIn,
      signUp,
      signOut,
      enterDemoMode,
      exitDemoMode,
    }),
    [configured, user, isLoading, isDemoMode, signIn, signUp, signOut, enterDemoMode, exitDemoMode]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
