"use client";

import { Button } from "@repo/ui/button";
import { useLanguage } from "./LanguageProvider";

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    const newLanguage = language === "es" ? "en" : "es";
    setLanguage(newLanguage);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="w-16 px-0 hover:bg-accent/50 font-mono text-sm"
    >
      {language.toUpperCase()}
      <span className="sr-only">{t("common.changeLanguage")}</span>
    </Button>
  );
}
