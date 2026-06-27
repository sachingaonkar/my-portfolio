"use client";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Sachin<span className="text-cyan-400">.</span>
          </h2>

          <p className="text-gray-400 mt-2">
            Data Analyst • Full Stack Web Developer • Flutter Developer
          </p>

          <p className="text-gray-500 mt-4 text-sm">
            © 2026 Sachin G Gaonkar. All Rights Reserved.
          </p>
        </div>

        <div className="flex gap-6 text-2xl text-white">
          <a
            href="https://github.com/sachingaonkar"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/sachin-gaonkar-b78701326"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:gangadhargaonkar1965@gmail.com"
            className="hover:text-cyan-400 transition"
          >
            <FaEnvelope />
          </a>
        </div>

      </div>
    </footer>
  );
}