"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "@/data/projects";
import AnimatedBorder from "./AnimatedBorder";

export default function Projects() {
  return (
    <section
      id="projects"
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
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my
            skills in Data Analytics, AI, Web Development and Flutter.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <AnimatedBorder key={project.id}>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.6,
                }}
                whileHover={{
                  y: -10,
                  rotateX: 4,
                  rotateY: -4,
                  scale: 1.03,
                }}
                className="relative rounded-3xl bg-white/5 backdrop-blur-xl overflow-hidden border border-white/10 hover:border-cyan-400 transition-all duration-300"
              >

                {/* Image */}
                <div className="relative h-56 overflow-hidden">

                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw,
                    (max-width: 1200px) 50vw,
                    33vw"
                    className="object-cover transition duration-700 hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                </div>

                {/* Content */}
                <div className="p-6">

                  <div className="flex justify-between items-start">

                    <h3 className="text-2xl font-bold text-cyan-400">
                      {project.title}
                    </h3>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        project.status === "Completed"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {project.status}
                    </span>

                  </div>

                  <p className="mt-5 text-gray-300 leading-7">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mt-6">

                    {project.tech.map((tech) => (

                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-sm hover:bg-cyan-500/20 hover:scale-105 transition-all duration-300"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 mt-8">

                    <a
                      href={project.github || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-semibold transition-all duration-300 hover:scale-105 hover:bg-cyan-600"
                    >
                      <FaGithub />
                      GitHub
                    </a>

                    <a
                      href={project.demo || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-cyan-400 text-cyan-400 py-3 font-semibold transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:text-black"
                    >
                      <FaExternalLinkAlt />
                      Demo
                    </a>

                  </div>

                </div>

                {/* Shine Effect */}
                <div className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute -left-1/2 top-0 h-full w-1/3 rotate-12 bg-white/10 blur-xl" />
                </div>

              </motion.div>

            </AnimatedBorder>

          ))}

        </div>

      </div>
    </section>
  );
}