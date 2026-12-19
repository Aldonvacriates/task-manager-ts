import { useCallback, useEffect, useState } from "react";
import {
  useAuth0,
  type LogoutOptions,
  type RedirectLoginOptions,
  type User,
} from "@auth0/auth0-react";

const DEMO_MODE_KEY = "tm_demo_mode";
const DEMO_EVENT = "tm-demo-mode-change";

type OptionalUser = Pick<
  User,
  "sub" | "nickname" | "given_name" | "name" | "picture" | "email"
>;

export type OptionalAuth = {
  isAuthenticated: boolean;
  isLoading: boolean;
  isDemoMode: boolean;
  error?: Error;
  user?: OptionalUser;
  loginWithRedirect: (options?: RedirectLoginOptions) => Promise<void>;
  logout: (options?: LogoutOptions) => void;
  enterDemoMode: () => void;
  exitDemoMode: () => void;
};

export function isAuthConfigured(): boolean {
  const domain = (import.meta.env.VITE_AUTH0_DOMAIN as string | undefined)?.trim();
  const clientId = (import.meta.env.VITE_AUTH0_CLIENT_ID as string | undefined)?.trim();
  return Boolean(domain && clientId);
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
    if (enabled) {
      sessionStorage.setItem(DEMO_MODE_KEY, "1");
    } else {
      sessionStorage.removeItem(DEMO_MODE_KEY);
    }
    window.dispatchEvent(new Event(DEMO_EVENT));
  } catch {
    // Ignore storage failures in restricted browsing contexts
  }
}

export function useOptionalAuth(): OptionalAuth {
  const [isDemoMode, setIsDemoMode] = useState<boolean>(readDemoFlag);

  useEffect(() => {
    const sync = () => setIsDemoMode(readDemoFlag());
    window.addEventListener(DEMO_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(DEMO_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const enterDemoMode = useCallback(() => {
    writeDemoFlag(true);
    setIsDemoMode(true);
  }, []);

  const exitDemoMode = useCallback(() => {
    writeDemoFlag(false);
    setIsDemoMode(false);
  }, []);

  const configuredLogout = (
    import.meta.env.VITE_AUTH0_LOGOUT_URI as string | undefined
  )?.trim();
  const defaultReturnTo = configuredLogout || window.location.origin;

  if (isAuthConfigured()) {
    // isAuthConfigured() is a build-time constant (import.meta.env), so hook order never changes.
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const auth = useAuth0();
    return {
      isAuthenticated: auth.isAuthenticated,
      isLoading: auth.isLoading,
      isDemoMode,
      error: auth.error,
      user: auth.user as OptionalUser | undefined,
      loginWithRedirect: (options) => auth.loginWithRedirect(options),
      logout: (options) => {
        writeDemoFlag(false);
        auth.logout({
          ...options,
          logoutParams: {
            returnTo: defaultReturnTo,
            ...(options?.logoutParams ?? {}),
          },
        });
      },
      enterDemoMode,
      exitDemoMode,
    };
  }

  return {
    isAuthenticated: false,
    isLoading: false,
    isDemoMode: true,
    error: undefined,
    user: undefined,
    loginWithRedirect: async () => {
      throw new Error(
        "Auth0 environment variables are missing. Update .env.local."
      );
    },
    logout: () => undefined,
    enterDemoMode,
    exitDemoMode,
  };
}
