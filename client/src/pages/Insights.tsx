import { Link } from "wouter";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const articles = [
  {
    id: 1,
    title: "AI Trends for 2026: Beyond Generative Models",
    excerpt: "Why agentic AI and autonomous systems are the next frontier for enterprise automation.",
    category: "Artificial Intelligence",
    date: "Oct 24, 2025",
    author: "Alex Chen",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Scaling Startups: The Tech Debt Trap",
    excerpt: "How to balance rapid feature development with sustainable architectural decisions.",
    category: "Startups",
    date: "Oct 12, 2025",
    author: "Sarah Johnson",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Cybersecurity Essentials for Remote Teams",
    excerpt: "Protecting your distributed workforce with zero-trust principles and endpoint security.",
    category: "Security",
    date: "Sep 28, 2025",
    author: "Marcus Davis",
    image: "https://images.unsplash.com/photo-1496096265110-f83ad7f96608?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "The Death of the Traditional Website",
    excerpt: "Why dynamic, personalized web experiences are replacing static brochureware.",
    category: "Web Development",
    date: "Sep 15, 2025",
    author: "Priya Patel",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=600&auto=format&fit=crop"
  }
];

export default function Insights() {
  return (
    <div className="pt-24 pb-16">
      <section className="bg-secondary/30 py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">Insights</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Thoughts, strategies, and forecasts from our team of experts.
              </p>
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2">
              {['All', 'AI', 'Security', 'Design', 'Engineering'].map((tag) => (
                <Button key={tag} variant="outline" size="sm" className="rounded-full">
                  {tag}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
          {articles.map((article) => (
            <div key={article.id} className="group flex flex-col h-full border-b border-border pb-12">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-secondary">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">
                <span className="text-primary">{article.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold font-display mb-4 group-hover:text-primary transition-colors">
                <a href="#">{article.title}</a>
              </h3>
              
              <p className="text-muted-foreground text-lg mb-6 flex-grow">
                {article.excerpt}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                  {article.author}
                </div>
                
                <Button variant="link" className="p-0 text-foreground group-hover:text-primary transition-colors">
                  Read Article <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button variant="outline" size="lg">Load More Articles</Button>
        </div>
      </div>
    </div>
  );
}
