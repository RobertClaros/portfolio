"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { useLanguage } from "./LanguageProvider";
import MotionFade from "./animations/MotionFade";

export default function ContactSection() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Here you would normally send the data to your backend
      console.log("Form submitted:", formData);

      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: "📧",
      title: t("contact.methods.email"),
      value: "robert.claros2009@gmail.com",
      action: "mailto:robert.claros2009@gmail.com",
    },
    {
      icon: "💼",
      title: t("contact.methods.linkedin"),
      value: "linkedin.com/in/robertclaros",
      action: "https://linkedin.com/in/robertclaros",
    },
    {
      icon: "🐙",
      title: t("contact.methods.github"),
      value: "github.com/robertclaros",
      action: "https://github.com/robertclaros",
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "linkedin.com/in/robertclaros",
      action: "https://www.linkedin.com/in/robert-claros-chavez/",
    },
    {
      icon: "🐙",
      title: "GitHub",
      value: "github.com/RobertClaros",
      action: "https://github.com/RobertClaros",
    },
    {
      icon: "🤖",
      title: "AI Assistant",
      value: "Chat with my AI",
      action: "#",
      onClick: () => {
        if (typeof window !== "undefined" && window.n8nChatInstance) {
          window.n8nChatInstance.open();
        }
      },
    },
  ];

  return (
    <section id="contact" className="section-padding bg-gray-900/30">
      <div className="container-max">
        <MotionFade>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              {t("contact.title")}
            </h2>
            <p className="text-lg text-gray-900 max-w-2xl mx-auto">
              {t("contact.description")}
            </p>
          </div>
        </MotionFade>

        <div className="grid lg:grid-cols-2 gap-12">
          <MotionFade delay={0.1}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-white mb-6">
                  {t("contact.subtitle")}
                </h3>
                <p className="text-gray-300 mb-8">{t("contact.description")}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {contactMethods.map((method, index) => (
                  <MotionFade
                    key={`${method.action}-${index}`}
                    delay={0.2 + index * 0.1}
                  >
                    {method.onClick ? (
                      <div onClick={method.onClick} className="block">
                        <Card className="p-4 text-center card-hover cursor-pointer border border-slate-200 dark:border-slate-700">
                          <div className="text-2xl mb-2">{method.icon}</div>
                          <h4 className="font-medium text-white mb-1">
                            {method.title}
                          </h4>
                          <p className="text-sm text-gray-900">
                            {method.value}
                          </p>
                        </Card>
                      </div>
                    ) : (
                      <a
                        href={method.action}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Card className="p-4 text-center card-hover cursor-pointer border border-slate-200 dark:border-slate-700">
                          <div className="text-2xl mb-2">{method.icon}</div>
                          <h4 className="font-medium text-white mb-1">
                            {method.title}
                          </h4>
                          <p className="text-sm text-gray-900">
                            {method.value}
                          </p>
                        </Card>
                      </a>
                    )}
                  </MotionFade>
                ))}
              </div>

              <MotionFade delay={0.6}>
                <Card className="p-6">
                  <h4 className="font-semibold text-white mb-4">
                    {t("contact.responseTime")}
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-900">
                        {t("contact.methods.email")}
                      </span>
                      <span className="text-gray-300">
                        {t("contact.responseTimes.email")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-900">
                        {t("contact.methods.linkedin")}
                      </span>
                      <span className="text-gray-300">
                        {t("contact.responseTimes.linkedin")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-900">
                        {language === "es"
                          ? "Consultas de Proyectos"
                          : "Project Inquiries"}
                      </span>
                      <span className="text-gray-300">
                        {t("contact.responseTimes.projects")}
                      </span>
                    </div>
                  </div>
                </Card>
              </MotionFade>
            </div>
          </MotionFade>

          <MotionFade delay={0.2}>
            <Card className="p-8">
              <h3 className="text-2xl font-semibold text-white mb-6">
                {t("contact.form.title")}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      {t("contact.form.name")} *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder={t("contact.form.namePlaceholder")}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      {t("contact.form.email")} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                      placeholder={t("contact.form.emailPlaceholder")}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    {t("contact.form.subject")} *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder={t("contact.form.subjectPlaceholder")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    {t("contact.form.message")} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-vertical"
                    placeholder={t("contact.form.messagePlaceholder")}
                  />
                </div>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-emerald-600/20 border border-emerald-600/30 rounded-lg"
                  >
                    <p className="text-emerald-400 text-center">
                      ✅ {t("contact.form.sent")}
                    </p>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-600/20 border border-red-600/30 rounded-lg"
                  >
                    <p className="text-red-400 text-center">
                      ❌ {t("contact.form.error")}
                    </p>
                  </motion.div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full"
                  size="lg"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      {t("contact.form.sending")}
                    </span>
                  ) : (
                    t("contact.form.send")
                  )}
                </Button>
              </form>
            </Card>
          </MotionFade>
        </div>
      </div>
    </section>
  );
}
