import type { Translation } from "../types";

export const translations: Record<"es" | "en", Translation> = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre Mí",
      projects: "Proyectos",
      contact: "Contacto",
    },
    home: {
      greeting: "Hola, soy",
      name: "Tu Nombre",
      title: "Desarrollador Full Stack",
      description:
        "Apasionado por crear experiencias web increíbles con código limpio y diseño moderno",
      cta: "Ver Proyectos",
      stats: {
        projects: { number: "10+", label: "Proyectos" },
        experience: { number: "2+", label: "Años Exp." },
        clients: { number: "5+", label: "Clientes" },
      },
    },
    about: {
      title: "Sobre Mí",
      subtitle: "Conoce más sobre mi experiencia y habilidades",
      bio: "Soy un desarrollador full stack con más de 3 años de experiencia creando aplicaciones web modernas y escalables. Me especializo en React, TypeScript y Node.js, con un fuerte enfoque en la experiencia del usuario y el rendimiento.",
      skillsTitle: "Habilidades Técnicas",
      skills: [
        "React & TypeScript",
        "Node.js & Express",
        "Tailwind CSS",
        "MongoDB & PostgreSQL",
        "Git & GitHub",
        "API REST",
      ],
      features: [
        {
          title: "Código Limpio",
          desc: "Escribo código mantenible y escalable siguiendo las mejores prácticas",
        },
        {
          title: "Diseño Moderno",
          desc: "Interfaces atractivas y funcionales con atención al detalle",
        },
        {
          title: "Alto Rendimiento",
          desc: "Optimización constante para la mejor experiencia del usuario",
        },
        {
          title: "Trabajo en Equipo",
          desc: "Colaboración efectiva y comunicación clara",
        },
      ],
    },
    projects: {
      title: "Proyectos",
      subtitle: "Algunos de mis trabajos recientes",
      viewCode: "Ver Código",
      viewDemo: "Ver Demo",
      items: [
        {
          title: "E-commerce Platform",
          desc: "Plataforma de comercio electrónico completa con React y Node.js",
          tags: ["React", "Node.js", "MongoDB"],
        },
        {
          title: "Task Manager",
          desc: "Aplicación de gestión de tareas con autenticación y tiempo real",
          tags: ["TypeScript", "React", "Tailwind"],
        },
        {
          title: "Weather App",
          desc: "Aplicación del clima con API REST y geolocalización",
          tags: ["React", "API", "CSS"],
        },
        {
          title: "Blog Platform",
          desc: "Plataforma de blogs con CMS personalizado y SEO optimizado",
          tags: ["Next.js", "MDX", "Vercel"],
        },
        {
          title: "Chat Application",
          desc: "Chat en tiempo real con WebSockets y autenticación",
          tags: ["Socket.io", "Express", "React"],
        },
        {
          title: "Portfolio Generator",
          desc: "Generador de portafolios personalizable con múltiples temas",
          tags: ["React", "Tailwind", "Vite"],
        },
      ],
    },
    contact: {
      title: "Contacto",
      subtitle: "Hablemos sobre tu próximo proyecto",
      form: {
        name: "Nombre",
        email: "Email",
        message: "Mensaje",
        send: "Enviar Mensaje",
        success: "¡Mensaje enviado con éxito!",
        error: "Por favor completa todos los campos correctamente",
      },
      info: {
        title: "Información de Contacto",
        email: "tu-email@ejemplo.com",
        location: "Buenos Aires, Argentina",
        available: "Disponible para proyectos",
      },
    },
    footer: {
      rights: "Todos los derechos reservados",
      made: "Hecho con",
      by: "por",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact",
    },
    home: {
      greeting: "Hi, I am",
      name: "Your Name",
      title: "Full Stack Developer",
      description:
        "Passionate about creating amazing web experiences with clean code and modern design",
      cta: "View Projects",
      stats: {
        projects: { number: "15+", label: "Projects" },
        experience: { number: "3+", label: "Years Exp." },
        clients: { number: "20+", label: "Clients" },
      },
    },
    about: {
      title: "About Me",
      subtitle: "Learn more about my experience and skills",
      bio: "I am a full stack developer with over 3 years of experience creating modern and scalable web applications. I specialize in React, TypeScript and Node.js, with a strong focus on user experience and performance.",
      skillsTitle: "Technical Skills",
      skills: [
        "React & TypeScript",
        "Node.js & Express",
        "Tailwind CSS",
        "MongoDB & PostgreSQL",
        "Git & GitHub",
        "REST API",
      ],
      features: [
        {
          title: "Clean Code",
          desc: "I write maintainable and scalable code following best practices",
        },
        {
          title: "Modern Design",
          desc: "Attractive and functional interfaces with attention to detail",
        },
        {
          title: "High Performance",
          desc: "Constant optimization for the best user experience",
        },
        {
          title: "Teamwork",
          desc: "Effective collaboration and clear communication",
        },
      ],
    },
    projects: {
      title: "Projects",
      subtitle: "Some of my recent work",
      viewCode: "View Code",
      viewDemo: "View Demo",
      items: [
        {
          title: "E-commerce Platform",
          desc: "Complete e-commerce platform with React and Node.js",
          tags: ["React", "Node.js", "MongoDB"],
        },
        {
          title: "Task Manager",
          desc: "Task management app with authentication and real-time",
          tags: ["TypeScript", "React", "Tailwind"],
        },
        {
          title: "Weather App",
          desc: "Weather app with REST API and geolocation",
          tags: ["React", "API", "CSS"],
        },
        {
          title: "Blog Platform",
          desc: "Blog platform with custom CMS and SEO optimized",
          tags: ["Next.js", "MDX", "Vercel"],
        },
        {
          title: "Chat Application",
          desc: "Real-time chat with WebSockets and authentication",
          tags: ["Socket.io", "Express", "React"],
        },
        {
          title: "Portfolio Generator",
          desc: "Customizable portfolio generator with multiple themes",
          tags: ["React", "Tailwind", "Vite"],
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle: "Let's talk about your next project",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send Message",
        success: "Message sent successfully!",
        error: "Please complete all fields correctly",
      },
      info: {
        title: "Contact Information",
        email: "your-email@example.com",
        location: "Buenos Aires, Argentina",
        available: "Available for projects",
      },
    },
    footer: {
      rights: "All rights reserved",
      made: "Made with",
      by: "by",
    },
  },
};
