"use client";

import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaChartBar,
  FaLaptopCode,
  FaAward,
} from "react-icons/fa";

export default function About() {
  const cards = [
    {
      icon: <FaGraduationCap size={28} />,
      title: "Education",
      value: "BE - Computer Science & Design",
    },
    {
      icon: <FaChartBar size={28} />,
      title: "Career Focus",
      value: "Data Analytics",
    },
    {
      icon: <FaLaptopCode size={28} />,
      title: "Development",
      value: "Web & Flutter",
    },
    {
      icon: <FaAward size={28} />,
      title: "Achievements",
      value: "6+ Certifications",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#070b16] text-white"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mt-8 text-center text-gray-300 leading-8 text-lg"
        >
          I'm <span className="text-cyan-400 font-semibold">Sachin G Gaonkar</span>,
          a Computer Science & Design student passionate about
          <span className="text-cyan-400"> Data Analytics</span>,
          <span className="text-cyan-400"> Full-Stack Web Development</span>,
          and <span className="text-cyan-400">Flutter Development</span>.
          I enjoy building practical applications, analyzing data to generate meaningful insights,
          and continuously improving my technical skills through projects,
          virtual internships, and professional certifications.
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center backdrop-blur-lg"
            >
              <div className="flex justify-center text-cyan-400 mb-5">
                {card.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {card.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {card.value}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}