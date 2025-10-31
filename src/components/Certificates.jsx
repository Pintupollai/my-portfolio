// import React from 'react';

// const certificates = [
//   {
//     name: 'Frontend Development Certification',
//     organization: 'freeCodeCamp',
//     date: '2024',
//     url: '#',
//   },
//   {
//     name: 'React - The Complete Guide',
//     organization: 'Udemy',
//     date: '2024',
//     url: '#',
//   },
//   {
//     name: 'JavaScript Algorithms and Data Structures',
//     organization: 'freeCodeCamp',
//     date: '2023',
//     url: '#',
//   },
// ];

// export default function Certificates() {
//   return (
//     <section
//       id="certificates"
//       className="bg-gradient-to-r from-pink-100 via-pink-200 to-pink-100 py-20 px-6"
//     >
//       <div className="max-w-6xl mx-auto text-center">
//         <h2 className="text-4xl font-bold mb-12 text-gray-800 tracking-wide">
//           Certificates
//         </h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
//           {certificates.map((cert, index) => (
//             <div
//               key={index}
//               className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl border-t-4 border-pink-400 transition-transform duration-300 hover:-translate-y-2 hover:bg-pink-50"
//             >
//               <h3 className="text-xl font-semibold mb-2 text-gray-800">{cert.name}</h3>
//               <p className="italic mb-3 text-gray-600">
//                 {cert.organization} • {cert.date}
//               </p>
//               <a
//                 href={cert.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-block mt-2 text-pink-600 font-medium hover:text-pink-700 hover:underline transition"
//               >
//                 View Certificate →
//               </a>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
