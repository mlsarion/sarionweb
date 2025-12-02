"use client";

import Image from "next/image";
import Link from "next/link";
import ModeToggle from "@/components/mode-toggle";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div
      className="min-h-screen flex flex-col font-inter transition-colors duration-700 bg-cover bg-center"
      style={{ backgroundImage: "url('/mark2.jpg')" }}
    >
      {/* Overlay for readability */}
      <div className="min-h-screen flex flex-col bg-white/70 dark:bg-black/60">
        
        {/* Navigation Bar */}
        <header
          className="bg-white/80 
                     dark:bg-gradient-to-r dark:from-gray-900 dark:via-gray-800 dark:to-black 
                     backdrop-blur-md shadow-sm sticky top-0 z-40"
        >
          <nav className="container mx-auto flex items-center justify-between py-4 px-6 text-gray-900 dark:text-white">
            {/* Left: Logo */}
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center">
                <Image
                  src="/mark.jpg"
                  alt="Logo"
                  width={36}
                  height={36}
                  className="rounded-full cursor-pointer hover:opacity-80 transition"
                />
              </Link>
            </div>

            {/* Center: Navigation Links */}
            <ul className="flex space-x-6 text-md font-medium justify-center items-center">
              <li><Link href="/" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">About</Link></li>
              <li><Link href="/education" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Education</Link></li>
              <li><Link href="/hobbies" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Hobbies</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-500 dark:hover:text-emerald-400 transition">Contact</Link></li>
              <li><ModeToggle /></li>
            </ul>

            {/* Right: Empty spacer */}
            <div className="w-12" />
          </nav>
        </header>

        {/* Hero Section */}
        <main className="flex-1 flex items-center justify-start px-6 py-12">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-gradient-to-br from-white via-gray-100 to-gray-300 
                       dark:from-gray-900 dark:via-gray-800 dark:to-black
                       backdrop-blur-md p-10 rounded-xl shadow-2xl max-w-xl text-left"
          >
            <motion.h2
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl font-bold mb-4 text-gray-900 dark:text-white font-poppins"
            >
              Hello!
            </motion.h2>

            <motion.p
              initial={false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg mb-6 leading-relaxed text-gray-700 dark:text-gray-300 font-inter"
            >
              I'm <span className="font-semibold text-indigo-500 dark:text-emerald-400">Mark Lorenz Sarion</span>, 
              a BS Information Systems student focused on backend development, database design, and cloud deployment.
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link
                href="/about"
                className="bg-indigo-600 dark:bg-emerald-500 text-white px-6 py-2 rounded-md 
                           hover:bg-indigo-700 dark:hover:bg-emerald-600 transition inline-block shadow-md"
              >
                Learn More About Me
              </Link>
            </motion.div>
          </motion.div>
        </main>

        {/* Footer */}
        <footer
          className="bg-white/80 dark:bg-black/40 text-gray-700 dark:text-gray-300 text-center py-4 text-sm font-inter"
        >
          <p>&copy; 2025 Mark Lorenz Sarion. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
