"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FaGithub } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf } from "@fortawesome/free-solid-svg-icons";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Home", "Experience", "Projects", "Skills", "Contact"];

  return (
    <nav className="bg-slate-900 text-white fixed w-full z-50 shadow-md scroll-smooth">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Left - Logo / Name */}
          <div className="flex-shrink-0">
            <a
              href="#home"
              className="text-2xl font-bold text-orange-500 hover:text-orange-400 transition-colors"
            >
              Javed
            </a>
          </div>

          {/* Middle - Links */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="hover:text-orange-500 transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Right - Buttons */}
          <div className="hidden md:flex space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-slate-900 transition-colors bg-slate-900"
              asChild
            >
              <a
                href="https://github.com/javedAkhtar1"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={16} /> GitHub
              </a>
            </Button>

            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-slate-900 transition-colors bg-slate-900"
              asChild
            >
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                <FontAwesomeIcon icon={faFilePdf} /> Resume
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="block text-white hover:text-orange-500 transition-colors"
            >
              {link}
            </a>
          ))}
          <div className="flex flex-col mt-2 space-y-2">
            <a
              href="https://github.com/javedAkhtar1"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-orange-500 hover:text-white"
            >
              <FaGithub size={16} /> GitHub
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-orange-500 hover:text-white"
            >
              <FontAwesomeIcon icon={faFilePdf} /> Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
