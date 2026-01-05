"use client";

import { useLanguage } from "./LanguageProvider";

export default function AboutSection() {
  const { t } = useLanguage();
  return (
    <section id="about" className="section-padding">
      <div className="container-max text-center">
        <h2 className="text-4xl font-bold mb-4 gradient-text">
          {t("about.title")}
        </h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          {t("about.subtitle")}
        </p>
      </div>
    </section>
  );
}
