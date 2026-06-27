"use client";

import Image from "next/image";
import AnimatedCounter from "./AnimatedCounter";
import HeroParallax from "./HeroParallax";
import MagneticButton from "./MagneticButton";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section 
    id="home"
    className="min-h-screen bg-gradient-to-b from-black via-[#0b1020] to-black text-white flex items-center px-6 pt-24">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xl text-gray-400">
            Hello, I'm
          </p>

          <h1 className="mt-2 text-5xl md:text-7xl font-extrabold leading-tight">
            Sachin G
            <span className="text-cyan-400"> Gaonkar</span>
          </h1>

          <div className="mt-6 text-2xl md:text-3xl font-semibold text-cyan-400 h-12">
            <TypeAnimation
              sequence={[
                "Data Analyst",
                2000,
                "Full Stack Web Developer",
                2000,
                "Flutter Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-lg text-gray-300 max-w-xl leading-8">
            Passionate about building modern web applications,
            analyzing data for meaningful insights, and creating
            cross-platform mobile applications with Flutter.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

  <MagneticButton
    href="#projects"
    className="px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition font-semibold"
  >
    View Projects
  </MagneticButton>

  <MagneticButton
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="px-8 py-3 rounded-xl border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition flex items-center gap-2 font-semibold"
  >
    <FaDownload />
    Resume
  </MagneticButton>

</div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-8 text-3xl">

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

          {/* Stats */}
          <div className="grid grid-cols-2 gap-5 mt-12 max-w-lg">

            <div className="bg-white/5 rounded-2xl border border-white/10 p-5 backdrop-blur-md">
              <h3 className="text-3xl font-bold text-cyan-400"><AnimatedCounter
    end={7.32}
    decimals={2}
/></h3>
              <p className="text-gray-400 mt-2">CGPA</p>
            </div>

            <div className="bg-white/5 rounded-2xl border border-white/10 p-5 backdrop-blur-md">
              <h3 className="text-3xl font-bold text-cyan-400"><AnimatedCounter
    end={6}
    suffix="+"
/></h3>
              <p className="text-gray-400 mt-2">Certifications</p>
            </div>

            <div className="bg-white/5 rounded-2xl border border-white/10 p-5 backdrop-blur-md">
              <h3 className="text-3xl font-bold text-cyan-400"><AnimatedCounter
    end={2}
/></h3>
              <p className="text-gray-400 mt-2">Virtual Internships</p>
            </div>

            <div className="bg-white/5 rounded-2xl border border-white/10 p-5 backdrop-blur-md">
              <h3 className="text-3xl font-bold text-cyan-400"><AnimatedCounter
    end={3}
    suffix="+"
/></h3>
              <p className="text-gray-400 mt-2">Projects</p>
            </div>

          </div>
        </motion.div>

        {/* Right Side */}
        <HeroParallax>
  <motion.div
    initial={{ opacity: 0, x: 60 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8 }}
    className="flex justify-center"
  >
    <motion.div
      animate={{
        y: [0, -12, 0],
        rotate: [0, 1, 0, -1, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative"
    >
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl"
      />

      <Image
        src="/images/profile.png"
        alt="Sachin G Gaonkar"
        width={420}
        height={420}
        priority
        className="relative rounded-full border-4 border-cyan-400 object-cover shadow-[0_0_60px_rgba(34,211,238,0.6)]"
      />
    </motion.div>
  </motion.div>
</HeroParallax>

      </div>
    </section>
  );
}