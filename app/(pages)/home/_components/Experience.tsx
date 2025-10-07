"use client";

import React, { useEffect, useRef, useState } from "react";

const Experience = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="flex flex-col items-center justify-center bg-slate-900 text-white border-t-4 border-orange-500 
      px-6 sm:px-8 md:px-20 py-20 sm:py-24"
    >
      <div
        className={`max-w-5xl w-full transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500 mb-10 text-left">
          Experience
        </h2>

        <div className="bg-slate-800 p-6 sm:p-8 rounded-lg shadow-lg flex flex-col md:flex-row items-start gap-6">
          {/* Left: Dates */}
          <div className="flex-shrink-0 text-orange-500 font-semibold md:w-40 text-left">
            April 2025 – Present
          </div>

          {/* Right: Details */}
          <div className="flex-1 space-y-4 text-left">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Full-Stack Developer Intern{" "}
              <span className="text-blue-700">@Xcrino</span>
            </h3>
            <p className="text-slate-300 text-base sm:text-lg">
              6-month internship specializing in{" "}
              <strong>MERN / PERN stack development</strong>. Built full-stack
              features, worked on database schemas, authentication, APIs, and
              interactive UI components.
            </p>
            <ul className="list-disc list-inside text-slate-300 space-y-1 text-base sm:text-lg">
              <li>
                Developed scalable REST APIs with Node.js, Express, and
                PostgreSQL/MongoDB.
              </li>
              <li>
                Built responsive and interactive frontend using React, Next.js,
                and Tailwind CSS.
              </li>
              <li>
                Implemented authentication, role-based access, and admin panels.
              </li>
              <li>
                Collaborated with international clients (Japan & USA) to meet
                complex product requirements.
              </li>
              <li>
                Worked closely with team members using Git, GitHub, and
                Bitbucket.
              </li>
              <li>
                Integrated secure payment flow using Stripe for global e-commerce
                operations.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
