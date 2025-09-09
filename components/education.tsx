"use client"

import { motion } from "framer-motion"
import { HexagonCard } from "./hexagon-card"

const education = [
  {
    degree: "Master's in Web Science",
    institution: "University of Technology",
    period: "2023 - Present",
    description:
      "Advanced studies in web technologies, data science, and digital systems. Focus on emerging web standards and semantic web technologies.",
    coursework: [
      "Advanced Web Development",
      "Data Mining and Analytics",
      "Semantic Web Technologies",
      "Human-Computer Interaction",
    ],
  },
  {
    degree: "Bachelor of Computer Science",
    institution: "State University",
    period: "2015 - 2019",
    description:
      "Comprehensive computer science education with focus on software engineering, algorithms, and database systems.",
    coursework: [
      "Software Engineering",
      "Database Systems",
      "Algorithms and Data Structures",
      "Object-Oriented Programming",
    ],
  },
]

export function Education() {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
            Education
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)]">
            Academic background and continuous learning journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <HexagonCard key={edu.degree} delay={index * 0.2}>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2 font-[family-name:var(--font-space-grotesk)]">
                    {edu.degree}
                  </h3>
                  <p className="text-accent font-medium mb-1 font-[family-name:var(--font-dm-sans)]">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-muted-foreground font-[family-name:var(--font-dm-sans)]">{edu.period}</p>
                </div>
                <p className="text-muted-foreground leading-relaxed font-[family-name:var(--font-dm-sans)]">
                  {edu.description}
                </p>
                <div>
                  <h4 className="text-sm font-semibold text-card-foreground mb-2 font-[family-name:var(--font-space-grotesk)]">
                    Key Coursework:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </HexagonCard>
          ))}
        </div>
      </div>
    </section>
  )
}
