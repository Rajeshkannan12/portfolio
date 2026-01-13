const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'Angular', 'CSS', 'javascript'],
    },
    {
      title: 'Backend',
      skills: ['C#', '.net framework', 'SQL', 'windows services', 'REST APIs'],
    },
    {
      title: 'DevOps',
      skills: ['Azure', 'Git'],
    },
    {
      title: 'Tools',
      skills: ['VS Code', 'wordpress', 'Postman'],
    },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-accent">02.</span>
          <h2 className="text-3xl font-bold">Skills & Technologies</h2>
          <div className="h-px flex-1 bg-border max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="glass-card p-6 hover-glow hover:border-accent/30 transition-all"
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <h3 className="font-mono text-accent font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full" />
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    <span className="text-accent opacity-50 group-hover:opacity-100 transition-opacity">▹</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skill bars alternative visualization */}
        <div className="mt-16 glass-card p-8">
          <h3 className="font-mono text-accent font-semibold mb-6">Proficiency Levels</h3>
          <div className="space-y-6">
            {[
              { skill: 'JavaScript / TypeScript', level: 95 },
              { skill: 'React & Ecosystem', level: 90 },
              { skill: '.Net & Backend', level: 85 },
              { skill: 'Database Design', level: 80 },
              { skill: 'Cloud & DevOps', level: 75 },
            ].map((item) => (
              <div key={item.skill}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{item.skill}</span>
                  <span className="text-sm text-muted-foreground font-mono">{item.level}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-accent/70 rounded-full transition-all duration-1000"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
