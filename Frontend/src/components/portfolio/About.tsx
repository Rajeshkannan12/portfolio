import { Code2, Laptop, Rocket } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code',
    },
    {
      icon: Laptop,
      title: 'Full Stack',
      description: 'End-to-end development from frontend to backend systems',
    },
    {
      icon: Rocket,
      title: 'Performance',
      description: 'Optimizing for speed, efficiency, and user experience',
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent">01.</span>
          <h2 className="text-3xl font-bold">About Me</h2>
          <div className="h-px flex-1 bg-border max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Hi, I’m Rajeshkannan R, a passionate Software Engineer with over 3+ years of experience
              building modern web applications. My journey began with a simple “Hello World,” and since then,
              I’ve been dedicated to crafting scalable, efficient, and user-friendly solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I specialize in:
              <ol>
                <li>
                  Frontend Development: Creating pixel-perfect, responsive UIs using modern frameworks.
                </li>
                <li>
                  Backend Architecture: Designing robust APIs and efficient data flows for high-performance applications.
                </li>
                <li>
                  AI & Machine Learning Exploration: Continuously learning and experimenting with emerging technologies.
                </li>
              </ol>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Beyond coding, I love:
              <ul>
                <li>
                  Exploring the latest trends in AI and software development
                </li>
              </ul>
            </p>

            {/* Terminal-style code block */}
            <div className="glass-card p-4 font-mono text-sm overflow-hidden">
              <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <code className="text-muted-foreground">
                <span className="text-accent">const</span> developer = &#123;<br />
                &nbsp;&nbsp;name: <span className="text-green-400">"Rajeshkannan R"</span>,<br />
                &nbsp;&nbsp;location: <span className="text-green-400">"Bangalore, Karnataka"</span>,<br />
                &nbsp;&nbsp;available: <span className="text-accent">true</span>,<br />
                &#125;;
              </code>
            </div>
          </div>

          <div className="space-y-6">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="glass-card p-6 hover-glow hover:border-accent/30 transition-all group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
