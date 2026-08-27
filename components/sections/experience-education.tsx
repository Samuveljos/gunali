"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Briefcase, GraduationCap, Award, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "CodeBind Technologies",
    location: "Chennai",
    date: "One-Month Project",
    project: "E-commerce Website",
    description: "Worked with HTML, CSS, JavaScript, and PHP during a full-stack e-commerce website project.",
  },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Sacred Heart College (Autonomous), Tirupattur",
    date: "Completed April 2026",
    grade: "CGPA: 8.2",
  },
  {
    degree: "Diploma in Cyber Security",
    institution: "Sacred Heart College (Autonomous), Tirupattur",
    date: "Completed April 2026",
    grade: "CGPA: 8.2",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Don Bosco College (Co-Ed), Yelagiri Hills, Tirupattur",
    date: "April 2024",
    grade: "CGPA: 8.0",
  },
];

const certifications = [
  {
    title: "Corporate Training Test (Aptitude)",
    issuer: "CodeBind Technologies, Chennai",
    date: "2025",
    type: "Certification",
  },
  {
    title: "National Level Workshop on React.js",
    issuer: "Sacred Heart College",
    date: "",
    type: "Workshop",
  },
  {
    title: "Workshop on Artificial Intelligence",
    issuer: "CodeBind Technologies, Chennai",
    date: "3 May 2025",
    type: "Workshop",
  },
];

export function ExperienceEducation() {
  return (
    <section id="experience" className="py-24 relative bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12">
          {/* Experience Column */}
          <div>
            <div className="flex items-center mb-10">
              <Briefcase className="w-8 h-8 mr-4 text-primary" />
              <h2 className="text-3xl font-bold tracking-tight">Experience</h2>
            </div>
            
            <div className="relative border-l border-border/50 ml-4 space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="relative pl-8"
                >
                  <div className="absolute -left-1.5 top-2 w-3 h-3 rounded-full bg-primary border-4 border-background" />
                  <Card className="p-6 bg-card border-border shadow-sm hover:border-primary/30 transition-colors">
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 mb-4 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{exp.company}</span>
                      <span>•</span>
                      <span>{exp.location}</span>
                      <span>•</span>
                      <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {exp.date}</span>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-3 mb-3 border border-border/50">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1">Project</span>
                      <span className="font-medium">{exp.project}</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Certifications Section */}
            <div className="mt-16">
              <div className="flex items-center mb-8">
                <Award className="w-8 h-8 mr-4 text-primary" />
                <h2 className="text-2xl font-bold tracking-tight">Certifications & Workshops</h2>
              </div>
              
              <div className="grid gap-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-border/50 bg-card hover:bg-muted/30 transition-colors gap-2">
                      <div>
                        <h4 className="font-medium text-foreground leading-tight">{cert.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                        <span className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground font-medium">
                          {cert.type}
                        </span>
                        {cert.date && <span className="text-xs text-muted-foreground whitespace-nowrap">{cert.date}</span>}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education Column */}
          <div id="education">
            <div className="flex items-center mb-10">
              <GraduationCap className="w-8 h-8 mr-4 text-primary" />
              <h2 className="text-3xl font-bold tracking-tight">Education</h2>
            </div>
            
            <div className="relative border-l border-border/50 ml-4 space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8"
                >
                  <div className="absolute -left-1.5 top-2 w-3 h-3 rounded-full bg-muted-foreground border-4 border-background" />
                  <div className="p-5 rounded-xl border border-border/50 bg-card hover:bg-muted/20 transition-colors group">
                    <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{edu.degree}</h3>
                    <p className="text-foreground/80 font-medium mt-1 mb-3">{edu.institution}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1.5" />
                        {edu.date}
                      </span>
                      <span className="font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
