"use client";

import { motion, AnimatePresence } from "framer-motion";

interface NavLink {
  label: string;
  href: string;
}

export default function MobileNav({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 glass-strong md:hidden"
        >
          <ul className="flex h-full flex-col items-center justify-center gap-6">
            {links.map((link, i) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 24 }}
                transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <a
                  href={link.href}
                  onClick={onClose}
                  className="font-display text-3xl font-medium text-white/90 transition-colors hover:text-signal-blue"
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
            <motion.li
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.05, duration: 0.4 }}
            >
              <a
                href="/resume/resume.pdf"
                download
                className="mt-4 rounded-full bg-signal-gradient px-6 py-3 font-body text-sm font-medium text-white shadow-glow"
              >
                Download Resume
              </a>
            </motion.li>
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
