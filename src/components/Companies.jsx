import React from 'react';
import { Figma, Github, Chrome, Twitter, Twitch, Linkedin } from 'lucide-react';

const companies = [
  { name: "Google", icon: <Chrome size={32} /> },
  { name: "Microsoft", icon: <Figma size={32} /> },
  { name: "GitHub", icon: <Github size={32} /> },
  { name: "Twitter", icon: <Twitter size={32} /> },
  { name: "Twitch", icon: <Twitch size={32} /> },
  { name: "LinkedIn", icon: <Linkedin size={32} /> },
  { name: "Google", icon: <Chrome size={32} /> },
  { name: "Microsoft", icon: <Figma size={32} /> },
  { name: "GitHub", icon: <Github size={32} /> },
];

const Companies = () => {
  return (
    <section className="py-16 bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 text-center mb-10">
        <h3 className="text-gray-500 dark:text-gray-400 font-medium uppercase tracking-widest text-sm">Trusted by world-class teams</h3>
      </div>
      
      <div className="relative w-full overflow-hidden mask-linear-gradient">
        <div className="flex gap-16 items-center whitespace-nowrap animate-scroll w-max">
          {[...companies, ...companies].map((company, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-400 dark:text-gray-600 font-bold text-2xl grayscale hover:grayscale-0 transition duration-300 cursor-pointer hover:text-gray-800 dark:hover:text-gray-200">
              {company.icon}
              <span>{company.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Companies;