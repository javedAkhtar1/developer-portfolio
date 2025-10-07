"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const Hero = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const infoRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const [headingVisible, setHeadingVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);

  useEffect(() => {
    const observerOptions = { threshold: 0.3 };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === headingRef.current && entry.isIntersecting)
          setHeadingVisible(true);
        if (entry.target === infoRef.current && entry.isIntersecting)
          setInfoVisible(true);
        if (entry.target === imageRef.current && entry.isIntersecting)
          setImageVisible(true);
      });
    }, observerOptions);

    if (headingRef.current) observer.observe(headingRef.current);
    if (infoRef.current) observer.observe(infoRef.current);
    if (imageRef.current) observer.observe(imageRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-slate-900 text-white px-6 sm:px-10 md:px-20 py-16 sm:py-20"
    >
      {/* Text Info */}
      <div className="flex-1 max-w-4xl text-center md:text-left space-y-6">
        <h1
          ref={headingRef}
          className={`text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500 leading-tight break-words transition-all duration-1000 ${
            headingVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-10"
          }`}
        >
          Hi, I&apos;m Javed Akhtar
        </h1>

        <p
          ref={infoRef}
          className={`text-base sm:text-lg md:text-xl text-slate-300 transition-all duration-1000 delay-200 ${
            infoVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          A passionate full-stack developer driven by creating impactful and
          efficient digital experiences. Skilled in React, Next.js, Node.js, and
          more, I thrive on solving complex problems and building products that
          delight users.
        </p>
      </div>

      {/* Profile Image */}
      <div
        ref={imageRef}
        className={`mt-10 md:mt-0 md:ml-12 flex justify-center flex-shrink-0 transition-all duration-1000 delay-300 ${
          imageVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-orange-500">
          <Image
            src="https://res.cloudinary.com/dly7d1x9l/image/upload/v1759852551/profile_nv3tte.jpg"
            alt="Javed Akhtar"
            width={256}
            height={256}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
