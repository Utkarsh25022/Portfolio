"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Eye, Shield, FileText, Brain, Scan, ImageIcon } from "lucide-react";

const projects = [
  {
    title: "Image Authenticity Verification Platform",
    description:
      "A multi-layer image verification system combining Error Level Analysis (ELA), morph detection, human face detection, and semantic mismatch analysis to identify manipulated images.",
    longDescription:
      "Developed a comprehensive image verification system that processes over 500+ test images through multiple detection algorithms. The platform uses weighted decision logic aggregating outputs from 5 detection models to generate a final authenticity verdict, improving manipulation detection reliability by 30% compared to single-model evaluation.",
    icon: Shield,
    highlights: [
      "Multi-layer verification with ELA, morph detection, and face detection",
      "Weighted decision logic from 5 detection models",
      "30% improvement in manipulation detection reliability",
      "Processed 500+ test images for validation",
    ],
    tech: ["Python", "OpenCV", "Deep Learning", "Computer Vision", "Flask"],
    liveLink: "#",
    featured: true,
  },
  {
    title: "AI Resume Analyzer Platform",
    description:
      "An NLP-based system that analyzes resumes and extracts structured candidate information automatically, reducing manual screening effort significantly.",
    longDescription:
      "Built an intelligent resume parsing system that processes over 100+ resume samples using natural language processing. Implemented keyword matching and validation logic that improved extraction accuracy to approximately 85% and reduced manual screening effort by 60%.",
    icon: FileText,
    highlights: [
      "NLP-based automatic information extraction",
      "Processed 100+ resume samples",
      "85% extraction accuracy achieved",
      "60% reduction in manual screening effort",
    ],
    tech: ["React", "Node.js", "Python", "NLP", "Firebase"],
    liveLink: "#",
    featured: true,
  },
  {
    title: "Analytics Automation Dashboard",
    description:
      "Real-time analytics platform integrating multiple data sources for business intelligence and automated reporting workflows.",
    longDescription:
      "Enterprise-grade analytics platform built during CarDekho internship that integrates Google Analytics API with MySQL databases. Features dynamic filtering, automated report generation, and secure VPN-based data access with role-based controls.",
    icon: Brain,
    highlights: [
      "Google Analytics API integration",
      "Real-time data processing pipeline",
      "70% reduction in manual reporting",
      "40% faster dashboard response time",
    ],
    tech: ["React", "Node.js", "MySQL", "Google Analytics API"],
    featured: false,
  },
  {
    title: "Online Examination Platform",
    description:
      "Secure digital examination system with automated evaluation, role-based access, and performance analytics for educational institutions.",
    longDescription:
      "Comprehensive examination platform developed for Narayana Group supporting 200+ concurrent students. Features role-based access for students, mentors, and admins, with automated evaluation and detailed performance analytics dashboards.",
    icon: Scan,
    highlights: [
      "Supports 200+ concurrent students",
      "Role-based access control system",
      "80% reduction in manual evaluation",
      "50% faster result generation",
    ],
    tech: ["React", "Node.js", "Express.js", "MySQL", "Firebase"],
    featured: false,
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={project.featured ? "md:col-span-2 lg:col-span-1" : ""}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10"
        style={{ transformStyle: "preserve-3d", transition: "transform 0.1s ease" }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="p-3 rounded-xl bg-primary/10 text-primary transition-all duration-300"
            style={{
              transform: isHovered ? "translateZ(20px)" : "translateZ(0)",
            }}
          >
            <project.icon className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-2">
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                aria-label="View live project"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            transform: isHovered ? "translateZ(30px)" : "translateZ(0)",
            transition: "transform 0.3s ease",
          }}
        >
          <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Highlights */}
          <ul className="space-y-2 mb-4">
            {project.highlights.slice(0, 3).map((highlight, hIndex) => (
              <li
                key={hIndex}
                className="flex items-start gap-2 text-xs text-muted-foreground"
              >
                <span className="mt-1 w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-mono rounded-full bg-secondary text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div
            className="absolute -top-3 -right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full"
            style={{
              transform: isHovered ? "translateZ(40px)" : "translateZ(0)",
              transition: "transform 0.3s ease",
            }}
          >
            Featured
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function Projects() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">
            Things I&apos;ve Built
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            From AI-powered verification systems to enterprise analytics platforms, here are some projects that showcase my skills.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/Utkarsh25022"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors border border-border group"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
            <ExternalLink className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
