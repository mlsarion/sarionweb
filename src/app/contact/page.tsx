"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Github, Linkedin } from "lucide-react";
import ModeToggle from "@/components/mode-toggle";
import ContactForm from "@/components/contact-form";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ContactPage() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);

  return (
    <div
      suppressHydrationWarning
      className="min-h-screen flex flex-col font-inter transition-colors duration-300
                 bg-gradient-to-br from-gray-100 via-white to-gray-200
                 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-black"
    >
      {/* Navigation Bar */}
      <header
        suppressHydrationWarning
        className="bg-white/80 dark:bg-black/40 backdrop-blur-md shadow-sm sticky top-0 z-40"
      >
        <nav className="container mx-auto flex items-center justify-between py-4 px-6 text-gray-900 dark:text-white">
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center">
              <Image
                src="/mark.jpg"
                alt="Mark Lorenz Sarion Logo"
                width={36}
                height={36}
                className="rounded-full cursor-pointer hover:opacity-80 transition"
              />
            </Link>
          </div>
          <ul className="flex space-x-6 text-md font-medium justify-center items-center">
            <li><Link href="/" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">About</Link></li>
            <li><Link href="/education" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Education</Link></li>
            <li><Link href="/hobbies" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Hobbies</Link></li>
            <li><Link href="/contact" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Contact</Link></li>
            <li><ModeToggle /></li>
          </ul>
          <div className="w-12" />
        </nav>
      </header>

      {/* Contact Section */}
      <main className="flex-1 flex flex-col justify-center items-center text-center px-6 py-12">
        {/* h2 fallback vs motion */}
        {!isClient ? (
          <h2 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white font-poppins">
            Contact Me
          </h2>
        ) : (
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold mb-4 text-gray-900 dark:text-white font-poppins"
          >
            Contact Me
          </motion.h2>
        )}

        {!isClient ? (
          <p className="text-lg max-w-xl mb-6 leading-relaxed text-gray-700 dark:text-gray-300 font-inter">
            Have a project idea, collaboration, or just want to say hello? Fill out the form below or reach me directly through my social links.
          </p>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg max-w-xl mb-6 leading-relaxed text-gray-700 dark:text-gray-300 font-inter"
          >
            Have a project idea, collaboration, or just want to say hello? Fill out the form below or reach me directly through my social links.
          </motion.p>
        )}

        {!isClient ? (
          <div className="w-full max-w-lg">
            <ContactForm />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-lg"
          >
            <ContactForm />
          </motion.div>
        )}

        {!isClient ? (
          <div className="flex items-center space-x-6 mt-8 text-gray-700 dark:text-gray-300">
            {/* Social links static */}
            <a href="mailto:mlsarion@gbox.ncf.edu.ph" className="flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span className="text-sm">mlsarion@gbox.ncf.edu.ph</span>
            </a>
            <a href="https://github.com/mlsarion" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
              <Github className="w-5 h-5" />
              <span className="text-sm">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/mlsarion" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
              <Linkedin className="w-5 h-5" />
              <span className="text-sm">LinkedIn</span>
            </a>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center space-x-6 mt-8 text-gray-700 dark:text-gray-300"
          >
            <a href="mailto:mlsarion@gbox.ncf.edu.ph" className="flex items-center space-x-2">
              <Mail className="w-5 h-5" />
              <span className="text-sm">mlsarion@gbox.ncf.edu.ph</span>
            </a>
            <a href="https://github.com/mlsarion" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
              <Github className="w-5 h-5" />
              <span className="text-sm">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/mlsarion" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
              <Linkedin className="w-5 h-5" />
              <span className="text-sm">LinkedIn</span>
            </a>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer
        suppressHydrationWarning
        className="bg-white/80 dark:bg-black/40 text-gray-700 dark:text-gray-300 text-center py-4 text-sm font-inter"
      >
        <p>&copy; 2025 Mark Lorenz Sarion. All rights reserved.</p>
      </footer>
    </div>
  );
}
