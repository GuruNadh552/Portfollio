import React from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  FileDown,
  Briefcase,
  Award,
  GraduationCap,
  Code,
  Server,
  Database,
  Wrench,
} from "lucide-react";

export default function App() {

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const fadeInDown = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const experiences = [
    {
      company: "Faclon Labs Pvt. Ltd.",
      period: "Jan 2022 – Oct 2025",
      role: "Software Developer - Frontend",
      highlights: [
        "Improved product performance by 50% and reduced build times by 90% by modernizing Angular (v7 → v14).",
        "Led the development of Version 2.0 using Angular Elements and Micro Frontend architecture.",
        "Implemented i18n support, reusable npm packages, and optimized dashboard UIs from Figma.",
        "Mentored junior developers and streamlined CI/CD using Jenkins.",
      ],
    },
    {
      company: "OSOS Pvt. Ltd.",
      period: "Aug 2021 – Dec 2021",
      role: "Frontend Developer",
      highlights: [
        "Developed Socio eCommerce platform using Angular, XMPP, and SIP.",
        "Reduced load time from 3s to 0.5s via lazy loading and compression.",
        "Converted Figma designs into responsive, pixel-perfect UIs.",
      ],
    },
  ];

  const skills = [
    {
      title: "Frontend",
      color: "text-blue-500",
      icon: <Code className="mx-auto h-8 w-8 mb-3 text-blue-500" />,
      list: "Angular, React, Redux, TypeScript, SCSS, Bootstrap, HTML, CSS, JavaScript",
    },
    {
      title: "Backend",
      color: "text-green-500",
      icon: <Server className="mx-auto h-8 w-8 mb-3 text-green-500" />,
      list: "Node.js, Express.js, Python",
    },
    {
      title: "Databases",
      color: "text-yellow-500",
      icon: <Database className="mx-auto h-8 w-8 mb-3 text-yellow-500" />,
      list: "MySQL, MongoDB",
    },
    {
      title: "Tools & DevOps",
      color: "text-purple-500",
      icon: <Wrench className="mx-auto h-8 w-8 mb-3 text-purple-500" />,
      list: "Jenkins, Git, Webpack, CircleCI, Figma, REST APIs, Storybook",
    },
  ];

  const achievements = [
    {
      title: "DropboxSign Hackathon Winner",
      color: "text-yellow-500",
      desc: "Won two times for AgreeAI and GoodHands projects showcasing innovation and collaboration.",
    },
    {
      title: "Medium Author",
      color: "text-green-500",
      desc: "Published articles on Angular and Frontend Engineering with 1000+ readers.",
    },
    {
      title: "Prathiba Award (2016)",
      color: "text-purple-500",
      desc: "Recognized for outstanding academic excellence in SSC.",
    },
  ];

  return (
    <div>
      <div className="min-h-screen bg-bg dark:bg-gray-900 text-text dark:text-gray-100 transition-colors duration-500 font-sans">
        {/* Navbar */}
        <motion.header
          variants={fadeInDown}
          initial="hidden"
          animate="visible"
          className="flex justify-between items-center px-8 py-5 sticky top-0 z-50 bg-white/70 dark:bg-gray-800/60 backdrop-blur border-b border-gray-200 dark:border-gray-700"
        >
          <h1 className="text-xl md:text-2xl font-bold tracking-wide">
            Gurunadh Pukkalla
          </h1>
          <nav className="space-x-6 text-sm md:text-base hidden md:flex">
            {[
              "About",
              "Experience",
              "Skills",
              "Achievements",
              "Education",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-accent transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </motion.header>

        {/* Hero */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center text-center py-28 px-4"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-6xl font-extrabold mb-3 text-accent"
          >
            Senior Frontend Developer
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl leading-relaxed"
          >
            Building scalable, secure, and high-performing web applications with
            Angular, React, and TypeScript.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-4 mt-8"
          >
            <a
              href="#achievements"
              className="bg-accent text-white px-5 py-2 rounded-lg text-sm md:text-base hover:bg-blue-700 transition-all"
            >
              View Work
            </a>
            <a
              href="https://drive.google.com/file/d/1TUtHn54u8zAZdvL96YSJUl8iea7w8Pds/view?usp=drive_link"
              download
              className="border border-accent text-accent hover:bg-accent hover:text-white px-5 py-2 rounded-lg text-sm md:text-base transition-all"
            >
              <FileDown className="inline mr-2 h-4 w-4" />
              Download Resume
            </a>
          </motion.div>
          <motion.div variants={fadeInUp} className="flex space-x-5 mt-8">
            <a
              href="https://github.com/gurunadh552"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent"
            >
              <Github />
            </a>
            <a
              href="https://www.linkedin.com/in/gurunadh-pukkalla-1964a8167/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent"
            >
              <Linkedin />
            </a>
            <a
              href="mailto:gurunadhpukkalla@gmail.com"
              className="hover:text-accent"
            >
              <Mail />
            </a>
          </motion.div>
        </motion.section>

        {/* About */}
        <section
          id="about"
          className="max-w-4xl mx-auto py-20 px-5 text-center"
        >
          <motion.h3
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl font-semibold mb-5 text-accent"
          >
            About Me
          </motion.h3>
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg"
          >
            I am a Senior Frontend Developer with 4+ years of experience
            crafting clean, modular, and responsive interfaces. I focus on
            delivering user-centric designs and optimizing performance.
            Proficient in Angular, React, and TypeScript, I thrive in fast-paced
            startup environments where collaboration meets innovation.
          </motion.p>
        </section>

        {/* Experience */}
        <section id="experience" className="max-w-5xl mx-auto py-20 px-6">
          <h3 className="text-3xl font-semibold mb-12 text-center text-accent">
            Experience
          </h3>
          <div className="relative border-l-4 border-accent space-y-12 pl-6">
            {experiences.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative pl-6 bg-card dark:bg-gray-800/40 rounded-xl shadow hover:shadow-lg transition-all p-6 border border-gray-200 dark:border-gray-700"
              >
                <div className="absolute -left-4 top-6 bg-accent rounded-full w-6 h-6 flex items-center justify-center">
                  <Briefcase className="text-white h-3.5 w-3.5" />
                </div>
                <h4 className="text-xl font-semibold text-accent mb-1">
                  {job.company}
                </h4>
                <p className="text-sm text-gray-500 mb-2">
                  {job.period} | {job.role}
                </p>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="max-w-6xl mx-auto py-20 px-5 text-center"
        >
          <h3 className="text-3xl font-semibold mb-12 text-accent">
            Technical Skills
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((s) => (
              <motion.div
                key={s.title}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 200, damping: 10 }}
                className="rounded-2xl p-6 bg-card dark:bg-gray-800/40 shadow hover:shadow-lg transition-all"
              >
                {s.icon}
                <h4 className={`font-semibold text-lg mb-2 ${s.color}`}>
                  {s.title}
                </h4>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  {s.list}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section
          id="achievements"
          className="max-w-5xl mx-auto py-20 px-5 text-center"
        >
          <h3 className="text-3xl font-semibold mb-10 text-accent">
            Achievements
          </h3>
          <div className="grid sm:grid-cols-2 gap-8">
            {achievements.map((a) => (
              <motion.div
                key={a.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="p-6 rounded-xl shadow bg-card dark:bg-gray-800/40 hover:shadow-lg transition-all"
              >
                <Award className={`h-8 w-8 mx-auto mb-3 ${a.color}`} />
                <h4 className="font-semibold text-accent mb-2">{a.title}</h4>
                <p className="text-gray-700 dark:text-gray-300 text-sm">
                  {a.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section
          id="education"
          className="max-w-4xl mx-auto py-20 px-5 text-center"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="p-6 rounded-xl shadow bg-card dark:bg-gray-800/40 hover:shadow-lg transition-all"
          >
            <GraduationCap className="h-10 w-10 mx-auto text-accent mb-3" />
            <h4 className="text-xl font-semibold text-accent mb-2">
              B.Tech in Computer Science and Engineering
            </h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm mb-1">
              RGUKT IIIT - AP
            </p>
            <p className="text-gray-500 text-sm">May 2022 | CGPA: 9.15</p>
          </motion.div>
        </section>

        {/* Contact */}
        <motion.section
          id="contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto text-center py-20 px-5"
        >
          <h3 className="text-3xl font-semibold mb-6 text-accent">
            Get in Touch
          </h3>
          <p className="text-gray-700 dark:text-gray-300 mb-6 text-base">
            I’m open to collaborations and new opportunities. Feel free to reach
            out or connect with me!
          </p>
          <a
            href="mailto:gurunadhpukkalla@gmail.com"
            className="bg-accent hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm transition-all"
          >
            Say Hello
          </a>
        </motion.section>

        <footer className="text-center py-6 text-xs text-gray-500 border-t border-gray-200 dark:border-gray-700">
          © 2025 Gurunadh Pukkalla
        </footer>
      </div>
    </div>
  );
}
