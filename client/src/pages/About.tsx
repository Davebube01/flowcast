import { Link } from "wouter";

export default function About() {
  return (
    <div className="pt-24 pb-16">
      {/* Philosophy Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold font-display mb-8 leading-tight">
              Systems, <br />
              <span className="text-primary">not silos.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              At Flowcast, we believe that true digital transformation happens
              when technology, design, and strategy work in unison. We reject
              the fragmented agency model where creative and engineering teams
              operate in isolation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our multidisciplinary approach ensures that every pixel serves a
              function, and every line of code drives business value. We don't
              just build products; we build engines for growth.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-square bg-gradient-to-bl from-primary to-accent rounded-3xl opacity-10 absolute inset-0 rotate-3" />
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop"
              alt="Team Collaboration"
              className="rounded-3xl shadow-xl relative z-10"
            />
            {/* Unsplash: Team working together in modern office */}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-primary/5 py-24 mb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground text-lg">
              The principles that guide every decision.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-background p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Clarity First</h3>
              <p className="text-muted-foreground">
                We demystify technology. No jargon, no black boxes. Just clear,
                actionable strategies.
              </p>
            </div>
            <div className="bg-background p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Systems Thinking</h3>
              <p className="text-muted-foreground">
                We don't solve isolated problems; we build interconnected
                ecosystems that scale.
              </p>
            </div>
            <div className="bg-background p-8 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Unrelenting Quality</h3>
              <p className="text-muted-foreground">
                Good enough isn't. We obsess over details because they determine
                the user experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="bg-secondary/30 py-24 mb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Leadership
            </h2>
            <p className="text-muted-foreground text-lg">
              The minds guiding our vision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <TeamCard
              name="Alex Chen"
              role="CEO & Founder"
              image="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
              bio="Former VP of Engineering at TechGiant. 15 years scaling digital products."
            />
            <TeamCard
              name="Sarah Johnson"
              role="Chief Technology Officer"
              image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
              bio="Published AI researcher and security infrastructure expert."
            />
            <TeamCard
              name="Marcus Davis"
              role="Head of Design"
              image="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop"
              bio="Award-winning UX designer with a focus on human-centric interfaces."
            />
            <TeamCard
              name="Priya Patel"
              role="VP of Strategy"
              image="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
              bio="Strategy consultant for Fortune 500s. Expert in digital transformation."
            />
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            The Builders
          </h2>
          <p className="text-muted-foreground text-lg">
            Engineers, designers, and strategists.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {/* Placeholders for team members */}
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="group">
              <div className="aspect-square bg-secondary rounded-xl mb-3 overflow-hidden">
                <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground group-hover:scale-110 transition-transform duration-500">
                  <span className="font-mono text-xs">MEMBER {i + 1}</span>
                </div>
              </div>
              <h4 className="font-bold text-sm">Team Member</h4>
              <p className="text-xs text-muted-foreground">Specialist</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partners/Logo Carousel */}
      <section className="border-t border-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-12">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple text logos for demo */}
            <div className="text-2xl font-display font-black">ACME Corp</div>
            <div className="text-2xl font-display font-black">GlobalTech</div>
            <div className="text-2xl font-display font-black">Nebula</div>
            <div className="text-2xl font-display font-black">FoxRun</div>
            <div className="text-2xl font-display font-black">StarkInd</div>
          </div>
        </div>
      </section>
    </div>
  );
}

function TeamCard({
  name,
  role,
  image,
  bio,
}: {
  name: string;
  role: string;
  image: string;
  bio?: string;
}) {
  return (
    <div className="group">
      <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-4 relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="text-white">
            <p className="font-bold">{name}</p>
            <p className="text-sm opacity-80">{role}</p>
            {bio && <p className="text-xs mt-2 text-white/90">{bio}</p>}
          </div>
        </div>
      </div>
      <div className="group-hover:opacity-0 transition-opacity">
        <h3 className="text-lg font-bold font-display">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </div>
  );
}
