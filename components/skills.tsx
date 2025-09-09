"use client"

import { motion } from "framer-motion"
import { HexagonCard } from "./hexagon-card"

const skills = [
  { name: "Java", level: 90, category: "Backend" },
  { name: "Spring Boot", level: 85, category: "Backend" },
  { name: "React.js", level: 80, category: "Frontend" },
  { name: "Oracle DB", level: 75, category: "Database" },
  { name: "TypeScript", level: 70, category: "Frontend" },
  { name: "REST APIs", level: 85, category: "Backend" },
]

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)]">
            Technologies and frameworks I work with to build exceptional software
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <HexagonCard key={skill.name} delay={index * 0.1}>
              <div className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      className="text-border"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      className="text-accent"
                      initial={{ strokeDasharray: "0 251.2" }}
                      whileInView={{
                        strokeDasharray: `${(skill.level / 100) * 251.2} 251.2`,
                      }}
                      transition={{ duration: 1.5, delay: index * 0.1 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-card-foreground">{skill.level}%</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-1 font-[family-name:var(--font-space-grotesk)]">
                  {skill.name}
                </h3>
                <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">{skill.category}</p>
              </div>
            </HexagonCard>
          ))}
        </div>
      </div>
    </section>
  )
}
