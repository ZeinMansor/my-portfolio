"use client"

import { motion } from "framer-motion"
import { HexagonCard } from "./hexagon-card"

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)]">
            Passionate software engineer with 5 years of experience building scalable applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <HexagonCard delay={0.2}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed font-[family-name:var(--font-dm-sans)]">
                With 5 years of hands-on experience in software development, I specialize in building robust backend
                systems using Java and Spring Boot, while creating engaging user interfaces with React.js. My expertise
                extends to database design and optimization with Oracle DB.
              </p>
              <p className="text-muted-foreground leading-relaxed font-[family-name:var(--font-dm-sans)]">
                Currently pursuing a Master's degree in Web Science to deepen my understanding of modern web
                technologies and emerging trends in the digital landscape.
              </p>
            </div>
          </HexagonCard>

          <HexagonCard delay={0.4}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-card-foreground font-[family-name:var(--font-space-grotesk)]">
                What I Do
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                    Full-stack development with modern frameworks and technologies
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                    Database architecture and performance optimization
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground font-[family-name:var(--font-dm-sans)]">
                    System design and scalable application development
                  </p>
                </div>
              </div>
            </div>
          </HexagonCard>
        </div>
      </div>
    </section>
  )
}
