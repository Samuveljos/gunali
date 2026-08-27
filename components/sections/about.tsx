"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Smartphone } from "lucide-react";

const profileStats = [
  { label: "Degree", value: "MCA" },
  { label: "Focus", value: "Frontend Development" },
  { label: "Core Stack", value: "React + Next.js" },
  { label: "Language", value: "TypeScript" },
  { label: "Mobile", value: "Flutter Exposure" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="sticky top-32"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Building with <span className="text-primary">purpose,</span> not just code.
            </h2>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              As a Master of Computer Applications (MCA) graduate, I specialize in crafting engaging, responsive, and performant frontend experiences. My foundation in computer science principles drives my approach to writing clean, maintainable code.
            </p>
            <p>
              I focus on building modern web applications using <strong>React.js, Next.js, and TypeScript</strong>. From complex state management with Redux Toolkit and TanStack Query to seamless API and data integration, I ensure that the applications I build are both robust and scalable.
            </p>
            <p>
              While my primary expertise lies in frontend web development and responsive UI design, I also maintain a strong interest in cross-platform mobile development, having gained hands-on exposure to <strong>Flutter</strong> and Firebase.
            </p>
          </motion.div>
        </div>

        {/* Quick Profile Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24"
        >
          <Card className="p-8 border-border bg-card shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 divide-x divide-border/50">
              {profileStats.map((stat, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center justify-center text-center ${
                    index !== 0 ? "pl-8" : ""
                  } ${index === 2 ? "col-span-2 md:col-span-1" : ""} ${
                    index > 2 ? "hidden md:flex" : ""
                  } ${index > 3 ? "lg:flex" : ""}`}
                >
                  <span className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <span className="text-xl font-bold text-foreground">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
            {/* Mobile fallback for hidden items */}
            <div className="mt-8 grid grid-cols-2 gap-8 md:hidden">
              {profileStats.slice(3).map((stat, index) => (
                <div key={index} className="flex flex-col items-center justify-center text-center">
                  <span className="text-sm font-medium text-muted-foreground mb-2 uppercase tracking-wider">
                    {stat.label}
                  </span>
                  <span className="text-xl font-bold text-foreground">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
