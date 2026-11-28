"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Briefcase, GraduationCap, MapPin, Calendar, Wrench, Cpu, BookOpen, Rocket, Award, Languages } from 'lucide-react';

const fade = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
const stagger = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };

const skills = [
  { category: "Programming Languages", items: ['JavaScript', 'Python', 'SQL', 'Dart', 'HTML'] },
  { category: "Frameworks / Libraries", items: ['React.js', 'Node.js', 'Express.js', 'Flutter', 'Flask', 'Tailwind CSS', 'MERN Stack'] },
  { category: "Web Development", items: ['HTML5', 'CSS3', 'Responsive Web Design', 'REST APIs', 'UI/UX Design'] },
  { category: "Databases", items: ['MongoDB', 'PostgreSQL', 'Firebase', 'SQLite'] },
  { category: "Tools", items: ['Git', 'GitHub', 'Docker', 'ADB', 'Figma'] },
  { category: "Cloud & DevOps", items: ['AWS Cloud Computing', 'CI/CD Pipelines'] },
  { category: "Concepts", items: ['Data Structures & Algorithms', 'Full-Stack Development', 'Mobile App Development', 'AI-assisted Development'] },
];

export default function About() {
  return (
    <div className="container mx-auto px-5 sm:px-6 lg:px-8 pt-32 pb-20">
      <motion.div initial="initial" animate="animate" variants={stagger} className="max-w-4xl mx-auto">

        {/* INTRO */}
        <motion.div variants={fade} transition={{ duration: 0.5 }}>
          <span className="label">00 — About</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mt-4 mb-2">
            About <span className="text-gradient">Me</span>
          </h1>
          <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent mt-4 mb-10" />
        </motion.div>

        <motion.div variants={fade} transition={{ duration: 0.5 }} className="space-y-5 text-muted leading-relaxed mb-24">
          <p>
            I am a <strong className="text-foreground">Software Developer, Full Stack & App Developer, and AI Engineer</strong> with hands-on experience delivering production-grade web and mobile applications, client-facing software solutions, and academic engineering systems.
          </p>
          <p>
            Currently, I am contributing to an <strong className="text-foreground">early-stage startup</strong> focused on software solutions, digital products, websites, mobile apps, and product development — having engineered client platforms including <strong className="text-foreground">Vipram Properties</strong> (real estate discovery & GIS mapping), the <strong className="text-foreground">ANI Marketplace App</strong>, and <strong className="text-foreground">Climate Craft</strong>. Previously, I worked as a <strong className="text-foreground">Full Stack Developer & App Developer Intern at Vithsutra Technologies</strong>, where I developed client-based mobile and web solutions including an RFID recharge app, attendance platforms, and permission portals.
          </p>
          <p>
            My engineering stack spans <strong className="text-foreground">React, Node.js, Express, PostgreSQL, Firebase, Flutter, and Python</strong>. What empowers my productivity is an <strong className="text-foreground">AI-assisted development workflow</strong>—leveraging LLMs and prompt engineering to architect, test, and ship clean, maintainable software at high speed without sacrificing code quality.
          </p>
          <p>
            I hold a solid academic background pursuing my <strong className="text-foreground">B.E. in Computer Science & Engineering</strong> at Alva&apos;s Institute of Engineering and Technology with an <strong className="text-foreground">8.9/10 CGPA</strong>, and I am actively open to software engineering opportunities, product roles, and client collaborations.
          </p>
        </motion.div>

        {/* EXPERIENCE */}
        <motion.div variants={fade} transition={{ duration: 0.5 }} className="mb-24">
          <span className="label">01 — Experience</span>
          <h2 className="text-3xl font-heading font-bold tracking-tight mt-4 mb-8">Professional Experience</h2>

          <div className="space-y-6">
            {/* Startup */}
            <Card>
              <div className="p-7 sm:p-9">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Rocket size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-bold">Software Developer | Early-Stage Startup</h3>
                      <p className="text-muted text-sm font-medium">Startup Venture (Name Yet to Be Finalized)</p>
                    </div>
                  </div>
                  <span className="label bg-surface-hover px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-2">
                    <Calendar size={12} /> Jul 2026 – Present
                  </span>
                </div>
                <ul className="space-y-3 text-muted text-sm leading-relaxed ml-0 sm:ml-[60px]">
                  {[
                    "Contribute to an early-stage startup focused on software solutions, web development, mobile applications, digital products, and technology-driven services.",
                    "Develop client-based projects, including marketplace applications and business websites, covering frontend development, backend integration, database workflows, responsive design, and application functionality.",
                    "Work on software development, UI/UX design, implementation, testing, debugging, automation, and technology research to develop solutions based on client requirements.",
                    "Currently involved in developing an early-stage product, including product planning, feature development, technical implementation, prototyping, and iterative development.",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            {/* Vithsutra */}
            <Card>
              <div className="p-7 sm:p-9">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                      <Briefcase size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-bold">Full Stack Developer & App Developer Intern</h3>
                      <p className="text-muted text-sm font-medium">Vithsutra Technologies</p>
                    </div>
                  </div>
                  <span className="label bg-surface-hover px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-2">
                    <Calendar size={12} /> Dec 2025 – May 2026
                  </span>
                </div>
                <ul className="space-y-3 text-muted text-sm leading-relaxed ml-0 sm:ml-[60px]">
                  {[
                    "Contributed to client-based web and mobile application development, working on frontend interfaces, backend-connected modules, database operations, and application workflows.",
                    "Developed a telephone/RFID card recharge application using Flutter and Firebase, implementing authentication, balance management, recharge workflows, and transaction handling.",
                    "Worked on multiple website development projects, including attendance management and permission management systems, involving responsive interfaces and workflow-based functionality.",
                    "Implemented and refined features using JavaScript, React, Flutter, Firebase, and related technologies while assisting with debugging, testing, and development tasks.",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary/70 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* EDUCATION */}
        <motion.div variants={fade} transition={{ duration: 0.5 }} className="mb-24">
          <span className="label">02 — Education</span>
          <h2 className="text-3xl font-heading font-bold tracking-tight mt-4 mb-8">Academic Background</h2>

          <div className="space-y-5">
            {/* College */}
            <Card>
              <div className="p-7 sm:p-9">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-bold">Bachelor of Engineering in Computer Science & Engineering</h3>
                      <p className="text-muted text-sm font-medium">Alva&apos;s Institute of Engineering and Technology</p>
                    </div>
                  </div>
                  <span className="label bg-surface-hover px-3 py-1.5 rounded-lg shrink-0 flex items-center gap-2">
                    <Calendar size={12} /> 2023 – 2027
                  </span>
                </div>
                <div className="mt-6 ml-0 sm:ml-[60px] flex flex-wrap gap-x-8 gap-y-2 text-sm">
                  <div><span className="text-muted">CGPA:</span> <span className="text-primary font-bold text-base">8.9/10</span></div>
                  <div className="flex items-center gap-1.5 text-muted"><MapPin size={13} /> Moodbidri, Karnataka</div>
                </div>
                <div className="mt-4 ml-0 sm:ml-[60px]">
                  <p className="text-sm text-muted leading-relaxed">
                    Key coursework: Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, Object-Oriented Programming, and Software Engineering.
                  </p>
                </div>
              </div>
            </Card>

            {/* PU College */}
            <Card>
              <div className="p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <h3 className="text-base font-heading font-bold">Base PU College</h3>
                    <p className="text-muted text-sm">Class XII, State Board · Rajajinagar, Bangalore</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="label text-primary font-bold text-sm">83.33%</span>
                    <span className="label bg-surface-hover px-2.5 py-1 rounded text-xs">2023</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* High School */}
            <Card>
              <div className="p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <h3 className="text-base font-heading font-bold">Aryan Presidency School</h3>
                    <p className="text-muted text-sm">Class X, ICSE Board · Nagarbhavi, Bangalore</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="label text-primary font-bold text-sm">85.7%</span>
                    <span className="label bg-surface-hover px-2.5 py-1 rounded text-xs">2021</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* SKILLS */}
        <motion.div variants={fade} transition={{ duration: 0.5 }} className="mb-24">
          <span className="label">03 — Skills</span>
          <h2 className="text-3xl font-heading font-bold tracking-tight mt-4 mb-8">Technical Toolbox</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {skills.map((g) => (
              <Card key={g.category}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Wrench size={14} className="text-primary" />
                    <h3 className="font-heading font-bold text-sm">{g.category}</h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map(s => <span key={s} className="tag">{s}</span>)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* CERTIFICATIONS & SOFT SKILLS */}
        <motion.div variants={fade} transition={{ duration: 0.5 }}>
          <span className="label">04 — Certifications & More</span>
          <h2 className="text-3xl font-heading font-bold tracking-tight mt-4 mb-8">Certifications & Capabilities</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <div className="p-7">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <Award size={18} />
                  </div>
                  <h3 className="font-heading font-bold text-base">Certifications</h3>
                </div>
                <ul className="space-y-2.5 text-sm text-muted">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> NPTEL SWAYAM – Introduction to Graphic Design</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> NPTEL SWAYAM – Data Structures and Algorithms</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> Full Stack Web Development Certification</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> Coursera Certifications</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent" /> Infosys Springboard</li>
                </ul>
              </div>
            </Card>

            <Card>
              <div className="p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Languages size={18} />
                    </div>
                    <h3 className="font-heading font-bold text-base">Languages & Soft Skills</h3>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs label mb-1.5">Languages</p>
                    <p className="text-sm text-muted">English (Fluent) · Hindi (Fluent) · Kannada (Fluent)</p>
                  </div>
                  <div>
                    <p className="text-xs label mb-1.5">Core Strengths</p>
                    <p className="text-sm text-muted leading-relaxed">
                      Problem-Solving, Critical Thinking, Teamwork, Communication, Adaptability, Time Management, Collaboration, and Creativity.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

      </motion.div>
    </div>
  );
}
