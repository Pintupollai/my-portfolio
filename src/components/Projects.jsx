import React from "react";
import { FaCode, FaGlobe, FaReact, FaNodeJs, FaPaintBrush, FaMobileAlt } from "react-icons/fa";

const projects = [
  {
    title: "Portfolio Website",
    description: "A modern personal portfolio built with React and Tailwind CSS showcasing my skills and projects.",
    tech: ["React", "TailwindCSS", "Vite"],
    icon: <FaPaintBrush className="text-pink-600 text-5xl mb-4" />,
    link: "#",
  },
  {
    title: "Travel Planner App",
    description: "Plan trips effortlessly with integrated maps, itineraries, and weather forecast API.",
    tech: ["React", "Node.js", "API"],
    icon: <FaGlobe className="text-yellow-500 text-5xl mb-4" />,
    link: "#",
  },
  {
    title: "E-Commerce Dashboard",
    description: "An admin dashboard with real-time analytics and inventory management using MERN stack.",
    tech: ["MongoDB", "Express", "React", "Node"],
    icon: <FaCode className="text-pink-500 text-5xl mb-4" />,
    link: "#",
  },
  {
    title: "Resume Builder App",
    description: "A React-based dynamic resume builder with export-to-PDF functionality and live preview.",
    tech: ["React", "HTML2Canvas", "CSS"],
    icon: <FaReact className="text-indigo-500 text-5xl mb-4" />,
    link: "#",
  },
  {
    title: "Chat Application",
    description: "Real-time chat app with WebSocket, JWT Authentication, and MongoDB integration.",
    tech: ["Node.js", "Socket.io", "React"],
    icon: <FaNodeJs className="text-green-500 text-5xl mb-4" />,
    link: "#",
  },
  {
    title: "Fitness Tracker",
    description: "Track daily workouts, nutrition, and progress with a responsive, clean UI design.",
    tech: ["React", "Chart.js", "TailwindCSS"],
    icon: <FaMobileAlt className="text-rose-500 text-5xl mb-4" />,
    link: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-br from-yellow-50 via-pink-50 to-rose-100 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,192,203,0.4),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,215,0,0.4),transparent_60%)]" />

      <div className="relative z-10 max-w-6xl w-full text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-yellow-500 drop-shadow-lg">
          Featured Projects 💻
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group backdrop-blur-lg bg-white/30 border border-white/40 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-8 w-full max-w-xs text-center"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">{project.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-semibold mb-3 text-gray-800 group-hover:text-pink-600 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">{project.description}</p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap justify-center gap-2 mb-5">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="bg-gradient-to-r from-pink-200 to-yellow-200 text-gray-700 text-xs px-3 py-1 rounded-full shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* View Project */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-white px-5 py-2 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-transform"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
