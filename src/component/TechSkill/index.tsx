import React from 'react';
import { FaCss3, FaHtml5, FaJs, FaReact } from 'react-icons/fa6';
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri';
import { SiMui, SiTypescript } from 'react-icons/si';

const skills = [
  { name: 'HTML5', icon: <FaHtml5 />, color: 'hover:text-orange-500' },
  { name: 'CSS3', icon: <FaCss3 />, color: 'hover:text-blue-500' },
  { name: 'JavaScript', icon: <FaJs />, color: 'hover:text-yellow-400' },
  { name: 'TypeScript', icon: <SiTypescript />, color: 'hover:text-blue-600' },
  { name: 'React', icon: <FaReact />, color: 'hover:text-cyan-400' },
  { name: 'Next.js', icon: <RiNextjsFill />, color: 'hover:text-white' },
  {
    name: 'Tailwind',
    icon: <RiTailwindCssFill />,
    color: 'hover:text-sky-400'
  },
  { name: 'Mui', icon: <SiMui />, color: 'hover:text-sky-400' }
];

const TechSkill = () => {
  return (
    <section className="py-12">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-200">
          Tech Stack
        </h2>
        <div className="h-px flex-1 bg-slate-800"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="group flex flex-col items-center justify-center p-6 bg-slate-900/50 border border-slate-800 rounded-2xl hover:border-[#94a388]/50 hover:bg-slate-800/50 transition-all duration-300"
          >
            <div
              className={`text-4xl text-slate-500 transition-colors duration-300 ${skill.color}`}
            >
              {skill.icon}
            </div>
            <span className="mt-3 text-xs font-medium uppercase tracking-widest text-slate-500 group-hover:text-slate-200 transition-colors">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechSkill;
