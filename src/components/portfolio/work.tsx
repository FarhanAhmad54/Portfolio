'use client';

import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'Restaurant',
    description:
      'A mouth-watering website for a fine dining restaurant with online reservations, menu showcase, and elegant design.',
    image: '/project-restaurant.png',
    link: 'https://sample-1-sable.vercel.app/',
    tags: ['React', 'Tailwind CSS', 'Responsive'],
    color: 'from-orange-500/20 to-amber-600/20',
    accent: 'hover:border-orange-500/40',
  },
  {
    title: 'Gym',
    description:
      'A powerful fitness website with class schedules, membership plans, trainer profiles, and bold athletic design.',
    image: '/project-gym.png',
    link: 'https://sample-2-delta.vercel.app/',
    tags: ['Next.js', 'Animations', 'Dark Theme'],
    color: 'from-red-500/20 to-rose-600/20',
    accent: 'hover:border-red-500/40',
  },
  {
    title: 'Real Estate',
    description:
      'A professional property listing platform with search filters, virtual tours, and a clean corporate aesthetic.',
    image: '/project-realestate.png',
    link: 'https://sample-3-mocha.vercel.app/',
    tags: ['React', 'API Integration', 'Maps'],
    color: 'from-sky-500/20 to-blue-600/20',
    accent: 'hover:border-sky-500/40',
  },
  {
    title: 'Dental',
    description:
      'A clean, trustworthy dental clinic website featuring appointment booking, service listings, and patient testimonials.',
    image: '/project-dental.png',
    link: 'https://sample-4-n3fj.vercel.app/',
    tags: ['HTML/CSS', 'Booking System', 'Clean UI'],
    color: 'from-teal-500/20 to-emerald-600/20',
    accent: 'hover:border-teal-500/40',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function WorkSection() {
  return (
    <section id="work" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-primary/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 -left-48 w-80 h-80 bg-primary/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/50 text-xs font-semibold tracking-widest uppercase text-primary mb-4">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            My Work
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Here are some of the projects I&apos;ve designed and developed. Each
            one is crafted with attention to detail, performance, and user
            experience.
          </p>
        </motion.div>

        {/* Project grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {projects.map((project) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              className={`group card-shine rounded-2xl bg-card border border-border overflow-hidden transition-all duration-500 ${project.accent} hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1`}
            >
              {/* Image container */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

                {/* Visit button overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm flex items-center gap-2 shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    Visit Site
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Live badge */}
                <div
                  className={`absolute top-4 right-4 px-3 py-1.5 rounded-full bg-gradient-to-r ${project.color} backdrop-blur-md border border-white/10 text-xs font-semibold text-white`}
                >
                  Live
                </div>
              </div>

              {/* Card content */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0 ml-2" />
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-secondary/80 border border-border/50 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
