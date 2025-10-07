"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FaReact,
  FaNodeJs,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiMongodb,
  SiPostgresql,
  SiNextdotjs,
  SiNestjs,
  SiPrisma,
  SiSequelize,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiStripe,
  SiExpress,
  SiRedux,
} from "react-icons/si";
import { TbLetterZ } from "react-icons/tb";

const skills = [
  { name: "React", icon: <FaReact className="text-sky-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-white" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
  { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
  { name: "Redux", icon: <SiRedux className="text-purple-400" /> },
  { name: "Zustand", icon: <TbLetterZ className="text-amber-400" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express", icon: <SiExpress className="text-gray-300" /> },
  { name: "NestJS", icon: <SiNestjs className="text-red-500" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-400" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-sky-500" /> },
  { name: "Prisma", icon: <SiPrisma className="text-white" /> },
  { name: "Sequelize", icon: <SiSequelize className="text-blue-400" /> },
  { name: "Stripe", icon: <SiStripe className="text-indigo-400" /> },
];

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="flex flex-col items-center justify-center bg-slate-900 text-white border-t-4 border-orange-500
                 px-6 sm:px-8 md:px-20 py-20 sm:py-24"
    >
      <div
        className={`max-w-5xl w-full transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500 mb-12 text-left">
          Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="bg-slate-800/70 hover:bg-slate-800 transition-all duration-300 rounded-xl p-6 flex flex-col items-center justify-center shadow-md hover:shadow-orange-500/20"
            >
              <div className="text-4xl mb-3">{skill.icon}</div>
              <p className="text-slate-200 font-semibold text-sm md:text-base text-center">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
