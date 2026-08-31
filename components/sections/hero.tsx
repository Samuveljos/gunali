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
            <motion.div variants={itemVariants} className="relative inline-flex items-center">
              {/* Large Attractive Abstract Tech Element */}
              <div className="absolute -top-24 -left-12 md:-top-32 md:-left-20 w-48 h-48 md:w-64 md:h-64 pointer-events-none opacity-60">
                {/* Glowing backdrop */}
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl" />
                
                {/* Concentric rotating rings */}
                <div className="absolute inset-0 rounded-full border-[1px] border-primary/20" />
                <div className="absolute inset-4 rounded-full border-[1px] border-dashed border-primary/30 animate-[spin_60s_linear_infinite]" />
                <div className="absolute inset-10 rounded-full border-[1px] border-cyan-500/20 animate-[spin_40s_linear_infinite_reverse]" />
                
                {/* Crosshairs */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
                
                {/* Floating SVGs */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute top-8 left-8 text-primary/60"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2v20M17 5l-10 14M22 12H2M20 19L4 5" />
                  </svg>
                </motion.div>
                <motion.div
                  animate={{ y: [0, -8, 0], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-8 right-8 text-cyan-400/70"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m18 16 4-4-4-4"/>
                    <path d="m6 8-4 4 4 4"/>
                    <path d="m14.5 4-5 16"/>
                  </svg>
                </motion.div>

                {/* Accent lines trailing off */}
                <div className="absolute top-1/2 right-[-20%] w-24 h-[1px] bg-gradient-to-r from-primary/40 to-transparent" />
                <div className="absolute bottom-[-10%] left-1/2 w-[1px] h-24 bg-gradient-to-b from-primary/40 to-transparent" />
              </div>

              <div className="flex items-center gap-3 relative z-10">
                <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-primary/50 hidden md:block" />
                <Badge variant="secondary" className="px-4 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 border-primary/20 backdrop-blur-sm shadow-sm shadow-primary/5 transition-all">
                  <span className="relative flex h-2 w-2 mr-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  AVAILABLE FOR OPPORTUNITIES
                </Badge>
              </div>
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
                MCA fresher with hands-on frontend web development experience gained through internships and independent projects. Proficient in React.js, Next.js, TypeScript, JavaScript, Redux Toolkit, Tailwind CSS, TanStack Query, and Git.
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
