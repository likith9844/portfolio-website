"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Printer, Mail, Phone, MapPin, Globe, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

export default function Resume() {

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Action bar — hidden on print */}
      <div className="no-print sticky top-16 z-40 glass border-b border-border-color">
        <div className="container mx-auto px-5 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-heading font-bold">Resume.pdf</h2>
            <p className="label text-[10px] mt-0.5">Likith S — Software Developer · Full-Stack · App · AI</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer size={14} /> <span className="hidden sm:inline">Save PDF / Print</span>
            </Button>
            <Button size="sm" asChild>
              <a href="/resume.pdf" download="Likith_S_Resume.pdf">
                <span className="hidden sm:inline">Download PDF</span>
              </a>
            </Button>
            <Button size="sm" asChild>
              <a href="mailto:likith.s.9844@gmail.com">
                <Mail size={14} /> <span className="hidden sm:inline">Hire Me</span>
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Resume content */}
      <div className="container mx-auto px-5 sm:px-6 lg:px-8 pt-10 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-[21.5cm] mx-auto"
        >
          <div className="card p-8 sm:p-12 print:p-0 print:border-none print:shadow-none print:bg-white text-foreground">

            {/* ─── Header ─── */}
            <div className="text-center mb-8 pb-6 border-b border-border-color print:border-gray-300">
              <h1 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight mb-2 print:text-black">
                LIKITH S
              </h1>
              <p className="text-base sm:text-lg font-heading font-semibold text-primary mb-3 print:text-blue-700">
                Software Developer · Full-Stack & App Developer · AI Engineer
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted print:text-gray-700 font-mono">
                <span className="flex items-center gap-1.5">
                  <MapPin size={12} /> Bangalore, India
                </span>
                <span className="hidden sm:inline text-border-color">|</span>
                <a href="tel:+919844844956" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <Phone size={12} /> +91-9844844956
                </a>
                <span className="hidden sm:inline text-border-color">|</span>
                <a href="mailto:likith.s.9844@gmail.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <Mail size={12} /> likith.s.9844@gmail.com
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted mt-2 print:text-gray-700 font-mono">
                <a href="https://github.com/likith9844" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <GithubIcon size={12} /> github.com/likith9844
                </a>
                <span className="hidden sm:inline text-border-color">|</span>
                <a href="https://www.linkedin.com/in/likith-s-2004-" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <LinkedinIcon size={12} /> linkedin.com/in/likith-s-2004-
                </a>
                <span className="hidden sm:inline text-border-color">|</span>
                <a href="https://portfolio-website-liki2.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                  <Globe size={12} /> portfolio-website-liki2.vercel.app
                </a>
              </div>
            </div>

            {/* ─── Professional Summary ─── */}
            <section className="mb-7">
              <h2 className="label text-primary mb-2.5 font-bold tracking-wider uppercase text-xs print:text-blue-700">
                Professional Summary
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed print:text-gray-800 text-justify">
                Software developer with hands-on experience in full-stack web and mobile application development, client-based software solutions, and academic engineering projects. Skilled in React, Node.js, Flutter, Python, PostgreSQL, Firebase, and REST APIs. Experience delivering client projects through internship and startup work, including marketplace applications, responsive business websites, recharge systems, and workflow-driven applications. Involved in an early-stage startup focused on software solutions, digital products, websites, mobile applications, and product development. Familiar with AI-assisted development, Docker, cloud technologies, and CI/CD workflows.
              </p>
            </section>

            {/* ─── Technical Skills ─── */}
            <section className="mb-7">
              <h2 className="label text-primary mb-3 font-bold tracking-wider uppercase text-xs print:text-blue-700">
                Technical Skills
              </h2>
              <div className="space-y-2 text-xs sm:text-sm">
                {[
                  { label: 'Programming Languages', items: 'JavaScript, Python, SQL, Dart, HTML' },
                  { label: 'Frameworks / Libraries', items: 'React.js, Node.js, Express.js, Flutter, Flask, Tailwind CSS, MERN Stack' },
                  { label: 'Web Development', items: 'HTML5, CSS3, Responsive Web Design, REST APIs, UI/UX Design' },
                  { label: 'Databases', items: 'MongoDB, PostgreSQL, Firebase, SQLite' },
                  { label: 'Tools', items: 'Git, GitHub, Docker, ADB, Figma' },
                  { label: 'Cloud & DevOps', items: 'AWS Cloud Computing, CI/CD Pipelines' },
                  { label: 'Concepts', items: 'Data Structures & Algorithms, Full-Stack Development, Mobile App Development, AI-assisted Development' },
                ].map((row) => (
                  <div key={row.label} className="flex flex-col sm:flex-row gap-0.5 sm:gap-4 border-b border-border-color/30 print:border-gray-200 pb-1.5 last:border-0">
                    <span className="font-semibold text-foreground w-48 shrink-0 print:text-black text-xs font-mono">{row.label}:</span>
                    <span className="text-muted print:text-gray-700 text-xs sm:text-sm">{row.items}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* ─── Professional Experience ─── */}
            <section className="mb-7">
              <h2 className="label text-primary mb-4 font-bold tracking-wider uppercase text-xs print:text-blue-700">
                Professional Experience
              </h2>
              
              <div className="space-y-6">
                {/* Startup */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1 gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-heading font-bold print:text-black">
                        Software Developer <span className="font-normal text-muted">| Early-Stage Startup</span>
                      </h3>
                      <p className="text-xs text-muted font-medium italic print:text-gray-600">Startup Venture (Name Yet to Be Finalized)</p>
                    </div>
                    <span className="font-mono text-xs shrink-0 text-muted print:text-gray-600 bg-surface-hover print:bg-transparent px-2 py-0.5 rounded">
                      Jul 2026 – Present
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-muted leading-relaxed print:text-gray-800 pl-1">
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Contribute to an early-stage startup focused on software solutions, web development, mobile applications, digital products, and technology-driven services.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Develop client-based projects, including marketplace applications and business websites, covering frontend development, backend integration, database workflows, responsive design, and application functionality.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Work on software development, UI/UX design, implementation, testing, debugging, automation, and technology research to develop solutions based on client requirements.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Currently involved in developing an early-stage product, including product planning, feature development, technical implementation, prototyping, and iterative development.</span>
                    </li>
                  </ul>
                </div>

                {/* Vithsutra */}
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-1 gap-1">
                    <div>
                      <h3 className="text-sm sm:text-base font-heading font-bold print:text-black">
                        Full Stack Developer & App Developer Intern
                      </h3>
                      <p className="text-xs text-muted font-medium italic print:text-gray-600">Vithsutra Technologies</p>
                    </div>
                    <span className="font-mono text-xs shrink-0 text-muted print:text-gray-600 bg-surface-hover print:bg-transparent px-2 py-0.5 rounded">
                      Dec 2025 – May 2026
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-muted leading-relaxed print:text-gray-800 pl-1">
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Contributed to client-based web and mobile application development, working on frontend interfaces, backend-connected modules, database operations, and application workflows.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Developed a telephone/RFID card recharge application using Flutter and Firebase, implementing authentication, balance management, recharge workflows, and transaction handling.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Worked on multiple website development projects, including attendance management and permission management systems, involving responsive interfaces and workflow-based functionality.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 print:bg-blue-600" />
                      <span>Implemented and refined features using JavaScript, React, Flutter, Firebase, and related technologies while assisting with debugging, testing, and development tasks.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ─── Projects ─── */}
            <section className="mb-7">
              <h2 className="label text-primary mb-4 font-bold tracking-wider uppercase text-xs print:text-blue-700">
                Projects
              </h2>

              <div className="space-y-4">
                {/* Client Projects */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase text-muted tracking-wider mb-2 print:text-gray-700">
                    Client Projects
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-bold print:text-black">Vipram Properties – Real Estate Platform</h4>
                          <span className="text-[11px] text-muted font-mono print:text-gray-600">[React.js, Next.js, Google Maps API, Tailwind CSS, Node.js]</span>
                        </div>
                        <a href="https://vipramproperties.in/" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary hover:underline font-mono inline-flex items-center gap-1">
                          vipramproperties.in <ExternalLink size={10} />
                        </a>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-muted leading-relaxed print:text-gray-800 pl-1">
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Designed and developed a complete property discovery and management platform covering property listings, unit/plot management, and buyer-seller workflows in Udupi & Dakshina Kannada.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Implemented interactive Google Maps integration with project boundary calculations, landmark proximity, and side-by-side property comparison.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Integrated automated WhatsApp enquiry flows, property valuation estimation, and CRM sales pipeline tracking.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-bold print:text-black">ANI Marketplace App & Website</h4>
                          <span className="text-[11px] text-muted font-mono print:text-gray-600">[Flutter, React.js, Node.js, PostgreSQL]</span>
                        </div>
                        <a href="https://artistnetworkinternational.com/" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary hover:underline font-mono inline-flex items-center gap-1">
                          artistnetworkinternational.com <ExternalLink size={10} />
                        </a>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-muted leading-relaxed print:text-gray-800 pl-1">
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Developed a marketplace ecosystem consisting of a mobile application and web platform with authentication, product workflows, and payment integration.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Implemented frontend interfaces, backend-connected features, database operations, and transaction workflows using REST APIs.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Worked with payment integration technologies including Razorpay and Stripe.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-bold print:text-black">Climate Craft Website</h4>
                          <span className="text-[11px] text-muted font-mono print:text-gray-600">[React.js, Tailwind CSS, Responsive Web Design]</span>
                        </div>
                        <a href="https://climatecraft.in/" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary hover:underline font-mono inline-flex items-center gap-1">
                          climatecraft.in <ExternalLink size={10} />
                        </a>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-muted leading-relaxed print:text-gray-800 pl-1">
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Designed and developed a professional responsive website for Climate Craft to present its products, services, and business solutions.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Implemented structured product sections, responsive layouts, navigation, interactive elements, and mobile-friendly frontend components.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Focused on user-friendly interface design, responsive behavior, and professional website presentation.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Internship Projects */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase text-muted tracking-wider mb-2 print:text-gray-700">
                    Internship Projects
                  </h3>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h4 className="text-sm font-bold print:text-black">Telephone Card Recharge Application</h4>
                        <span className="text-[11px] text-muted font-mono print:text-gray-600">[Flutter, Firebase]</span>
                      </div>
                      <span className="text-[11px] text-muted italic font-mono">Client Project – Vithsutra Technologies</span>
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs text-muted leading-relaxed print:text-gray-800 pl-1">
                      <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Developed a recharge application for telephone/RFID card balance management with login, recharge workflows, and transaction handling.</li>
                      <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Implemented Firebase-backed authentication, balance updates, recharge operations, and application data handling.</li>
                    </ul>
                  </div>
                </div>

                {/* Additional Projects */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase text-muted tracking-wider mb-2 print:text-gray-700">
                    Additional Projects
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-bold print:text-black">Attendance Management Website</h4>
                          <span className="text-[11px] text-muted font-mono print:text-gray-600">[React.js, Node.js]</span>
                        </div>
                        <span className="text-[11px] text-muted italic font-mono">Client Project – College</span>
                      </div>
                      <p className="mt-1 text-xs text-muted leading-relaxed print:text-gray-800">
                        Developed an attendance management website with dashboard and administrative workflows for tracking, monitoring, and managing attendance records.
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-bold print:text-black">Permission Management Portal</h4>
                          <span className="text-[11px] text-muted font-mono print:text-gray-600">[HTML, CSS, JavaScript, Figma]</span>
                        </div>
                        <span className="text-[11px] text-muted italic font-mono">Client Project – College</span>
                      </div>
                      <p className="mt-1 text-xs text-muted leading-relaxed print:text-gray-800">
                        Developed a student permission request and approval portal with request submission, approval workflows, and user-interface design support.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Academic Projects */}
                <div>
                  <h3 className="text-xs font-mono font-bold uppercase text-muted tracking-wider mb-2 print:text-gray-700">
                    Academic Projects
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-bold print:text-black">ForenAdb – Android Mobile Forensics Platform</h4>
                          <span className="text-[11px] text-muted font-mono print:text-gray-600">[Python, Flask, SQLite, ADB]</span>
                        </div>
                        <a href="https://github.com/likith9844/ForenAdb" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary hover:underline font-mono inline-flex items-center gap-1">
                          GitHub Repo <ExternalLink size={10} />
                        </a>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-muted leading-relaxed print:text-gray-800 pl-1">
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Developed a mobile forensics platform for extracting and analyzing Android device data through ADB-based communication workflows.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Implemented forensic data handling, evidence integrity verification, and dashboard/report generation workflows.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-bold print:text-black">Sign Language Translation System</h4>
                          <span className="text-[11px] text-muted font-mono print:text-gray-600">[Python, OpenCV, Machine Learning]</span>
                        </div>
                        <a href="https://github.com/likith9844/SignLanguageTranslator" target="_blank" rel="noopener noreferrer" className="text-[11px] text-primary hover:underline font-mono inline-flex items-center gap-1">
                          GitHub Repo <ExternalLink size={10} />
                        </a>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-muted leading-relaxed print:text-gray-800 pl-1">
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Developed a sign language translation system that processes gestures and converts them into understandable output for accessibility-focused communication.</li>
                        <li className="flex gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-primary/70 shrink-0" />Applied computer vision and machine learning techniques to gesture recognition and real-time interaction workflows.</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* ─── Education ─── */}
            <section className="mb-7">
              <h2 className="label text-primary mb-3 font-bold tracking-wider uppercase text-xs print:text-blue-700">
                Education
              </h2>
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <div>
                    <h3 className="text-sm font-heading font-bold print:text-black">Alva&apos;s Institute of Engineering and Technology</h3>
                    <p className="text-xs text-muted">Bachelor of Engineering in Computer Science and Engineering</p>
                    <p className="text-xs text-muted font-mono">Moodbidri, Karnataka</p>
                  </div>
                  <div className="sm:text-right mt-1 sm:mt-0">
                    <span className="font-mono text-xs text-muted print:text-gray-600 block">2023 – 2027</span>
                    <span className="text-xs font-semibold text-primary print:text-blue-700 font-mono">CGPA: 8.9/10</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-t border-border-color/30 print:border-gray-200 pt-2">
                  <div>
                    <h3 className="text-sm font-heading font-bold print:text-black">Base PU College</h3>
                    <p className="text-xs text-muted">Class XII, State Board · Rajajinagar, Bangalore</p>
                  </div>
                  <div className="sm:text-right mt-1 sm:mt-0">
                    <span className="font-mono text-xs text-muted print:text-gray-600 block">2023</span>
                    <span className="text-xs font-semibold text-foreground print:text-black font-mono">83.33%</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between border-t border-border-color/30 print:border-gray-200 pt-2">
                  <div>
                    <h3 className="text-sm font-heading font-bold print:text-black">Aryan Presidency School</h3>
                    <p className="text-xs text-muted">Class X, ICSE Board · Nagarbhavi, Bangalore</p>
                  </div>
                  <div className="sm:text-right mt-1 sm:mt-0">
                    <span className="font-mono text-xs text-muted print:text-gray-600 block">2021</span>
                    <span className="text-xs font-semibold text-foreground print:text-black font-mono">85.7%</span>
                  </div>
                </div>
              </div>
            </section>

            {/* ─── Certifications ─── */}
            <section className="mb-7">
              <h2 className="label text-primary mb-2.5 font-bold tracking-wider uppercase text-xs print:text-blue-700">
                Certifications
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-muted print:text-gray-800">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>NPTEL SWAYAM – Introduction to Graphic Design</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>NPTEL SWAYAM – Data Structures and Algorithms</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Full Stack Web Development Certification</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Coursera Certifications</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>Infosys Springboard</span>
                </li>
              </ul>
            </section>

            {/* ─── Soft Skills & Languages & Interests ─── */}
            <section className="pt-2 border-t border-border-color/40 print:border-gray-300 space-y-3">
              <div className="text-xs">
                <span className="font-bold text-foreground print:text-black font-mono">Soft Skills: </span>
                <span className="text-muted print:text-gray-800">Problem-Solving · Critical Thinking · Teamwork · Communication · Adaptability · Time Management · Collaboration · Creativity</span>
              </div>
              <div className="text-xs">
                <span className="font-bold text-foreground print:text-black font-mono">Languages: </span>
                <span className="text-muted print:text-gray-800">English (Fluent) · Hindi (Fluent) · Kannada (Fluent)</span>
              </div>
              <div className="text-xs">
                <span className="font-bold text-foreground print:text-black font-mono">Professional Interests: </span>
                <span className="text-muted print:text-gray-800">Full-Stack Development · Mobile Application Development · Software Engineering · AI-assisted Development · Cloud Technologies · Automation · Digital Product Development</span>
              </div>
            </section>

          </div>
        </motion.div>
      </div>
    </>
  );
}
