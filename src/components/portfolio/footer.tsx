'use client';

import { motion } from 'framer-motion';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative border-t border-border/50 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-lg font-bold text-foreground">
              Farhan<span className="text-primary">.</span>
            </span>
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-sm text-muted-foreground"
          >
            &copy; {currentYear} Farhan Ahmad. All rights reserved.
          </motion.p>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            <a
              href="mailto:Farhan056ahmad@gmail.com"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Email
            </a>
            <span className="text-border/50">|</span>
            <a
              href="#work"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Portfolio
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
