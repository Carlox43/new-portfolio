import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useTheme } from "../../hooks/useTheme";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const Card = ({
  children,
  className = "",
  hover = false,
  onClick,
}: CardProps) => {
  const { isDark } = useTheme();

  const baseClasses = `rounded-xl shadow-lg transition-all duration-300 ${
    isDark ? "bg-gray-800" : "bg-white"
  }`;

  const hoverClasses = hover
    ? "hover:shadow-2xl transform hover:scale-105 cursor-pointer"
    : "";

  const Component = hover ? motion.div : "div";

  return (
    <Component
      className={`${baseClasses} ${hoverClasses} ${className}`}
      onClick={onClick}
      {...(hover && {
        whileHover: { y: -5 },
        transition: { duration: 0.2 },
      })}
    >
      {children}
    </Component>
  );
};
