import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Sparkles, Zap } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const highlights = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Building robust applications with Laravel, Vue.js, and SpringBoot.',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating beautiful interfaces with Figma and Tailwind CSS.',
    },
    {
      icon: Sparkles,
      title: 'Modern Technologies',
      description: 'Leveraging the latest frameworks and best practices.',
    },
    {
      icon: Zap,
      title: 'Agile Methodology',
      description: 'Efficient development with Scrum and collaborative tools.',
    },
  ];

  return (
    <section id="about" className="section-container bg-transparent relative">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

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
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Crafting <span className="text-gradient">Digital Experiences</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              I'm a passionate full-stack developer from Morocco, focused on building
              modern web applications that combine elegant design with powerful functionality.
            </p>
          </motion.div>

          {/* Content grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Bio */}
            <motion.div variants={itemVariants}>
              <div className="glass-card p-8 md:p-10">
                <h3 className="text-2xl font-bold mb-6 text-foreground">
                  A Bit About My Journey
                </h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Currently training at YouCode (Mohammed VI Polytechnic University), 
                    I'm developing my expertise in full-stack development with a focus on 
                    Laravel, Vue.js, and SpringBoot.
                  </p>
                  <p>
                    I've had the opportunity to work on real-world projects, including 
                    developing an internal web platform at Aptiv for managing technical 
                    assessments using Laravel and JavaScript.
                  </p>
                  <p>
                    My background in mechanical engineering gives me a unique perspective 
                    on problem-solving, while my passion for technology drives me to 
                    continuously learn and grow.
                  </p>
                </div>

                {/* Languages */}
                <div className="mt-8 pt-8 border-t border-border/50">
                  <h4 className="text-sm font-mono text-muted-foreground uppercase tracking-wider mb-4">Languages</h4>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { lang: 'Arabic', level: 'Native' },
                      { lang: 'English', level: 'B1' },
                      { lang: 'French', level: 'A2' },
                    ].map(({ lang, level }) => (
                      <span
                        key={lang}
                        className="px-3 py-1 text-sm rounded-full border border-primary/30 bg-primary/5 text-foreground"
                      >
                        {lang} • {level}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Highlights */}
            <motion.div variants={itemVariants}>
              <div className="grid sm:grid-cols-2 gap-4">
                {highlights.map(({ icon: Icon, title, description }) => (
                  <motion.div
                    key={title}
                    className="glass-card p-6 group hover:border-primary/50 transition-all duration-300"
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-semibold mb-2 text-foreground">{title}</h4>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
