import { ExternalLink, Github, Star } from "lucide-react";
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
  },
  {
    title: "F1 museums",
    subtitle: "F1 Museum Website",
    description: "Coming Soon...",
    tags: ["React", "Node.js", "PostgreSQL", "UI/UX"],
    featured: false,
    image: null,
    links: {
      live: "#",
      github: "#",
    },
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
            <div key={project.title} className="glass-card-hover p-8 md:p-12 relative overflow-hidden group">
              {/* Accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />

              {/* Featured badge */}
              <div className="absolute top-6 right-6">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-sm font-medium text-primary">Featured Project</span>
                </div>
              </div>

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
                        className="px-3 py-1 rounded-full bg-secondary text-sm text-foreground border border-border"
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
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r from-primary to-accent p-[2px]">
                        <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                          <span className="text-3xl font-bold gradient-text">LD</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground">Luxury Drive</p>
                    </div>
                  </div>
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
              className="glass-card-hover p-6 flex flex-col h-full group"
            >
              {/* Project icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center mb-4">
                <span className="text-xl font-bold text-primary">{project.title[0]}</span>
              </div>

              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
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
                      className="px-2 py-1 rounded-md bg-secondary/50 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-6 pt-4 border-t border-border">
                <Button variant="ghost" size="sm" asChild className="flex-1">
                  <a href={project.links.live}>
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Demo
                  </a>
                </Button>
                <Button variant="ghost" size="sm" asChild className="flex-1">
                  <a href={project.links.github}>
                    <Github className="w-4 h-4 mr-1" />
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
