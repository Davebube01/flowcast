import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function Solutions() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="bg-secondary/30 py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
            Solutions Engineered for Growth
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From MVP to Enterprise Scale, we provide the technical foundation
            for your business ambitions.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {/* Solution 1: Build */}
        <section id="build" className="scroll-mt-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm font-mono text-primary font-bold mb-2">
                01. BUILD
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                Product Development
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Struggling to turn ideas into code? We handle the entire
                lifecycle from discovery to deployment.
              </p>

              <Accordion type="single" collapsible className="w-full mb-8">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Discovery Phase</AccordionTrigger>
                  <AccordionContent>
                    We validate your idea through market research, user
                    personas, and technical feasibility studies before writing a
                    single line of code.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Design & Prototyping</AccordionTrigger>
                  <AccordionContent>
                    High-fidelity UI/UX designs that map out the entire user
                    journey, ensuring intuitive experiences.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>MVP Construction</AccordionTrigger>
                  <AccordionContent>
                    Rapid development of core features to get you to market
                    quickly and start gathering user feedback.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="mb-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Use Cases
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    SaaS MVP Launch
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Consumer Mobile App
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Internal Tooling
                  </span>
                </div>
              </div>

              <div>
                <Link href="/contact">
                  <Button>
                    Start Building <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="bg-secondary rounded-2xl p-8 aspect-video flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop"
                alt="Coding Laptop"
                className="rounded-lg shadow-2xl w-3/4 h-3/4 object-cover rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </section>

        {/* Solution 2: Scale */}
        <section id="scale" className="scroll-mt-32">
          <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
            <div className="order-2 md:order-1 bg-secondary rounded-2xl p-8 aspect-video flex items-center justify-center relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
                alt="Data Dashboard"
                className="rounded-lg shadow-2xl w-3/4 h-3/4 object-cover -rotate-3 hover:rotate-0 transition-transform duration-500"
              />
            </div>

            <div className="order-1 md:order-2">
              <div className="text-sm font-mono text-primary font-bold mb-2">
                02. SCALE
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                Business Scaling
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Growing pains? We implement systems that handle increased load,
                optimize operations, and expand your reach.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Cloud Infrastructure Optimization",
                  "Automated Workflows",
                  "Performance Analytics",
                  "Global Content Delivery",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Use Cases
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    High-Traffic E-commerce
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Legacy Migration
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Multi-Region Deployment
                  </span>
                </div>
              </div>

              <Link href="/contact">
                <Button variant="outline">Consult an Expert</Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Solution 3: Security */}
        <section id="security" className="scroll-mt-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm font-mono text-primary font-bold mb-2">
                03. SECURITY
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                Cybersecurity
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Protect your assets. In a digital-first world, security is not
                an add-on; it's the foundation of trust.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h4 className="font-bold mb-2">Audit</h4>
                  <p className="text-sm text-muted-foreground">
                    Comprehensive vulnerability assessment.
                  </p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h4 className="font-bold mb-2">Harden</h4>
                  <p className="text-sm text-muted-foreground">
                    Implementation of zero-trust architecture.
                  </p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h4 className="font-bold mb-2">Monitor</h4>
                  <p className="text-sm text-muted-foreground">
                    24/7 threat detection and response.
                  </p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h4 className="font-bold mb-2">Comply</h4>
                  <p className="text-sm text-muted-foreground">
                    GDPR, SOC2, and HIPAA compliance.
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Use Cases
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Fintech Compliance
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Healthcare Data Protection
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    IP Safeguarding
                  </span>
                </div>
              </div>

              <Link href="/contact">
                <Button>Secure Your Business</Button>
              </Link>
            </div>

            <div className="bg-secondary rounded-2xl p-8 aspect-video flex items-center justify-center relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1000&auto=format&fit=crop"
                alt="Cyber Security Lock"
                className="rounded-lg shadow-2xl w-3/4 h-3/4 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </section>

        {/* Solution 4: AI */}
        <section id="ai" className="scroll-mt-32 pb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
            <div className="order-2 md:order-1 bg-secondary rounded-2xl p-8 aspect-video flex items-center justify-center relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop"
                alt="AI Network"
                className="rounded-lg shadow-2xl w-3/4 h-3/4 object-cover"
              />
            </div>

            <div className="order-1 md:order-2">
              <div className="text-sm font-mono text-primary font-bold mb-2">
                04. AI INTEGRATION
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
                AI Solutions
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Move beyond the hype. We integrate practical AI solutions that
                automate drudgery and provide actionable intelligence.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  "Custom LLM Training",
                  "Predictive Analytics",
                  "Automated Customer Support",
                  "Process Automation Agents",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mb-8">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Use Cases
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Customer Support Bots
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Supply Chain Prediction
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-sm">
                    Document Analysis
                  </span>
                </div>
              </div>

              <Link href="/contact">
                <Button variant="outline">Automate Now</Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
