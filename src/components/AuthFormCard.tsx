import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

const authSchema = z.object({
  fullName: z.string().max(80).optional(),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type Props = {
  initialMode?: "signin" | "signup";
};

export const AuthFormCard: React.FC<Props> = ({ initialMode = "signin" }) => {
  const { isConfigured, signIn, signUp, enterDemoMode } = useAuth();
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);

  const isEs = lang === "es";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);
    setNoticeMsg(null);

    const parsed = authSchema.safeParse({ fullName, email, password });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? "Check your credentials.");
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "signin") {
        await signIn(parsed.data.email, parsed.data.password);
        navigate("/tasks", { replace: true });
      } else {
        const result = await signUp(
          parsed.data.email,
          parsed.data.password,
          parsed.data.fullName
        );
        if (result.needsEmailConfirmation) {
          setNoticeMsg(
            isEs
              ? "Cuenta creada. Revisa tu correo electrónico para confirmar tu cuenta y luego inicia sesión."
              : "Account created. Check your inbox to confirm your email address, then sign in."
          );
          setMode("signin");
        } else {
          navigate("/tasks", { replace: true });
        }
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = () => {
    enterDemoMode();
    navigate("/tasks", { replace: true });
  };

  return (
    <div className="kpi-panel">
      <div className="auth-mode-tabs" role="tablist" aria-label="Authentication mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "signin"}
          className={`auth-tab ${mode === "signin" ? "active" : ""}`}
          onClick={() => {
            setMode("signin");
            setErrorMsg(null);
            setNoticeMsg(null);
          }}
        >
          {t.login}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "signup"}
          className={`auth-tab ${mode === "signup" ? "active" : ""}`}
          onClick={() => {
            setMode("signup");
            setErrorMsg(null);
            setNoticeMsg(null);
          }}
        >
          {isEs ? "Crear cuenta" : "Create account"}
        </button>
      </div>

      {!isConfigured && (
        <div className="error-banner" role="status">
          <span>
            {isEs
              ? "Supabase no está configurado localmente. Usa el modo demo o agrega VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY."
              : "Supabase env vars are not set locally. Use Demo Mode or configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY."}
          </span>
        </div>
      )}

      {errorMsg && (
        <div className="error-banner" role="alert">
          <span>{errorMsg}</span>
        </div>
      )}

      {noticeMsg && (
        <div className="notice-banner" role="status">
          <span>{noticeMsg}</span>
        </div>
      )}

      <form className="grid" onSubmit={handleSubmit} noValidate>
        {mode === "signup" && (
          <div className="field">
            <label className="field-label" htmlFor="auth-name">
              {isEs ? "Nombre (opcional)" : "Name (optional)"}
            </label>
            <input
              id="auth-name"
              className="input"
              type="text"
              autoComplete="name"
              placeholder={isEs ? "Tu nombre" : "Your name"}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
        )}

        <div className="field">
          <label className="field-label" htmlFor="auth-email">
            {isEs ? "Correo electrónico" : "Email address"}
          </label>
          <input
            id="auth-email"
            className="input"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="auth-password">
            {isEs ? "Contraseña" : "Password"}
          </label>
          <input
            id="auth-password"
            className="input"
            type="password"
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="grid" style={{ gap: 10, marginTop: 4 }}>
          <button
            className="btn primary lg"
            type="submit"
            disabled={submitting || !isConfigured}
          >
            {submitting
              ? isEs
                ? "Procesando…"
                : "Please wait…"
              : mode === "signin"
                ? t.login
                : isEs
                  ? "Crear cuenta"
                  : "Create account"}
          </button>

          <button className="btn accent-outline lg" type="button" onClick={handleDemo}>
            {t.tryDemo}
          </button>
        </div>
      </form>
    </div>
  );
};
