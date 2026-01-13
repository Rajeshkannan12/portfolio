import { ExternalLink, Github, Folder } from 'lucide-react';

const Projects = () => {
  const featuredProjects = [
    // {
    //   title: 'E-Commerce Platform',
    //   description:
    //     'A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard. Built with React, Node.js, and PostgreSQL.',
    //   tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
    //   github: '#',
    //   live: '#',
    //   image: null,
    // },
    // {
    //   title: 'AI Task Manager',
    //   description:
    //     'Smart task management app that uses machine learning to prioritize and suggest task scheduling. Features natural language processing for quick task entry.',
    //   tech: ['Next.js', 'Python', 'TensorFlow', 'MongoDB'],
    //   github: '#',
    //   live: '#',
    //   image: null,
    // },
    // {
    //   title: 'Real-time Collaboration Tool',
    //   description:
    //     'Multiplayer collaborative workspace for remote teams. Includes real-time document editing, video calls, and project management features.',
    //   tech: ['React', 'WebSocket', 'WebRTC', 'AWS'],
    //   github: '#',
    //   live: '#',
    //   image: null,
    // },
  ];

  const otherProjects = [
    // {
    //   title: 'CLI Weather App',
    //   description: 'Command-line weather application with beautiful ASCII art visualizations',
    //   tech: ['Python', 'Rich', 'OpenWeather API'],
    // },
    // {
    //   title: 'Portfolio Generator',
    //   description: 'Create beautiful portfolio sites from your GitHub profile automatically',
    //   tech: ['TypeScript', 'Next.js', 'GitHub API'],
    // },
    // {
    //   title: 'Code Snippet Manager',
    //   description: 'VS Code extension for organizing and sharing code snippets',
    //   tech: ['TypeScript', 'VS Code API'],
    // },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent">03.</span>
          <h2 className="text-3xl font-bold">Featured Projects</h2>
          <div className="h-px flex-1 bg-border max-w-xs" />
        </div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className={`grid md:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Project Image Placeholder */}
              <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="glass-card aspect-video overflow-hidden group hover-glow">
                  <div className="w-full h-full bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                    <Folder className="w-16 h-16 text-accent/50 group-hover:text-accent transition-colors" />
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className={`${index % 2 === 1 ? 'md:order-1 md:text-right' : ''}`}>
                <p className="font-mono text-accent text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <div className="glass-card p-6 mb-4">
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                <div className={`flex flex-wrap gap-3 mb-4 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                  {project.tech.map((tech) => (
                    <span key={tech} className="font-mono text-xs text-accent">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className={`flex gap-4 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                  <a href={project.github} className="text-muted-foreground hover:text-accent transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={project.live} className="text-muted-foreground hover:text-accent transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <h3 className="text-xl font-bold text-center mb-8">Other Noteworthy Projects</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {otherProjects.map((project) => (
            <div
              key={project.title}
              className="glass-card p-6 hover-glow hover:border-accent/30 hover:-translate-y-2 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <Folder className="w-10 h-10 text-accent" />
                <div className="flex gap-3">
                  <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <h4 className="font-semibold mb-2 group-hover:text-accent transition-colors">
                {project.title}
              </h4>
              <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="font-mono text-xs text-muted-foreground">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
