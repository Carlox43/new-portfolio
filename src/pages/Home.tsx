import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { Button } from "../components/ui";
import { ROUTES, SOCIAL_LINKS } from "../utils/constants";

const iconMap = {
  Github,
  Linkedin,
  Mail,
};

export const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center space-y-6"
      >
        <motion.p variants={itemVariants} className="text-lg text-blue-500">
          {t.home.greeting}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
        >
          {"Carlos salazar"}
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-3xl font-semibold opacity-80"
        >
          {t.home.title}
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-lg opacity-70 max-w-2xl mx-auto"
        >
          {t.home.description}
        </motion.p>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 pt-4"
        >
          {SOCIAL_LINKS.map((link) => {
            const Icon = iconMap[link.icon as keyof typeof iconMap];
            return (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition transform shadow-lg"
                aria-label={link.name}
              >
                <Icon size={24} />
              </motion.a>
            );
          })}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          variants={itemVariants}
          className="pt-4 flex justify-center"
        >
          <Button size="lg" onClick={() => navigate(ROUTES.PROJECTS)}>
            {t.home.cta}
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-16"
        >
          {Object.values(t.home.stats).map((stat, i) => (
            <motion.div key={i} variants={itemVariants} className="space-y-2">
              <p className="text-4xl font-bold text-blue-500">{stat.number}</p>
              <p className="text-sm opacity-70">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};
