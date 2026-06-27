"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState("");

const sendEmail = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!form.current) return;

  setLoading(true);

  try {
    await emailjs.sendForm(
      "service_Idxmryy",
      "template_en70r3i",
      form.current,
      "hisMn-X5fkXXGs3Hg"
    );

    setSuccess("✅ Message sent successfully!");

    form.current.reset();
  } catch (error: any) {
  console.log("EmailJS Error:", error);

  if (error.text) {
    console.log("Message:", error.text);
  }

  if (error.status) {
    console.log("Status:", error.status);
  }
    console.log("Full Error:", JSON.stringify(error, null, 2));
  setSuccess("❌ Failed to send message.");
  }

  setLoading(false);

  setTimeout(() => {
    setSuccess("");
  }, 4000);
};
    return (
    <section
      id="contact"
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
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="mt-5 text-gray-400 max-w-2xl mx-auto">
            I'm always open to discussing internships, collaborations,
            freelance opportunities, or exciting new ideas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
          >
            <h3 className="text-3xl font-bold mb-8 text-cyan-400">
              Let's Connect
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-cyan-500/20 p-3 text-cyan-400">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Email</p>

                  <a
                    href="mailto:gangadhargaonkar1965@gmail.com"
                    className="hover:text-cyan-400 transition"
                  >
                    gangadhargaonkar1965@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-cyan-500/20 p-3 text-cyan-400">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p>Karnataka, India</p>
                </div>
              </div>

              <div className="flex gap-5 mt-8 text-3xl">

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

              </div>

            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
  ref={form}
  onSubmit={sendEmail}
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 space-y-6"
>

            <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full rounded-xl bg-black/40 border border-white/10 p-4 outline-none focus:border-cyan-400 transition"
            />

            <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full rounded-xl bg-black/40 border border-white/10 p-4 outline-none focus:border-cyan-400 transition"
            />

            <textarea
            name="message"
            rows={6}
            placeholder="Your Message"
            required
            className="w-full rounded-xl bg-black/40 border border-white/10 p-4 outline-none focus:border-cyan-400 transition resize-none"
/>
            <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-cyan-500 py-4 font-semibold transition-all duration-300 hover:bg-cyan-600 hover:scale-[1.02] flex items-center justify-center gap-3 disabled:opacity-60"
>
            <FaPaperPlane />
            {loading ? "Sending..." : "Send Message"}
            </button>
            {success && (
  <p className="text-center mt-4 text-cyan-400 font-medium">
    {success}
  </p>
)}

          </motion.form>

        </div>

      </div>
    </section>
  );
}