"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Server, Smartphone, Globe, Cpu, Layers, MonitorSmartphone, ShieldCheck, Building2, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

const projects = [
  {
    id: 1,
    title: 'Vipram Properties',
    type: 'client' as const,
    subType: 'Client Project – Real Estate Platform',
    icon: <Building2 size={44} strokeWidth={1.5} />,
    summary: 'A complete property discovery, management, and growth platform designed for modern real estate advisory covering Udupi and Dakshina Kannada. Features verified property listings, 2D/3D interactive maps with project boundary calculations, individual plot/unit management, smart property search & side-by-side comparison, Google Maps landmark proximity, automated WhatsApp site-visit booking, and CRM sales pipelines.',
    tech: ['React.js', 'Next.js', 'Tailwind CSS', 'Google Maps API', 'Node.js', 'REST APIs', 'WhatsApp Integration'],
    role: 'Full Stack & Web Developer',
    isPrivate: true,
    liveUrl: 'https://vipramproperties.in/',
  },
  {
    id: 2,
    title: 'ANI Marketplace App & Website',
    type: 'client' as const,
    subType: 'Client Project – Startup Venture',
    icon: <MonitorSmartphone size={44} strokeWidth={1.5} />,
    summary: 'A full-scale marketplace ecosystem consisting of a mobile application and responsive web platform for Artist Network International. Implemented user authentication, product catalogs, order workflows, and secure payment gateway integrations with Razorpay and Stripe. Backend powered by Node.js and PostgreSQL for robust transaction handling.',
    tech: ['Flutter', 'React.js', 'Node.js', 'PostgreSQL', 'Razorpay', 'Stripe', 'REST APIs'],
    role: 'Full Stack & App Developer',
    isPrivate: true,
    liveUrl: 'https://artistnetworkinternational.com/',
  },
  {
    id: 3,
    title: 'Climate Craft Website',
    type: 'client' as const,
    subType: 'Client Project – Startup Venture',
    icon: <Globe size={44} strokeWidth={1.5} />,
    summary: 'Designed and developed a professional responsive website for Climate Craft to present its products, services, and sustainable business solutions. Implemented structured product showcases, responsive grid layouts, intuitive navigation, interactive elements, and high-performance mobile-friendly frontend components.',
    tech: ['React.js', 'Tailwind CSS', 'Responsive Web Design', 'JavaScript', 'UI/UX'],
    role: 'Frontend Developer & UI/UX',
    isPrivate: true,
    liveUrl: 'https://climatecraft.in/',
  },
  {
    id: 4,
    title: 'Telephone Card Recharge Application',
    type: 'client' as const,
    subType: 'Client Project – Vithsutra Technologies',
    icon: <Smartphone size={44} strokeWidth={1.5} />,
    summary: 'Developed a recharge application for telephone and RFID card balance management with login, recharge workflows, and transaction handling. Implemented Firebase-backed authentication, balance updates, recharge operations, and application data handling.',
    tech: ['Flutter', 'Firebase', 'Dart', 'RFID / Auth', 'Transaction Management'],
    role: 'App Developer (Internship)',
    isPrivate: true,
  },
  {
    id: 5,
    title: 'Attendance Management Website',
    type: 'client' as const,
    subType: 'Client Project – College',
    icon: <Layers size={44} strokeWidth={1.5} />,
    summary: 'Developed an attendance management website with dashboard and administrative workflows for tracking, monitoring, and managing attendance records. Features intuitive reporting, student & staff log tracking, and role-based permissions.',
    tech: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'Dashboard UI'],
    role: 'Full Stack Developer',
    isPrivate: true,
  },
  {
    id: 6,
    title: 'Permission Management Portal',
    type: 'client' as const,
    subType: 'Client Project – College',
    icon: <ShieldCheck size={44} strokeWidth={1.5} />,
    summary: 'Developed a student permission request and approval portal with request submission, approval workflows, and user-interface design support. Connects students, Heads of Departments (HOD), and wardens through automated permission tracking.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'UI/UX Design'],
    role: 'UI/UX & Frontend Developer',
    isPrivate: true,
  },
  {
    id: 7,
    title: 'ForenAdb – Android Mobile Forensics Platform',
    type: 'academic' as const,
    subType: 'Academic Research Project',
    icon: <Server size={44} strokeWidth={1.5} />,
    summary: 'Developed a mobile forensics platform for extracting and analyzing Android device data through ADB-based communication workflows. Implemented forensic data handling, evidence integrity verification using SHA-256 hashing, and automated dashboard and report generation workflows.',
    tech: ['Python', 'Flask', 'SQLite', 'ADB', 'Evidence Hashing', 'ReportLab'],
    role: 'Developer & Researcher',
    isPrivate: false,
    github: 'https://github.com/likith9844/ForenAdb',
  },
  {
    id: 8,
    title: 'Sign Language Translation System',
    type: 'academic' as const,
    subType: 'Academic Research Project',
    icon: <Cpu size={44} strokeWidth={1.5} />,
    summary: 'Developed an AI sign language translation system that processes gestures and converts them into understandable output for accessibility-focused communication. Applied computer vision and machine learning techniques to gesture recognition and real-time interaction workflows.',
    tech: ['Python', 'OpenCV', 'Machine Learning', 'TensorFlow', 'MediaPipe'],
    role: 'ML & Computer Vision Developer',
    isPrivate: false,
    github: 'https://github.com/likith9844/SignLanguageTranslator',
  }
];

