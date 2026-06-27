"use client";

import { motion } from "framer-motion";
import AnimatedBorder from "./AnimatedBorder";

import {
  FaPython,
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaAws,
  FaFigma,
} from "react-icons/fa";

import {
  SiFlutter,
  SiMysql,
  SiTensorflow,
} from "react-icons/si";

const skills = [
  { name: "Python", icon: <FaPython size={40} />, level: "Advanced", percentage: 90 },
  { name: "Java", icon: <FaJava size={40} />, level: "Intermediate", percentage: 75 },
  { name: "React", icon: <FaReact size={40} />, level: "Intermediate", percentage: 75 },
  { name: "Flutter", icon: <SiFlutter size={40} />, level: "Intermediate", percentage: 80 },
  { name: "HTML5", icon: <FaHtml5 size={40} />, level: "Advanced", percentage: 95 },
  { name: "CSS3", icon: <FaCss3Alt size={40} />, level: "Advanced", percentage: 90 },
  { name: "Node.js", icon: <FaNodeJs size={40} />, level: "Intermediate", percentage: 70 },
  { name: "MySQL", icon: <SiMysql size={40} />, level: "Intermediate", percentage: 75 },
  { name: "Tableau", icon: <FaAws size={40} />, level: "Intermediate", percentage: 80 },
  { name: "TensorFlow", icon: <SiTensorflow size={40} />, level: "Intermediate", percentage: 75 },
  { name: "AWS", icon: <FaAws size={40} />, level: "Beginner", percentage: 60 },
  { name: "Figma", icon: <FaFigma size={40} />, level: "Intermediate", percentage: 80 },
  { name: "Git", icon: <FaGitAlt size={40} />, level: "Intermediate", percentage: 75 },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-black text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Technologies, frameworks, and tools I use to build modern
            web, AI, and mobile applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (

            <AnimatedBorder key={skill.name}>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                  rotateX: 5,
                  rotateY: -5,
                }}
                className="rounded-3xl bg-white/5 backdrop-blur-xl p-8 border border-white/10 text-center transition-all duration-300"
              >

                {/* Icon */}
                <motion.div
                  whileHover={{
                    rotate: 360,
                    scale: 1.2,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                  className="text-cyan-400 flex justify-center mb-5"
                >
                  {skill.icon}
                </motion.div>

                {/* Name */}
                <h3 className="text-xl font-bold">
                  {skill.name}
                </h3>

                {/* Level */}
                <p className="text-gray-400 mt-2">
                  {skill.level}
                </p>

                {/* Progress Bar */}
                <div className="mt-6">

                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">

                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${skill.percentage}%`,
                      }}
                      transition={{
                        duration: 1,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    />

                  </div>

                  <p className="mt-3 text-sm font-semibold text-cyan-400">
                    {skill.percentage}%
                  </p>

                </div>

              </motion.div>

            </AnimatedBorder>

          ))}

        </div>

      </div>
    </section>
  );
}