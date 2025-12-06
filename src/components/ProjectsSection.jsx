import { ExternalLink, Github, Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "LuxuryDrive",
    subtitle: "Luxury Car Rental Platform",
    description: "A web application for luxury car rentals, featuring real-time availability, booking, and payment processing.",
    tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
    featured: true,
    image: null,
    links: {
      live: "#",
      github: "https://github.com/ImadDumanjic/Web-Programming",
    },
    gradient: "from-purple-500/20 to-blue-500/20",
    icon: "LD",
  },
  {
    title: "REBED",
    subtitle: "Learning Platform for Programming Languages",
    description: "An innovative educational platform designed to help students learn programming languages through interactive exercises, real-time feedback, and gamified learning paths. Awarded the Golden Plaque for excellence in educational technology.",
    tags: ["WordPress", "AI-Assisted Learning"],
    featured: false,
    image: null,
    links: {
      live: "https://www.klix.ba/scitech/tehnologija/programerska-platforma-sarajevskih-gimnazijalaca-imamo-proizvod-potreban-cijeloj-evropi/221111013",
      github: "#",
    },
    gradient: "from-emerald-500/20 to-cyan-500/20",
    icon: "RB",
  },
  {
    title: "AI Guest Speaker",
    subtitle: "AI in Law",
    description: "A guest speaker for the Council of Europe presentation. Presentation was about AI in Law and its impact on the legal profession.",
    tags: ["Gamma Presentation", "AI in Law"],
    featured: false,
    image: null,
    links: {
      live: "https://www.coe.int/bs/web/sarajevo/-/legal-professionals-in-bosnia-and-herzegovina-strengthen-skills-for-safe-and-responsible-use-of-ai-in-justice",
      github: "#",
    },
    gradient: "from-orange-500/20 to-red-500/20",
    icon: "AI",
  },
  {
    title: "F1 museums",
    subtitle: "F1 Museum Website",
    description: "A comprehensive digital museum dedicated to Formula 1 history, featuring interactive timelines, driver profiles, and virtual tours of legendary circuits.",
    tags: ["React", "Node.js", "PostgreSQL"],
    featured: false,
    image: null,
    comingSoon: true,
    links: {
      live: "#",
      github: "#",
    },
    gradient: "from-red-600/20 to-rose-900/20",
    icon: "F1",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="relative z-10 section-container">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-semibold tracking-wider uppercase text-sm">Portfolio</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in full-stack development,
            AI integration and user-centered design.
          </p>
        </div>

        {/* Featured project */}
        <div className="mb-12">
          {projects.filter(p => p.featured).map((project) => (
            <div key={project.title} className="glass-card-hover p-6 md:p-12 relative overflow-hidden group">
              {/* Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-primary font-medium">{project.subtitle}</p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-primary/10 text-xs md:text-sm font-medium text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <Button variant="hero" asChild>
                      <a href={project.links.live}>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Project
                      </a>
                    </Button>
                    <Button variant="glass" asChild>
                      <a href={project.links.github}>
                        <Github className="w-4 h-4 mr-2" />
                        Source Code
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Project preview placeholder */}
                {/* Project preview (Browser Mockup) */}
                <div className="relative aspect-video rounded-xl bg-background/50 border border-border/50 overflow-hidden shadow-2xl group-hover:scale-[1.02] transition-transform duration-500">
                  {/* Browser Toolbar */}
                  <div className="absolute top-0 left-0 right-0 h-8 bg-card border-b border-border flex items-center px-3 gap-1.5 z-20">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    <div className="ml-4 flex-1 h-4 rounded-full bg-secondary/50 max-w-[200px]" />
                  </div>

                  {/* Browser Content */}
                  <div className={`absolute inset-0 pt-8 bg-gradient-to-br ${project.gradient}`}>
                    <div className="w-full h-full flex items-center justify-center p-8">
                      <div className="relative">
                        <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-background to-card shadow-xl border border-white/10 flex items-center justify-center transform group-hover:-rotate-6 transition-transform duration-500">
                          <span className="text-4xl font-bold gradient-text">{project.icon || "LD"}</span>
                        </div>
                        {/* Floating Elements */}
                        <div className="absolute -top-4 -right-8 glass-card px-3 py-1.5 text-xs font-semibold animate-float delay-100">
                          UI/UX
                        </div>
                        <div className="absolute -bottom-4 -left-8 glass-card px-3 py-1.5 text-xs font-semibold animate-float delay-700">
                          Web App
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Reflection/Shine */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project, index) => (
            <div
              key={project.title}
              className="glass-card-hover p-6 flex flex-col h-full group relative overflow-hidden"
            >
              {project.comingSoon && (
                <div className="absolute top-0 right-0 bg-primary/20 text-primary text-[10px] font-bold px-2 py-1 rounded-bl-lg border-l border-b border-primary/20">
                  COMING SOON
                </div>
              )}

              {/* Project icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient || "from-primary/20 to-accent/20"} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                <span className="text-xl font-bold text-foreground/80 group-hover:text-foreground transition-colors">{project.icon || project.title[0]}</span>
              </div>

              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                    {project.title}
                    <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                  </h3>
                  <p className="text-sm text-primary">{project.subtitle}</p>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-secondary/50 text-xs font-medium text-muted-foreground border border-white/5 group-hover:border-primary/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-6 pt-4 border-t border-border/50">
                <Button variant="ghost" size="sm" asChild className="flex-1 hover:bg-primary/10 hover:text-primary" disabled={project.comingSoon}>
                  <a href={project.links.live} className={project.comingSoon ? "pointer-events-none opacity-50" : ""}>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild className="flex-1 hover:bg-primary/10 hover:text-primary" disabled={project.comingSoon}>
                  <a href={project.links.github} className={project.comingSoon ? "pointer-events-none opacity-50" : ""}>
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
