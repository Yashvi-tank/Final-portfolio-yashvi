import React from "react";
import { useTranslation } from "react-i18next";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const next = i18n.language === "en" ? "fr" : "en";
  const label = i18n.language === "en" ? "EN" : "FR";

  return (
    <button
      onClick={() => i18n.changeLanguage(next)}
      aria-label="Toggle language"
      style={{
        position: "fixed",
        top: "16px",
        right: "16px",
        zIndex: 1000,
        background: "#2b2e4a",
        color: "#8bd3ff",
        border: "1px solid rgba(77,181,255,.4)",
        borderRadius: "12px",
        padding: "6px 10px",
        fontWeight: 600,
        letterSpacing: "0.04em"
      }}
    >
      {label}
    </button>
  );
}
