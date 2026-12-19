import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

const Logout: React.FC = () => {
  const { isAuthenticated, signOut } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  return (
    <button
      className="btn ghost"
      type="button"
      onClick={async () => {
        await signOut();
        navigate("/login", { replace: true });
      }}
    >
      {t.logout}
    </button>
  );
};

export default Logout;
