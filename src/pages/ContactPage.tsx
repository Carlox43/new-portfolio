import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Zap } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { useToast } from "../hooks/useToast";
import { Card, Button } from "../components/ui";
import type { ContactForm } from "../types";

export const ContactPage = () => {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    // Validación simple
    if (!form.name || !form.email || !form.message) {
      showToast(t.contact.form.error, "error");
      return;
    }

    // Validación de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      showToast(t.contact.form.error, "error");
      return;
    }

    setIsSubmitting(true);

    // Simular envío
    setTimeout(() => {
      showToast(t.contact.form.success, "success");
      setForm({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4 mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold">{t.contact.title}</h2>
        <p className="text-lg opacity-70">{t.contact.subtitle}</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8">
            <div className="space-y-6">
              <div>
                <label className="block mb-2 font-semibold">
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder={t.contact.form.name}
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  {t.contact.form.email}
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  placeholder={t.contact.form.email}
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">
                  {t.contact.form.message}
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                  placeholder={t.contact.form.message}
                />
              </div>

              <Button
                onClick={handleSubmit}
                isLoading={isSubmitting}
                className="w-full"
              >
                {t.contact.form.send}
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-8 h-full">
            <h3 className="text-2xl font-bold mb-6">{t.contact.info.title}</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="text-blue-500 mt-1" size={24} />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="opacity-70">{t.contact.info.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="text-blue-500 mt-1" size={24} />
                <div>
                  <p className="font-semibold">Location</p>
                  <p className="opacity-70">{t.contact.info.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Zap className="text-blue-500 mt-1" size={24} />
                <div>
                  <p className="font-semibold">Status</p>
                  <p className="opacity-70">{t.contact.info.available}</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
