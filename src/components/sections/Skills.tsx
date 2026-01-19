import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const skillCategories = [
    {
      title: 'Frontend',
      color: 'primary',
      skills: [
        { name: 'HTML/CSS', level: 95 },
        { name: 'JavaScript', level: 88 },
        { name: 'Vue.js', level: 85 },
        { name: 'Tailwind CSS', level: 90 },
      ],
    },
    {
      title: 'Backend',
      color: 'secondary',
      skills: [
        { name: 'PHP / Laravel', level: 90 },
        { name: 'Java / SpringBoot', level: 78 },
        { name: 'SQL', level: 85 },
        { name: 'MySQL / PostgreSQL', level: 82 },
      ],
    },
    {
      title: 'Tools & Methods',
      color: 'accent',
      skills: [
        { name: 'Git / GitHub', level: 90 },
        { name: 'Figma', level: 80 },
        { name: 'Jira', level: 75 },
        { name: 'UML / ERD', level: 82 },
      ],
    },
  ];

  const getColorClass = (color: string) => {
    const colors: Record<string, { bg: string; glow: string; bar: string }> = {
      primary: {
        bg: 'bg-primary/10',
        glow: 'shadow-[0_0_20px_hsl(185_100%_50%/0.3)]',
        bar: 'bg-gradient-to-r from-primary to-neon-cyan',
      },
      secondary: {
        bg: 'bg-secondary/10',
        glow: 'shadow-[0_0_20px_hsl(262_83%_58%/0.3)]',
        bar: 'bg-gradient-to-r from-secondary to-neon-purple',
      },
      accent: {
        bg: 'bg-accent/10',
        glow: 'shadow-[0_0_20px_hsl(330_80%_65%/0.3)]',
        bar: 'bg-gradient-to-r from-accent to-neon-pink',
      },
    };
    return colors[color] || colors.primary;
  };

  return (
    <section id="skills" className="section-container bg-transparent relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/10 via-transparent to-transparent rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="text-primary text-sm font-mono uppercase tracking-widest mb-4 block">
              Expertise
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Skills & <span className="text-gradient">Technologies</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A curated toolkit of technologies I use to bring ideas to life
            </p>
          </motion.div>

          {/* Skills grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const colorClass = getColorClass(category.color);
              
              return (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className={`glass-card p-8 hover:${colorClass.glow} transition-shadow duration-500`}
                  whileHover={{ y: -8 }}
                >
                  <h3 className="text-xl font-bold mb-6 text-foreground flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${colorClass.bar}`} />
                    {category.title}
                  </h3>

                  <div className="space-y-5">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.3 + categoryIndex * 0.1 + skillIndex * 0.05 }}
                      >
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${colorClass.bar}`}
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : {}}
                            transition={{
                              duration: 1,
                              delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.05,
                              ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Tech icons floating */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap justify-center gap-4"
          >
            {['Laravel', 'Vue.js', 'SpringBoot', 'PHP', 'JavaScript', 'Tailwind', 'MySQL', 'Git'].map(
              (tech, index) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-border/50 bg-card/50 text-sm text-muted-foreground backdrop-blur-sm"
                  whileHover={{
                    scale: 1.1,
                    borderColor: 'hsl(185 100% 50% / 0.5)',
                    color: 'hsl(185 100% 50%)',
                  }}
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    y: {
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    },
                  }}
                >
                  {tech}
                </motion.span>
              )
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
