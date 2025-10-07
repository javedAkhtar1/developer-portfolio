"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaReact, FaNodeJs, FaGithub } from "react-icons/fa";
import {
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiNestjs,
  SiTailwindcss,
  SiStripe,
} from "react-icons/si";
import Link from "next/link";

const projects = [
  {
    name: "Emiral Global",
    description:
      "MLM-based e-commerce application. I designed most of the backend in NestJS, implementing commission distribution logic, user network management, and admin controls.",
    tech: [
      <SiNestjs key="nestjs" />,
      <FaNodeJs key="node" />,
      <SiPostgresql key="postgres" />,
      <SiTailwindcss key="tailwind" />,
    ],
    liveLink: "https://mlmweb.xcrino.in/",
    githubLink: "#",
  },
  {
    name: "SkillSwap (In Progress)",
    description:
      "Peer-to-peer learning platform with skill exchange, chat features, and profile management. Built with Next.js, MongoDB, and Tailwind CSS.",
    tech: [
      <SiNextdotjs key="next" />,
      <FaReact key="react" />,
      <SiMongodb key="mongodb" />,
      <SiTailwindcss key="tailwind2" />,
    ],
    liveLink: "https://skillswap.tech/",
    githubLink: "https://github.com/javedAkhtar1/SkillSwap",
  },
  {
    name: "MERN E-Commerce App",
    description:
      "Traditional e-commerce platform built on MERN stack. Implemented payment gateway integration with Cashfree (and capable of using Stripe), with cart, orders, and product management.",
    tech: [
      <FaReact key="react2" />,
      <FaNodeJs key="node2" />,
      <SiMongodb key="mongo2" />,
      <SiStripe key="stripe" />,
      <SiTailwindcss key="tailwind3" />,
    ],
    liveLink: "https://shoppenta.netlify.app/",
    githubLink: "https://github.com/javedAkhtar1/MERN-ECOMMERCE-APP",
  },
];

const Projects = () => {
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
      id="projects"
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
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="bg-slate-800 p-6 rounded-xl shadow-lg flex flex-col justify-between hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-2xl font-bold text-orange-500 mb-3">
                {project.name}
              </h3>
              <p className="text-slate-300 mb-4 text-base sm:text-lg">
                {project.description}
              </p>

              {/* Tech Icons */}
              <div className="flex flex-wrap gap-2 mb-4 text-orange-500 text-2xl">
                {project.tech.map((icon, idx) => (
                  <span key={idx}>{icon}</span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3">
                {project.liveLink !== "#" && (
                  <Link
                    href={project.liveLink}
                    target="_blank"
                    className="px-3 py-1 bg-orange-500 text-slate-900 font-semibold rounded hover:bg-orange-400 transition-colors"
                  >
                    Live
                  </Link>
                )}
                {project.githubLink !== "#" && (
                  <Link
                    href={project.githubLink}
                    target="_blank"
                    className="px-3 py-1 bg-slate-900 border border-orange-500 text-orange-500 font-semibold rounded hover:bg-orange-500 hover:text-slate-900 transition-colors flex items-center gap-1"
                  >
                    <FaGithub /> Source Code
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
