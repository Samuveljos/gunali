"use client";

import { motion, type Variants } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Download, Eye } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute inset-0 bg-grid-pattern -z-10 opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
      <div className="absolute top-1/3 -right-64 w-96 h-96 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column - Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col space-y-6 max-w-2xl"
          >
            <motion.div variants={itemVariants}>
              <Badge variant="secondary" className="px-3 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                AVAILABLE FOR OPPORTUNITIES
              </Badge>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-sm md:text-base font-semibold tracking-wider text-muted-foreground uppercase">
                HI, I AM
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent pb-2">
                Gunali Francis F
              </h1>
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground leading-[1.1]">
                A passionate <span className="text-cyan-400">Frontend Developer</span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                MCA graduate with hands-on experience building responsive applications using React.js, Next.js, TypeScript, JavaScript, and modern frontend technologies.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="#projects" className={cn(buttonVariants({ size: "lg" }), "rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90 border-0 shadow-lg shadow-blue-500/20")}>
                View Projects
              </Link>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full bg-transparent border-muted-foreground/30 hover:bg-muted/10")}>
                View Resume
              </a>
              <a href="/resume.pdf" download className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full bg-transparent border-muted-foreground/30 hover:bg-muted/10")}>
                Download Resume
              </a>
              <Link
                href="#contact"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full bg-transparent border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300")}
              >
                Contact Me
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none flex justify-center lg:justify-end mt-12 lg:mt-0"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[28rem] lg:h-[28rem] flex items-center justify-center">
              {/* Decorative Rings */}
              <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-4 rounded-full border border-dashed border-primary/30 animate-[spin_15s_linear_infinite_reverse]" />
              <div className="absolute -inset-8 rounded-full border border-primary/10" />
              
              {/* Glowing Background Blob */}
              <div className="absolute inset-0 bg-blue-500/40 rounded-full blur-3xl" />
              
              {/* Image Container */}
              <div className="relative w-[85%] h-[85%] rounded-full overflow-hidden border-[6px] border-[#0f172a] shadow-[0_0_50px_rgba(59,130,246,0.3)] ring-1 ring-blue-500/20">
                <Image
                  src="/profile.jpg"
                  alt="Gunali Francis F"
                  fill
                  priority
                  className="object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              
              {/* Floating Element - Optional */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 bg-card/80 backdrop-blur-md px-4 py-2 rounded-full border border-border shadow-lg flex items-center gap-2"
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm font-medium">Open to work</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
