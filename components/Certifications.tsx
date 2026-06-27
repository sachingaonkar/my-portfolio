"use client";

import { motion } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";
import AnimatedBorder from "./AnimatedBorder";

const certifications = [
  {
    title: "Data Analytics Job Simulation",
    company: "Deloitte",
    category: "Job Simulation",
    year: "2025",
    link: "https://www.linkedin.com/posts/sachin-gaonkar-b78701326_deloitte-forage-dataanalytics-activity-7397968195598569472-_haF?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFJUgUwBcITg1_IPkLSlAvQncVtIJyFe_dI",
  },
  {
    title: "Cybersecurity Analyst",
    company: "Tata",
    category: "Job Simulation",
    year: "2025",
    link: "https://www.linkedin.com/posts/sachin-gaonkar-b78701326_cybersecurity-iam-forage-activity-7397999796982272000-6ObS?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFJUgUwBcITg1_IPkLSlAvQncVtIJyFe_dI",
  },
  {
    title: "Solutions Architecture",
    company: "AWS",
    category: "Job Simulation",
    year: "2025",
    link: "https://www.linkedin.com/posts/sachin-gaonkar-b78701326_aws-solutionsarchitecture-cloudcomputing-activity-7397997921507495936-PxfX?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFJUgUwBcITg1_IPkLSlAvQncVtIJyFe_dI",
  },
  {
    title: "Security Operations Fundamentals",
    company: "Palo Alto Networks",
    category: "Certification",
    year: "2025",
    link: "#",
  },
  {
    title: "Networking Virtual Internship",
    company: "AICTE • EduSkills • Zscaler",
    category: "Internship",
    year: "2025",
    link: "https://www.linkedin.com/posts/sachin-gaonkar-b78701326_exited-to-share-that-i-have-successfully-activity-7476646149354033152-H9UD?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFJUgUwBcITg1_IPkLSlAvQncVtIJyFe_dI",
  },
  {
    title: "Android Developer Internship",
    company: "EduSkills",
    category: "Internship",
    year: "2025",
    link: "https://www.linkedin.com/posts/sachin-gaonkar-b78701326_androiddevelopment-internship-googlefordevelopers-activity-7378426011597606912-K5O-?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAFJUgUwBcITg1_IPkLSlAvQncVtIJyFe_dI",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 px-6 bg-[#070b16] text-white"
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
            Certifications &{" "}
            <span className="text-cyan-400">
              Internships
            </span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Professional certifications, virtual internships and job
            simulations that strengthened my skills in Data Analytics,
            Cybersecurity, Cloud Computing and Software Development.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((item, index) => (

            <AnimatedBorder key={index}>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -10,
                  rotateX: 5,
                  rotateY: -5,
                  scale: 1.03,
                }}
                className="relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 overflow-hidden"
              >

                {/* Icon */}
                <motion.div
                  whileHover={{
                    rotate: 360,
                    scale: 1.15,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                  className="text-cyan-400 text-5xl mb-6"
                >
                  <FaAward />
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-cyan-400">
                  {item.title}
                </h3>

                {/* Company */}
                <p className="mt-3 text-gray-300">
                  {item.company}
                </p>

                {/* Year */}
                <p className="text-sm text-gray-500 mt-2">
                  {item.year}
                </p>

                {/* Category */}
                <span className="inline-block mt-6 px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                  {item.category}
                </span>

                {/* Button */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-2 rounded-xl border border-cyan-400 py-3 text-cyan-400 font-semibold transition-all duration-300 hover:bg-cyan-400 hover:text-black hover:scale-105"
                >
                  <FaExternalLinkAlt />
                  View Certificate
                </a>

              </motion.div>

            </AnimatedBorder>

          ))}

        </div>

      </div>
    </section>
  );
}