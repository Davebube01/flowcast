import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Link } from "wouter";
import {
  ArrowRight,
  Box,
  TrendingUp,
  ShieldCheck,
  Cpu,
  Code,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { IndustriesSection } from "@/components/IndustriesSection";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const words = [
  "Growth",
  "Transformation",
  "Advancement",
  "Impact",
  "Success",
  "Expansion",
];

export default function Home() {
  const [index, setIndex] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setIndex((prevIndex) => (prevIndex + 1) % words.length);
  }, 5000);
  return () => clearInterval(interval);
}, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="max-w-4xl"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold font-display text-foreground tracking-tight leading-[1.1] mb-6"
          >
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent inline-block min-w-[300px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={index}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: {},
                    visible: {},
                    exit: {},
                  }}
                  className="inline-block"
                >
                  {words[index].split("").map((char, i) => (
                    <motion.span
                      key={i}
                      custom={[i, words[index].length]}
                      variants={{
                        hidden: { y: 20, opacity: 0 },
                        visible: ([i, total]) => ({
                          y: 0,
                          opacity: 1,
                          transition: {
                            delay: i * 0.05,
                            type: "spring",
                            damping: 12,
                            stiffness: 100,
                          },
                        }),
                        exit: ([i, total]) => ({
                          y: -20,
                          opacity: 0,
                          transition: {
                            delay: (total - i - 1) * 0.05,
                            duration: 0.2,
                          },
                        }),
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.span>
              </AnimatePresence>
              <br />
              with Technology.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed"
          >
            We build modern, intelligent digital solutions that position you
            as a market leader. Clarity, simplicity, and confidence.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/solutions">
              <Button size="lg" className="text-lg px-8 py-6 rounded-full">
                Explore Solutions
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 rounded-full bg-transparent"
              >
                Talk to an Expert
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
      </section>

      {/* Goal-Based Navigation */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              What do you want to achieve?
            </h2>
            <p className="text-lg text-muted-foreground">
              Select a goal to discover tailored solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GoalCard
              icon={<Box className="w-8 h-8" />}
              title="I want to build a product"
              description="Turn your idea into a market-ready MVP with our end-to-end development."
              href="/solutions#build"
            />
            <GoalCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="I want to scale my business"
              description="Optimize workflows and expand your reach with data-driven strategies."
              href="/solutions#scale"
            />
            <GoalCard
              icon={<ShieldCheck className="w-8 h-8" />}
              title="I need better digital security"
              description="Fortify your digital infrastructure against modern cyber threats."
              href="/solutions#security"
            />
            <GoalCard
              icon={<Cpu className="w-8 h-8" />}
              title="I want to integrate AI"
              description="Automate processes and gain insights with custom AI implementation."
              href="/solutions#ai"
            />
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <IndustriesSection />

      {/* Visual Storytelling Section */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold font-display">
                How we work
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We don't just write code; we architect systems. Our process
                connects discovery, design, and deployment into a seamless flow
                that ensures your digital product isn't just functional, but
                foundational to your business growth.
              </p>

              <div className="space-y-6">
                <Step
                  number="01"
                  title="Discovery & Strategy"
                  desc="We dive deep into your business model to uncover the true problem."
                />
                <Step
                  number="02"
                  title="Agile Development"
                  desc="Iterative builds with constant feedback loops."
                />
                <Step
                  number="03"
                  title="Scale & Optimize"
                  desc="Data-driven refinements post-launch."
                />
              </div>

              <Link href="/about">
                <Button
                  variant="ghost"
                  className="p-0 text-primary font-semibold text-lg mt-4 hover:bg-transparent hover:underline"
                >
                  See our full process <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="flex-1 relative">
              {/* Abstract Visual Representation of Process */}
              <div className="aspect-square bg-gradient-to-tr from-primary/10 to-accent/10 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-2 opacity-20">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div key={i} className="bg-primary/20 rounded-sm" />
                  ))}
                </div>

                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 50,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div className="w-64 h-64 border-2 border-primary/30 rounded-full border-dashed" />
                </motion.div>

                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div className="w-48 h-48 border-2 border-accent/30 rounded-full border-dashed" />
                </motion.div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background shadow-xl rounded-2xl p-6 border border-border">
                  <Layers className="w-12 h-12 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Proof Section */}
      <section className="py-20 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold font-display text-primary mb-2">
                98%
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Client Retention
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold font-display text-primary mb-2">
                250+
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Projects Delivered
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold font-display text-primary mb-2">
                12
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Years Experience
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold font-display text-primary mb-2">
                24/7
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Support Coverage
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function GoalCard({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link href={href} className="group block h-full">
      <div className="bg-background border border-border rounded-2xl p-8 h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50 hover:-translate-y-1">
        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          {icon}
        </div>
        <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}

function Step({
  number,
  title,
  desc,
}: {
  number: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex gap-6 items-start">
      <span className="font-mono text-primary font-bold pt-1">{number}</span>
      <div>
        <h4 className="text-xl font-bold font-display mb-1">{title}</h4>
        <p className="text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}
