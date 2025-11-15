import { motion } from "framer-motion";
import { Code, Palette, Zap, Users } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { Card } from "../components/ui";

const iconMap = {
  0: Code,
  1: Palette,
  2: Zap,
  3: Users,
};

export const AboutPage = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4 mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold">{t.about.title}</h2>
        <p className="text-lg opacity-70">{t.about.subtitle}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-8 mb-12">
          <p className="text-lg leading-relaxed opacity-80">{t.about.bio}</p>
        </Card>
      </motion.div>

      {/* Skills */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold mb-6">{t.about.skillsTitle}</h3>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
        >
          {t.about.skills.map((skill, i) => (
            <motion.div key={i} variants={itemVariants}>
              <Card hover className="p-4 text-center">
                <p className="font-semibold">{skill}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Features */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-6"
      >
        {t.about.features.map((feature, i) => {
          const Icon = iconMap[i as keyof typeof iconMap];
          return (
            <motion.div key={i} variants={itemVariants}>
              <Card hover className="p-6">
                <Icon className="text-blue-500 mb-4" size={32} />
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="opacity-70">{feature.desc}</p>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};
