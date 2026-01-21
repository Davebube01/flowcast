import {
  Building2,
  ShoppingBag,
  Landmark,
  Stethoscope,
  LineChart,
  Truck,
} from "lucide-react";

const industries = [
  {
    icon: <Building2 className="w-8 h-8" />,
    name: "Real Estate & Construction",
    description: "Streamlining property management and project tracking.",
  },
  {
    icon: <ShoppingBag className="w-8 h-8" />,
    name: "E-commerce & Retail",
    description: "Scalable platforms for high-volume transactions.",
  },
  {
    icon: <Landmark className="w-8 h-8" />,
    name: "Finance & Fintech",
    description: "Secure, compliant systems for digital banking.",
  },
  {
    icon: <Stethoscope className="w-8 h-8" />,
    name: "Healthcare",
    description: "HIPAA-compliant patient management solutions.",
  },
  {
    icon: <LineChart className="w-8 h-8" />,
    name: "Startup Growth",
    description: "Rapid MVP development for venture-backed founders.",
  },
  {
    icon: <Truck className="w-8 h-8" />,
    name: "Logistics & Supply Chain",
    description: "Real-time tracking and inventory optimization.",
  },
];

export function IndustriesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Industries We Serve
          </h2>
          <p className="text-muted-foreground text-lg">
            Detailed expertise across key sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 rounded-2xl border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                {industry.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold font-display mb-2">
                  {industry.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
