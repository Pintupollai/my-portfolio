import React from "react";
import profileImg from "../assets/profile.jpg"; // ✅ Your profile image path

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-rose-100 via-orange-50 to-yellow-100 overflow-hidden"
    >
      {/* 🔆 Background Glow Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,182,193,0.4),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,215,0,0.4),transparent_70%)]" />

      {/* 🌟 Content */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* 🧑‍🎓 Profile Image */}
        <div className="relative flex-shrink-0">
          <div className="w-56 h-56 rounded-full overflow-hidden shadow-2xl border-4 border-white/60 backdrop-blur-lg hover:scale-105 transition-transform duration-300">
            <img
              src={profileImg}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Soft Glow behind Image */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-pink-200 blur-3xl opacity-50"></div>
        </div>

        {/* 📝 About Text */}
        <div className="text-center md:text-left max-w-2xl backdrop-blur-md bg-white/30 rounded-3xl p-8 shadow-lg border border-white/40">
          <h2 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-orange-400">
            About Me
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Hello! I'm <span className="font-semibold text-pink-600">Pintu Pollai</span>, 
            a passionate <span className="font-semibold text-yellow-600">Frontend Developer</span> 
            who loves crafting visually appealing and interactive user experiences.  
            I specialize in building responsive websites using 
            <span className="text-pink-500 font-semibold"> React</span> and 
            <span className="text-orange-500 font-semibold"> Tailwind CSS</span>.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            I enjoy turning creative ideas into functional designs and continuously learning
            new technologies to make every project better than the last. ✨
          </p>

          {/* 👇 Button */}
          <div className="mt-8">
            <a
              href="#projects"
              className="inline-block bg-gradient-to-r from-pink-500 to-yellow-400 text-white px-6 py-3 rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300 font-medium"
            >
              View My Work 🚀
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