type FilterType = 'all' | 'client' | 'academic';

const filters: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'client', label: 'Client & Startup Work' },
  { key: 'academic', label: 'Academic & AI Research' },
];

export default function Projects() {
  const [filter, setFilter] = useState<FilterType>('all');
  const filteredProjects = projects.filter(p => filter === 'all' || p.type === filter);

  return (
    <div className="container mx-auto px-5 sm:px-6 lg:px-8 pt-32 pb-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <span className="label">01 — Portfolio</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mt-4 mb-4">
            Featured Projects
          </h1>
          <p className="text-muted max-w-2xl">
            A comprehensive look into my software development journey — encompassing live client platforms, startup ventures, industry internship applications, and AI-driven academic research.
          </p>
          <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent mt-6" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                filter === f.key
                  ? 'bg-primary/10 text-primary border border-primary/25 shadow-sm'
                  : 'bg-surface border border-border-color text-muted hover:text-foreground hover:border-primary/15'
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="label hidden sm:flex items-center ml-auto">
            {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
              >
                <div className="card-accent group overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    
                    {/* Visual / Icon Area */}
                    <div className="md:w-[22rem] bg-[#141413] border-b md:border-b-0 md:border-r border-border-color p-8 flex flex-col items-center justify-center shrink-0 relative overflow-hidden h-64 md:h-auto">
                       
                       {/* Animated Glow Background */}
                       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(224,122,95,0.06),transparent_60%)] group-hover:bg-[radial-gradient(circle_at_50%_50%,rgba(224,122,95,0.12),transparent_70%)] transition-all duration-700" />
                       <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors duration-700" />
                       
                       {/* Floating 3D-like Icon Container */}
                       <motion.div 
                         className="relative z-10 w-28 h-28 rounded-3xl bg-surface border border-border-color flex items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.4)] group-hover:shadow-[0_16px_48px_rgba(224,122,95,0.15)] group-hover:border-primary/30 transition-all duration-500"
                         whileHover={{ scale: 1.05, rotate: [-1, 1, 0] }}
                       >
                          {/* Inner glowing ring */}
                          <div className="absolute inset-2 rounded-2xl border border-primary/10 group-hover:border-primary/20 transition-colors duration-500" />
                          <div className="text-muted group-hover:text-primary transition-colors duration-500 drop-shadow-lg">
                            {project.icon}
                          </div>
                       </motion.div>
                       
                       <div className="absolute top-4 left-4 z-20">
                        <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-md uppercase tracking-wider ${
                          project.type === 'client'
                            ? 'bg-primary/10 text-primary border border-primary/20'
                            : 'bg-secondary/10 text-secondary border border-secondary/20'
                        }`}>
                          {project.type === 'client' ? 'Client' : 'Academic'}
                        </span>
                      </div>
                      
                      {project.liveUrl ? (
                        <div className="absolute top-4 right-4 z-20 bg-primary/10 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1.5 text-[10px] font-semibold border border-primary/30 text-primary">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                          <span className="uppercase tracking-wider">Live Platform</span>
                        </div>
                      ) : project.isPrivate ? (
                        <div className="absolute top-4 right-4 z-20 bg-surface/80 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1.5 text-[10px] font-medium border border-border-color">
                          <Lock size={10} className="text-accent" />
                          <span className="text-muted uppercase tracking-wider">Private</span>
                        </div>
                      ) : null}
                    </div>

                    {/* Content Area */}
                    <div className="p-7 md:p-9 flex flex-col flex-grow">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted hover:text-primary transition-colors"
                              title="Open Live Website"
                            >
                              <ExternalLink size={18} />
                            </a>
                          )}
                        </div>
                        <span className="text-xs text-muted/70 font-mono">{project.subType}</span>
                      </div>
                      
                      <p className="label mb-4 text-primary font-medium text-xs">{project.role}</p>
                      <p className="text-muted text-sm leading-relaxed mb-6 max-w-3xl flex-grow">
                        {project.summary}
                      </p>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-5 border-t border-border-color">
                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map(tech => (
                            <span key={tech} className="tag">{tech}</span>
                          ))}
                        </div>

                        {/* Links */}
                        <div className="shrink-0 flex items-center gap-3 flex-wrap">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-sm font-medium text-background bg-primary hover:bg-primary/90 transition-all border border-primary px-4 py-2 rounded-lg shadow-sm"
                            >
                              <ExternalLink size={15} /> Visit Website
                            </a>
                          )}

                          {!project.isPrivate && project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors border border-border-color px-4 py-2 rounded-lg bg-surface hover:bg-surface-hover"
                            >
                              <GithubIcon size={16} /> View Source
                            </a>
                          )}

                          {project.isPrivate && !project.liveUrl && (
                            <span className="inline-flex items-center gap-2 text-xs text-muted/50 font-mono bg-surface-hover px-4 py-2 rounded-lg border border-border-color">
                              <Lock size={12} /> CLIENT CONFIDENTIAL
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
