"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";


const projects = [
  {
    id: "saas",
    title: "SaaS Platform",
    description: "Developed a scalable SaaS platform using Next.js, React.js, and TypeScript with a responsive UI using Tailwind CSS.",
    tags: ["Next.js", "React.js", "TypeScript", "TanStack Query", "Redux Toolkit", "Tailwind CSS", "PostgreSQL"],
    image: "/project-saas.jpg",
    highlights: [
      "Server state management",
      "API/data handling",
      "Global state management",
      "PostgreSQL integration",
      "Responsive interface",
      "TypeScript development",
    ],
    type: "saas" as const,
    overview: "A comprehensive SaaS platform built to handle complex data operations and state management efficiently. The architecture focuses on separating server state from client state while maintaining a highly responsive and modern user interface.",
    implementation: "Utilized Next.js App Router for server-side rendering and routing. TanStack Query was implemented for robust server state management, caching, and data synchronization, while Redux Toolkit handles complex global client state. The UI was built from the ground up using Tailwind CSS for a fully responsive, custom design system.",
    challenges: "Managing complex data relationships and ensuring optimal performance with frequent API updates. Solved by implementing aggressive caching strategies with TanStack Query and optimizing React re-renders.",
  },
  {
    id: "mobile",
    title: "Mood-Based English Learning App",
    description: "Developed a mood-based English learning Android app using Flutter and Firebase to personalize practice content based on the user's emotional state.",
    tags: ["Flutter", "Firebase", "Cloud Firestore"],
    image: "/project-mobile.jpg",
    highlights: [
      "Personalized learning",
      "Mood-based content",
      "Firebase integration",
      "Cloud Firestore",
      "Learning progress tracking",
    ],
    type: "mobile" as const,
    overview: "An innovative mobile application that adapts its educational content based on the user's current mood. By providing context-aware learning materials, it increases user engagement and retention.",
    implementation: "Built using Flutter for a smooth cross-platform experience. Firebase Authentication manages user sessions, while Cloud Firestore serves as the real-time NoSQL database to securely store user progress, mood history, and personalized curriculum paths.",
    challenges: "Designing an intuitive UI that adapts to different emotional states without being overwhelming. Implemented a dynamic theming system in Flutter that subtly changes based on the selected mood.",
  },
  {
    id: "todo",
    title: "TODO Application",
    description: "Developed a responsive TODO application with complete CRUD functionality, API integration, and data synchronization.",
    tags: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
    image: "/project-todo.jpg",
    highlights: [
      "Complete CRUD operations",
      "PHP RESTful APIs",
      "MySQL database",
      "Data synchronization",
      "Responsive UI",
      "Git version control",
    ],
    type: "todo" as const,
    overview: "A full-stack task management application demonstrating end-to-end development capabilities from database design to frontend implementation.",
    implementation: "The frontend is a modern React application built with Next.js and styled with Tailwind CSS. It communicates via REST API with a custom PHP backend, which securely interfaces with a MySQL database for persistent storage.",
    challenges: "Ensuring data consistency between the client state and the MySQL database during rapid user interactions. Solved by implementing optimistic UI updates with robust error handling and rollback mechanisms.",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4 uppercase"
          >
            Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            A selection of projects built using modern web and mobile technologies.
          </motion.p>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col lg:flex-row gap-12 lg:gap-16 items-center ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Visual Side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10" />
                <div className="w-full h-64 sm:h-80 md:h-96 relative rounded-2xl overflow-hidden border border-border shadow-2xl transition-all duration-500">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  
                  {/* Subtle overlay gradient to match dark UI */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
                </div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-3">
                    {project.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-secondary/50 font-medium">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="pt-4 space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Key Highlights</h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center text-sm font-medium text-foreground/80">
                        <CheckCircle2 className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <a
                    href="https://github.com/gunalifrancis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 rounded-full group px-8"
                  >
                    View Details
                    <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
