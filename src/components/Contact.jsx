import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
  FaBriefcase,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-gradient-to-br from-pink-100 via-rose-50 to-yellow-100 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,192,203,0.4),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,215,0,0.4),transparent_60%)]" />

      <div className="relative z-10 max-w-5xl w-full text-center">
        {/* Heading */}
        <h2 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-yellow-500 mb-10 drop-shadow-lg">
          Let’s Connect 💬
        </h2>
        <p className="text-gray-600 text-lg mb-16">
          I’d love to hear from you! Whether you have a question, want to collaborate,
          or just say hello — feel free to reach out.
        </p>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/pintu-pollai-" 
            target="_blank"
            rel="noopener noreferrer"
            className="group backdrop-blur-md bg-white/30 border border-white/40 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8 w-full max-w-xs flex flex-col items-center"
          >
            <FaLinkedin className="text-pink-600 text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-lg text-gray-800">LinkedIn</h3>
            <p className="text-sm text-gray-600">linkedin.com/in/pintu-pollai-</p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group backdrop-blur-md bg-white/30 border border-white/40 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8 w-full max-w-xs flex flex-col items-center"
          >
            <FaGithub className="text-pink-600 text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-lg text-gray-800">GitHub</h3>
            <p className="text-sm text-gray-600">github.com/pintupollai</p>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group backdrop-blur-md bg-white/30 border border-white/40 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8 w-full max-w-xs flex flex-col items-center"
          >
            <FaInstagram className="text-pink-600 text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-lg text-gray-800">Instagram</h3>
            <p className="text-sm text-gray-600">@pintupollai</p>
          </a>

          {/* Email */}
          <a
            href="pintupollai7@gmail.com"
            className="group backdrop-blur-md bg-white/30 border border-white/40 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8 w-full max-w-xs flex flex-col items-center"
          >
            <FaEnvelope className="text-pink-600 text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-lg text-gray-800">Email</h3>
            <p className="text-sm text-gray-600">pintupollai7@gmail.com</p>
          </a>

          {/* Phone */}
          <div className="group backdrop-blur-md bg-white/30 border border-white/40 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8 w-full max-w-xs flex flex-col items-center">
            <FaPhoneAlt className="text-pink-600 text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-lg text-gray-800">Phone</h3>
            <p className="text-sm text-gray-600">+91-7438006632</p>
          </div>

          {/* Naukri / Job Profile */}
          <a
            href="https://www.naukri.com/mnjuser/profile"
            target="_blank"
            rel="noopener noreferrer"
            className="group backdrop-blur-md bg-white/30 border border-white/40 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 p-8 w-full max-w-xs flex flex-col items-center"
          >
            <FaBriefcase className="text-pink-600 text-5xl mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-lg text-gray-800">Naukri</h3>
            <p className="text-sm text-gray-600">naukri.com/pintupollai</p>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
