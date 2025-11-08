import React from "react";
import { motion } from "framer-motion";
import { Test } from "./Test";

export default function Hero() {
  return (
    <>
    <Test/>
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden 
                 bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 px-6 py-20"
    >
      {/* ✨ Background Glow Layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(147,197,253,0.4),transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(196,181,253,0.4),transparent_70%)]"></div>

      {/* 🌟 Floating Gradient Orb */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full bg-gradient-to-r from-blue-300 to-purple-300 opacity-30 blur-3xl -translate-x-1/2 -translate-y-1/2"
      ></motion.div>

      {/* 🧑‍💻 Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500">
          Hi, I'm <span className="text-blue-700">Pintu Pollai</span>
        </h1>

        <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
          A passionate <span className="text-purple-600 font-semibold">Frontend Developer</span>  
          who crafts modern, responsive, and delightful web experiences ✨
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <a
            href="#contact"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-md 
                       hover:shadow-lg hover:scale-105 transition-transform duration-300 font-medium"
          >
            Hire Me 💼
          </a>
          <a
            href="#projects"
            className="border-2 border-purple-600 text-purple-700 px-6 py-3 rounded-full hover:bg-purple-600 hover:text-white 
                       transition-all duration-300 font-medium"
          >
            View Projects 🚀
          </a>
        </div>
      </motion.div>
    </section>
    </>
  );
}
