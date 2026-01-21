import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Code,
  PenTool,
  Smartphone,
  Globe,
  Shield,
  Activity,
  Cpu,
} from "lucide-react";

const services = [
  {
    icon: <Smartphone className="w-10 h-10" />,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications that provide seamless user experiences.",
    deliverables: [
      "iOS & Android Apps",
      "UI/UX Design",
      "App Store Optimization",
      "Maintenance Support",
    ],
    benefits: [
      "Reach customers anywhere",
      "Higher engagement",
      "Push notifications",
    ],
  },
  {
    icon: <PenTool className="w-10 h-10" />,
    title: "Brand Strategy & Structuring",
    description:
      "Defining your digital identity to resonate with your target audience.",
    deliverables: [
      "Brand Identity",
      "Voice & Tone Guidelines",
      "Visual Assets",
      "Market Positioning",
    ],
    benefits: [
      "Market differentiation",
      "Brand loyalty",
      "Consistent messaging",
    ],
  },
  {
    icon: <Globe className="w-10 h-10" />,
    title: "Influencer Marketing",
    description:
      "Connecting your brand with voices that matter to amplify your message.",
    deliverables: [
      "Campaign Strategy",
      "Influencer Sourcing",
      "Performance Tracking",
      "Content Guidelines",
    ],
    benefits: ["Authentic reach", "High conversion rates", "Brand trust"],
  },
  {
    icon: <Code className="w-10 h-10" />,
    title: "Code-Based Website Development",
    description:
      "Custom-coded, high-performance websites built without page builders for maximum speed and scalability.",
    deliverables: [
      "Custom Web Apps",
      "E-commerce Platforms",
      "CMS Integration",
      "SEO Optimization",
    ],
    benefits: ["Global reach", "24/7 availability", "Brand credibility"],
  },
  {
    icon: <Shield className="w-10 h-10" />,
    title: "Cybersecurity Solutions",
    description:
      "Comprehensive security audits and implementation to protect your data and infrastructure.",
    deliverables: [
      "Vulnerability Assessment",
      "Penetration Testing",
      "Security Training",
      "Compliance Audits",
    ],
    benefits: ["Risk mitigation", "Data protection", "Customer trust"],
  },
  {
    icon: <Activity className="w-10 h-10" />,
    title: "Marketing Strategy & Digital Growth",
    description:
      "Data-driven marketing campaigns to acquire and retain customers.",
    deliverables: [
      "SEO & SEM",
      "Social Media Strategy",
      "Content Marketing",
      "Analytics Reporting",
    ],
    benefits: ["Increased ROI", "Targeted reach", "Measurable growth"],
  },
  {
    icon: <Cpu className="w-10 h-10" />,
    title: "Artificial Intelligence Solutions",
    description:
      "Custom AI implementation to automate workflows and derive insights from data.",
    deliverables: [
      "Machine Learning Models",
      "Chatbot Integration",
      "Data Analysis",
      "Automation Scripts",
    ],
    benefits: ["Efficiency gains", "Cost reduction", "Competitive advantage"],
  },
];

export default function Services() {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="bg-primary/5 py-20 mb-20 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold font-display mb-6">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            A comprehensive suite of digital services designed to handle every
            aspect of your technological needs, from strategy to execution.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold font-display mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 flex-grow">
                {service.description}
              </p>

              <div className="mb-6">
                <h4 className="font-bold text-sm uppercase tracking-wider text-foreground mb-3">
                  Deliverables
                </h4>
                <ul className="space-y-2">
                  {service.deliverables.map((item, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted-foreground flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/contact">
                <Button variant="outline" className="w-full">
                  Start Project
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-foreground text-background rounded-3xl p-12 text-center md:text-left md:flex md:items-center md:justify-between relative overflow-hidden">
          {/* Abstract pattern */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 mb-8 md:mb-0 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Ready to start your project?
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Let's discuss how we can bring your vision to life.
            </p>
          </div>
          <div className="relative z-10">
            <Link href="/contact">
              <Button
                size="lg"
                variant="secondary"
                className="text-foreground font-bold px-8"
              >
                Get a Quote <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
