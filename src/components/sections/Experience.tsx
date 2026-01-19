import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
    {
      type: 'work',
      title: 'End-of-year Internship - Web Development',
      company: 'Aptiv',
      location: 'Tanger',
      period: 'May 2025 – July 2025',
      description:
        'Developed an internal web platform using Laravel to manage technical tests for trainee engineers. Built the Aptiv Quiz Application using PHP, Blade, and JavaScript to automate technical assessments.',
    },
    {
      type: 'education',
      title: 'Full-Stack Development Program',
      company: 'YouCode | Mohammed VI Polytechnic University',
      location: 'Youssoufia',
      period: 'Oct. 2024 – Ongoing',
      description:
        'Intensive training in full-stack development with focus on Laravel, Vue.js, SpringBoot, and modern web technologies. Practicing Agile/Scrum methodologies.',
    },
    {
      type: 'work',
      title: 'Final-year Internship - Mechanical Maintenance',
      company: 'OCP Groupe',
      location: 'Youssoufia',
      period: 'June 2022 – July 2022',
      description:
        'Participated in inspection, diagnostics, and maintenance of equipment in a phosphate processing plant. Gained experience in industrial systems and problem-solving.',
    },
    {
      type: 'education',
      title: 'Nkoon by Cultur.Ed Program',
      company: 'Mohammed VI Polytechnic University',
      location: 'Youssoufia',
      period: '2022 – 2024',
      description:
        'Strengthening critical thinking, creativity, communication, and time management through projects and initiatives.',
    },
    {
      type: 'education',
      title: 'Bac+1: Higher Technician Certificate in Production',
      company: 'Mohammed VI High School',
      location: 'Marrakech',
      period: '2020 – 2022',
      description:
        'Advanced technical studies focusing on production systems and industrial processes.',
    },
    {
      type: 'education',
      title: 'Technical Baccalaureate',
      company: 'Jaber Ben Hayan High School',
      location: 'Youssoufia',
      period: '2018 – 2020',
      description:
        'Specialization in Mechanical Technical Sciences, building strong foundation in engineering principles.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = (isLeft: boolean) => ({
    hidden: { opacity: 0, x: isLeft ? -50 : 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  });

  return (
    <section id="experience" className="section-container bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section header */}
          <motion.div
            variants={itemVariants(false)}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-mono uppercase tracking-widest mb-4 block">
              Journey
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Experience & <span className="text-gradient">Education</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              My professional journey and the milestones that shaped my career
            </p>
          </motion.div>

          {/* Alternating Timeline */}
          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Center timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent hidden md:block" />
              
              {/* Mobile timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:hidden" />

              {experiences.map((exp, index) => {
                const isLeft = index % 2 === 0;
                
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants(isLeft)}
                    className={`relative mb-12 last:mb-0 ${
                      isLeft ? 'md:pr-[52%]' : 'md:pl-[52%]'
                    } pl-20 md:pl-0`}
                  >
                    {/* Timeline dot - Desktop */}
                    <motion.div
                      className="hidden md:block absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-primary bg-background z-10"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <motion.div
                        className="absolute inset-1 rounded-full bg-primary"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>

                    {/* Timeline dot - Mobile */}
                    <motion.div
                      className="md:hidden absolute left-6 w-5 h-5 rounded-full border-2 border-primary bg-background z-10"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <motion.div
                        className="absolute inset-1 rounded-full bg-primary"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>

                    {/* Content card */}
                    <motion.div
                      className={`glass-card p-6 hover:border-primary/50 transition-all duration-300 ${
                        isLeft ? 'md:text-right' : 'md:text-left'
                      }`}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className={`flex items-start gap-4 ${
                        isLeft ? 'md:flex-row-reverse' : 'md:flex-row'
                      }`}>
                        <div
                          className={`p-3 rounded-xl shrink-0 ${
                            exp.type === 'work'
                              ? 'bg-primary/10 text-primary'
                              : 'bg-secondary/10 text-secondary'
                          }`}
                        >
                          {exp.type === 'work' ? (
                            <Briefcase className="w-5 h-5" />
                          ) : (
                            <GraduationCap className="w-5 h-5" />
                          )}
                        </div>

                        <div className="flex-1">
                          <div className={`flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1 ${
                            isLeft ? 'md:justify-end' : 'md:justify-start'
                          }`}>
                            <Calendar className="w-3 h-3" />
                            {exp.period}
                          </div>
                          
                          <h3 className="text-lg font-bold text-foreground">
                            {exp.title}
                          </h3>
                          
                          <p className="text-primary text-sm font-medium mt-1">
                            {exp.company}
                          </p>
                          
                          <div className={`flex items-center gap-1 text-xs text-muted-foreground mt-1 ${
                            isLeft ? 'md:justify-end' : 'md:justify-start'
                          }`}>
                            <MapPin className="w-3 h-3" />
                            {exp.location}
                          </div>
                          
                          <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
