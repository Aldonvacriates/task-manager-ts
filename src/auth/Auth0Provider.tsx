import React from "react";
import { Auth0Provider, type AppState } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

type Props = {
  children: React.ReactNode;
};

const domain = (import.meta.env.VITE_AUTH0_DOMAIN as string | undefined)?.trim();
const clientId = (import.meta.env.VITE_AUTH0_CLIENT_ID as string | undefined)?.trim();
const audience = (import.meta.env.VITE_AUTH0_AUDIENCE as string | undefined)?.trim();

function safeReturnPath(target?: string): string {
  if (!target || !target.startsWith("/") || target.startsWith("//")) {
    return "/tasks";
  }
  return target;
}

export const AuthProviderWithNavigate: React.FC<Props> = ({ children }) => {
  const navigate = useNavigate();

  const onRedirectCallback = (appState?: AppState) => {
    navigate(safeReturnPath(appState?.returnTo), { replace: true });
  };

  if (!domain || !clientId) {
    return <>{children}</>;
  }

  const configuredRedirect = (
    import.meta.env.VITE_AUTH0_REDIRECT_URI as string | undefined
  )?.trim();
  const redirectUri = configuredRedirect || `${window.location.origin}/callback`;

  const authorizationParams: Record<string, string> = {
    redirect_uri: redirectUri,
    scope: "openid profile email",
  };

  if (audience) {
    authorizationParams.audience = audience;
  }

  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={authorizationParams}
      onRedirectCallback={onRedirectCallback}
      cacheLocation="localstorage"
    >
      {children}
    </Auth0Provider>
  );
};

export default AuthProviderWithNavigate;
