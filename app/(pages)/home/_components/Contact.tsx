"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";

const Contact = () => {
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
      id="contact"
      ref={sectionRef}
      className="flex flex-col items-center justify-center bg-slate-900 text-white border-t-4 border-orange-500
                 px-6 sm:px-8 md:px-20 py-20 sm:py-24"
    >
      <div
        className={`max-w-5xl w-full transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500 mb-8 text-left">
          Contact
        </h2>

        <p className="text-slate-300 mb-12 text-lg md:text-xl max-w-3xl text-left">
          I’m always open to discussing new opportunities, collaborations, or
          just chatting about tech. Drop me a message below or reach out directly!
        </p>

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row gap-6 mb-12">
          <a
            href="mailto:jved004@gmail.com"
            className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 transition-all duration-300 px-6 py-3 rounded-lg shadow-md hover:shadow-orange-500/20 w-fit"
          >
            <Mail className="text-orange-500" />
            <span className="font-medium">jved004@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/javed-akhtar-85012b2a3/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 transition-all duration-300 px-6 py-3 rounded-lg shadow-md hover:shadow-orange-500/20 w-fit"
          >
            <FaLinkedin className="text-orange-500" size={22} />
            <span className="font-medium">LinkedIn</span>
          </a>
        </div>

        {/* Simple Mailto Form */}
        <form
          action="mailto:jved004@gmail.com"
          method="POST"
          encType="text/plain"
          className="bg-slate-800/70 rounded-2xl shadow-md shadow-orange-500/10 p-8 w-full flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="bg-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="bg-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            required
            className="bg-slate-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button
            type="submit"
            className="bg-orange-500 px-5 hover:cursor-pointer hover:bg-orange-600 transition-all duration-300 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-orange-500/30 w-fit"
          >
            Send Message
          </button>
        </form>

        <p className="text-slate-400 text-sm mt-10 text-left">
          © {new Date().getFullYear()} Javed Akhtar. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;
