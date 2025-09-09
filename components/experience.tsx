"use client"

import { motion } from "framer-motion"
import { HexagonCard } from "./hexagon-card"

const experiences = [
  {
    title: "Senior Software Engineer",
    company: "Tech Solutions Inc.",
    period: "2022 - Present",
    description:
      "Lead development of enterprise applications using Java and Spring Boot. Mentor junior developers and architect scalable solutions.",
    achievements: [
      "Improved system performance by 40% through database optimization",
      "Led a team of 5 developers on critical projects",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
    ],
  },
  {
    title: "Software Engineer",
    company: "Digital Innovations Ltd.",
    period: "2020 - 2022",
    description:
      "Developed full-stack applications with React.js frontend and Spring Boot backend. Collaborated with cross-functional teams.",
    achievements: [
      "Built responsive web applications serving 10k+ users",
      "Integrated third-party APIs and payment systems",
      "Reduced bug reports by 35% through comprehensive testing",
    ],
  },
  {
    title: "Junior Software Developer",
    company: "StartUp Dynamics",
    period: "2019 - 2020",
    description:
      "Started career developing web applications and learning enterprise development practices. Focused on Java backend development.",
    achievements: [
      "Contributed to 3 major product releases",
      "Learned Oracle DB administration and optimization",
      "Participated in agile development processes",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
            Work Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)]">
            My professional journey and key accomplishments
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <HexagonCard key={exp.title} delay={index * 0.2}>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1">
                  <h3 className="text-xl font-bold text-card-foreground mb-2 font-[family-name:var(--font-space-grotesk)]">
                    {exp.title}
                  </h3>
                  <p className="text-accent font-medium mb-1 font-[family-name:var(--font-dm-sans)]">{exp.company}</p>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">{exp.period}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-muted-foreground mb-4 leading-relaxed font-[family-name:var(--font-dm-sans)]">
                    {exp.description}
                  </p>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                          {achievement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </HexagonCard>
          ))}
        </div>
      </div>
    </section>
  )
}
