import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { SOCIAL_LINKS } from "../../utils/constants";

const iconMap = {
  Github,
  Linkedin,
  Mail,
};

export const Footer = () => {
  const { isDark } = useTheme();
  const { t } = useLanguage();

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={`border-t mt-20 ${
        isDark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-6">
          {SOCIAL_LINKS.map((link) => {
            const Icon = iconMap[link.icon as keyof typeof iconMap];
            return (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition shadow-lg"
                aria-label={link.name}
              >
                <Icon size={20} />
              </motion.a>
            );
          })}
        </div>

        {/* Copyright */}
        <div className="text-center space-y-2">
          <p className="text-sm opacity-75">
            © {currentYear} {"Carlos Salazar"}. {t.footer.rights}
          </p>
          <p className="text-sm opacity-75">
            {t.footer.made} ❤️ {t.footer.by} {"Carlos Salazar"}
          </p>
        </div>
      </div>
    </footer>
  );
};
