"use client";

import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";
import useActiveSection from "@/hooks/useActiveSection";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certifications", label: "Certificates" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <a
          href="#home"
          className="text-2xl font-bold text-white"
        >
          Sachin
          <span className="text-cyan-400">.</span>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">

          {navItems.map((item) => (

            <li key={item.id}>

              <a
                href={`#${item.id}`}
                className={`relative transition duration-300 ${
                  activeSection === item.id
                    ? "text-cyan-400"
                    : "text-white hover:text-cyan-400"
                }`}
              >

                {item.label}

                {activeSection === item.id && (

                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 -bottom-2 h-[2px] w-full bg-cyan-400 rounded-full"
                  />

                )}

              </a>

            </li>

          ))}

        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/90 backdrop-blur-xl"
        >

          <ul className="flex flex-col items-center py-6 gap-6">

            {navItems.map((item) => (

              <li key={item.id}>

                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`transition ${
                    activeSection === item.id
                      ? "text-cyan-400"
                      : "text-white"
                  }`}
                >
                  {item.label}
                </a>

              </li>

            ))}

          </ul>

        </motion.div>

      )}

    </nav>
  );
}