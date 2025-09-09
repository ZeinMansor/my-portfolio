"use client"

import { motion } from "framer-motion"
import { HexagonCard } from "./hexagon-card"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution built with Spring Boot and React, featuring user authentication, payment processing, and inventory management.",
    tech: ["Java", "Spring Boot", "React.js", "Oracle DB"],
    github: "#",
    demo: "#",
  },
  {
    title: "Task Management System",
    description:
      "Enterprise task management application with real-time collaboration, role-based access control, and advanced reporting features.",
    tech: ["Java", "Spring Boot", "TypeScript", "REST APIs"],
    github: "#",
    demo: "#",
  },
  {
    title: "Data Analytics Dashboard",
    description:
      "Interactive dashboard for business intelligence with real-time data visualization, custom reports, and automated insights.",
    tech: ["React.js", "Oracle DB", "Spring Boot", "TypeScript"],
    github: "#",
    demo: "#",
  },
  {
    title: "Microservices Architecture",
    description:
      "Scalable microservices system with service discovery, API gateway, and distributed caching for high-performance applications.",
    tech: ["Java", "Spring Boot", "REST APIs", "Oracle DB"],
    github: "#",
    demo: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)]">
            A showcase of my recent work and technical achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <HexagonCard key={project.title} delay={index * 0.1}>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed font-[family-name:var(--font-dm-sans)]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-accent/20 text-accent text-sm rounded-full font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 pt-2">
                  <motion.a
                    href={project.github}
                    className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={18} />
                    <span className="text-sm font-medium">Code</span>
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Demo</span>
                  </motion.a>
                </div>
              </div>
            </HexagonCard>
          ))}
        </div>
      </div>
    </section>
  )
}
