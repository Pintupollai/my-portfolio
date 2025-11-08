import React from "react";
import { FaCode, FaGlobe, FaReact, FaNodeJs, FaPaintBrush, FaMobileAlt } from "react-icons/fa";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A modern personal portfolio built with React and Tailwind CSS showcasing my skills and projects.",
    tech: ["React", "TailwindCSS", "Vite"],
    icon: <FaPaintBrush className="text-blue-500 text-5xl mb-4" />,
  },
  {
    title: "Travel Planner App",
    description:
      "Plan trips effortlessly with integrated maps, itineraries, and weather forecast API.",
    tech: ["React", "Node.js", "API"],
    icon: <FaGlobe className="text-sky-500 text-5xl mb-4" />,
  },
  {
    title: "E-Commerce Dashboard",
    description:
      "An admin dashboard with real-time analytics and inventory management using MERN stack.",
    tech: ["MongoDB", "Express", "React", "Node"],
    icon: <FaCode className="text-cyan-500 text-5xl mb-4" />,
  },
  {
    title: "Resume Builder App",
    description:
      "A React-based dynamic resume builder with export-to-PDF functionality and live preview.",
    tech: ["React", "HTML2Canvas", "CSS"],
    icon: <FaReact className="text-blue-400 text-5xl mb-4" />,
  },
  {
    title: "Chat Application",
    description:
      "Real-time chat app with WebSocket, JWT Authentication, and MongoDB integration.",
    tech: ["Node.js", "Socket.io", "React"],
    icon: <FaNodeJs className="text-green-500 text-5xl mb-4" />,
  },
  {
    title: "Fitness Tracker",
    description:
      "Track daily workouts, nutrition, and progress with a responsive, clean UI design.",
    tech: ["React", "Chart.js", "TailwindCSS"],
    icon: <FaMobileAlt className="text-indigo-400 text-5xl mb-4" />,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 
                 bg-gradient-to-br from-white via-[#f5f8ff] to-[#ebf4ff] text-gray-900 overflow-hidden"
    >
      {/* Soft Background Circles (like Education) */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-6xl w-full text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-12 bg-clip-text text-transparent 
                       bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-400 drop-shadow-lg">
          Featured Projects 💻
        </h2>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group backdrop-blur-md bg-white/70 border border-blue-100 
                         rounded-3xl shadow-md hover:shadow-2xl hover:border-sky-300 
                         hover:-translate-y-2 transition-all duration-300 p-8 w-full max-w-xs text-center"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">{project.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-semibold mb-3 text-gray-800 group-hover:text-sky-600 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4">{project.description}</p>

              {/* Tech Stack Tags */}
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="bg-gradient-to-r from-sky-100 to-blue-50 text-gray-700 text-xs px-3 py-1 
                               rounded-full shadow-sm border border-blue-100"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* View + Code Buttons */}
              <div className="flex justify-center gap-4">
                <a
                  href="https://www.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-sky-400 to-blue-500 text-white px-5 py-2 rounded-full 
                             font-medium hover:shadow-lg hover:scale-105 transition-transform"
                >
                  View
                </a>
                <a
                  href="https://www.flipkart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-cyan-400 to-sky-500 text-white px-5 py-2 rounded-full 
                             font-medium hover:shadow-lg hover:scale-105 transition-transform"
                >
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
