import React from 'react';

const skills = [
  { icon: '🎨', name: 'HTML5 & CSS3', description: 'Semantic markup and modern styling' },
  { icon: '⚡', name: 'JavaScript (ES6+)', description: 'Modern JavaScript and DOM manipulation' },
  { icon: '⚛️', name: 'React.js', description: 'Building interactive UIs with React' },
  { icon: '🎭', name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
  { icon: '🔧', name: 'Git & GitHub', description: 'Version control and collaboration' },
  { icon: '📱', name: 'Responsive Design', description: 'Mobile-first, adaptive layouts' },
  { icon: '🔌', name: 'REST APIs', description: 'API integration and data handling' },
  { icon: '⚙️', name: 'Vite & Webpack', description: 'Modern build tools' },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-100 py-20 px-6"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800 tracking-wide">
          Technical Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {skills.map(({ icon, name, description }) => (
            <div
              key={name}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl p-6 transition-transform duration-300 hover:-translate-y-2 hover:bg-yellow-50 border-t-4 border-yellow-400"
            >
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{name}</h3>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
