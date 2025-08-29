// src/components/Projects.jsx

import React from 'react';

const projects = [
  {
    name: "Loyihaning 1-nomi",
    description: "Bu loyihaning qisqacha tavsifi. U qanday muammoni hal qilishi va uning asosiy xususiyatlari.",
    technologies: ["React", "Tailwind CSS", "Node.js"],
    github: "https://github.com/sizning-profilingiz/loyiha-1",
  },
  {
    name: "Loyihaning 2-nomi",
    description: "Ikkinchi loyihaning tavsifi. Bu yerda ishlatilgan texnologiyalar va uning xususiyatlarini yozing.",
    technologies: ["Vue.js", "Firebase", "CSS"],
    github: "https://github.com/sizning-profilingiz/loyiha-2",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-gray-800 text-white py-16">
      <div className="container mx-auto p-8">
        <h2 className="text-4xl font-bold text-center mb-12">Mening loyihalarim</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-700 rounded-lg p-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="bg-blue-600 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                GitHub-da ko'rish
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;