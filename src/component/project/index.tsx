import Image from 'next/image';
import React from 'react';
import project from '../../assets/projects-upcoming.png';
import { FaGithub } from 'react-icons/fa6';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { projectData } from '@/shared/dummyData';

// import placeholderImg from '../../assets/projects-upcoming.png';

// const projectData = [
//   {
//     title: 'Project Name',
//     description:
//       "A detailed description of the problem you solved. Focus on the 'Why' and 'How' rather than just 'What'.",
//     tags: ['React', 'Next.js', 'Tailwind', 'Typescript'],
//     image: placeholderImg, // Replace with your import
//     github: '#',
//     live: '#'
//   },
//   {
//     title: 'Project Name',
//     description:
//       "A detailed description of the problem you solved. Focus on the 'Why' and 'How' rather than just 'What'.",
//     tags: ['React', 'Next.js', 'Tailwind', 'Typescript'],
//     image: placeholderImg, // Replace with your import
//     github: '#',
//     live: '#'
//   },
//   {
//     title: 'Project Name',
//     description:
//       "A detailed description of the problem you solved. Focus on the 'Why' and 'How' rather than just 'What'.",
//     tags: ['React', 'Next.js', 'Tailwind', 'Typescript'],
//     image: placeholderImg, // Replace with your import
//     github: '#',
//     live: '#'
//   },
//   {
//     title: 'Project Name',
//     description:
//       "A detailed description of the problem you solved. Focus on the 'Why' and 'How' rather than just 'What'.",
//     tags: ['React', 'Next.js', 'Tailwind', 'Typescript'],
//     image: placeholderImg, // Replace with your import
//     github: '#',
//     live: '#'
//   }
//   // Add more projects here (up to 4)
// ];

const Projects = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-slate-200">Featured Work</h2>
        <div className="h-px bg-slate-800 flex-1"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectData.map((project, index) => (
          <div
            key={index}
            className="group relative bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-[#94a388]/50 transition-all duration-300"
          >
            {/* Image Container */}
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                layout="fill"
                objectFit="cover"
                className="grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-[#0a192f]/40 group-hover:bg-transparent transition-all"></div>
            </div>

            {/* Content Container */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-slate-200 group-hover:text-[#94a388] transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-4 text-slate-400">
                  <a
                    href={project.github}
                    className="hover:text-white transition-colors"
                  >
                    <FaGithub size={20} />
                  </a>
                  <a
                    href={project.live}
                    className="hover:text-white transition-colors"
                  >
                    <FaExternalLinkAlt size={18} />
                  </a>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider bg-[#94a388]/10 text-[#94a388] rounded-full"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
