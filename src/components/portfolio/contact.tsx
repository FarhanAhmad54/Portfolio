'use client';

import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  Code2,
  Palette,
  Zap,
  Globe,
  Clock,
} from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Clean Code',
    description:
      'Well-structured, maintainable code that performs flawlessly across all devices and browsers.',
  },
  {
    icon: Palette,
    title: 'Modern Design',
    description:
      'Visually stunning interfaces that captivate users and communicate your brand effectively.',
  },
  {
    icon: Zap,
    title: 'Fast Performance',
    description:
      'Lightning-fast loading speeds and smooth interactions that keep visitors engaged.',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="grid-pattern absolute inset-0 opacity-10" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[128px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Services mini section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/50 text-xs font-semibold tracking-widest uppercase text-primary mb-4">
              What I Offer
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
              Why Work With Me
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group gradient-border rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 p-6 sm:p-8 text-center hover:bg-secondary/80 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/50 text-xs font-semibold tracking-widest uppercase text-primary mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Let&apos;s Build Something{' '}
            <span className="text-primary glow-text">Great</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            Have a project in mind? I&apos;d love to hear about it. Drop me a
            message and let&apos;s create something amazing together.
          </p>

          {/* Contact card */}
          <div className="rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 p-6 sm:p-10 gradient-border">
            <div className="space-y-4">
              {/* Email */}
              <motion.a
                href="mailto:Farhan056ahmad@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 hover:bg-secondary/80 transition-all duration-300 group"
                whileHover={{ x: 4 }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left flex-1 min-w-0">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Email
                  </p>
                  <p className="text-sm sm:text-base font-medium text-foreground truncate">
                    Farhan056ahmad@gmail.com
                  </p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 shrink-0" />
              </motion.a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Available
                  </p>
                  <p className="text-sm sm:text-base font-medium text-foreground">
                    Worldwide — Remote &amp; On-site
                  </p>
                </div>
              </div>

              {/* Response time */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Response Time
                  </p>
                  <p className="text-sm sm:text-base font-medium text-foreground">
                    Usually within 24 hours
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <motion.a
              href="mailto:Farhan056ahmad@gmail.com"
              className="mt-8 inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full text-base hover:bg-primary/90 transition-all duration-200 shadow-xl shadow-primary/25"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <Send className="w-4 h-4" />
              Send Me an Email
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
