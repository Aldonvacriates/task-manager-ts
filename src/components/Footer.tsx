import React from "react";
import { useLanguage } from "../context/LanguageContext";

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-brand">
        <img src="/Logo.svg" alt="" width={26} height={26} />
        <div>
          <p>
            {t.footerBuiltPrefix}{" "}
            <a href="https://aldowebsitellc.com" target="_blank" rel="noopener noreferrer">
              Aldo Herrera · Aldo Website LLC
            </a>
          </p>
          <p className="footer-sub">{t.footerStudioTag}</p>
        </div>
      </div>

      <div className="footer-right">
        <div className="footer-links">
          <a href="https://aldowebsitellc.com/proof" target="_blank" rel="noopener noreferrer">
            {t.footerCaseStudies}
          </a>
          <a href="https://aldowebsitellc.com/contact" target="_blank" rel="noopener noreferrer">
            {t.footerContact}
          </a>
          <a
            href="https://github.com/Aldonvacriates/task-manager-ts"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        <p className="footer-meta">{t.footerMeta}</p>
      </div>
    </footer>
  );
};
