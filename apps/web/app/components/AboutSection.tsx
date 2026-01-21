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
        <div className="max-w-4xl mx-auto space-y-6">
          <p className="text-xl text-foreground leading-relaxed">
            {t("about.description1")}
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {t("about.description2")}
          </p>
        </div>
      </div>
    </section>
  );
}
