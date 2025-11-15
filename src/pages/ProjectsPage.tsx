import { motion } from "framer-motion";
import { Code, Github, ExternalLink } from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { Card } from "../components/ui";

export const ProjectsPage = () => {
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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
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
        <h2 className="text-4xl md:text-5xl font-bold">{t.projects.title}</h2>
        <p className="text-lg opacity-70">{t.projects.subtitle}</p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {t.projects.items.map((project, i) => (
          <motion.div key={i} variants={itemVariants}>
            <Card hover className="overflow-hidden h-full flex flex-col">
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Code size={64} className="text-white opacity-50" />
              </div>

              {/* Project Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="opacity-70 mb-4 flex-1">{project.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 bg-blue-500 bg-opacity-20 text-blue-500 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-2 text-blue-500 hover:underline"
                    onClick={(e) => e.preventDefault()}
                  >
                    <Github size={16} /> {t.projects.viewCode}
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-blue-500 hover:underline"
                    onClick={(e) => e.preventDefault()}
                  >
                    <ExternalLink size={16} /> {t.projects.viewDemo}
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
