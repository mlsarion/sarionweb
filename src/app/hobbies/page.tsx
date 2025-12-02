"use client";

import Image from "next/image";
import Link from "next/link";
import ModeToggle from "@/components/mode-toggle";
import { motion } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";

export default function HobbiesPage() {
  const hobbies = [
    {
      title: "Gaming 🎮",
      description:
        "I enjoy immersing myself in mobile games like Mobile Legends and Call of Duty, where strategy, teamwork, and quick decision-making keep me engaged and sharpen my focus.",
    },
    {
      title: "Music 🎸🎤",
      description:
        "Playing guitar and singing are my creative outlets — they let me express emotions, relax, and connect with others through rhythm and melody.",
    },
    {
      title: "Adventure 🏍️🌍",
      description:
        "I love riding and exploring new places, embracing the thrill of adventure and the freedom of the open road.",
    },
    {
      title: "Coding 💻",
      description:
        "Coding is more than just a skill for me — it’s a passion. I enjoy solving problems, building projects, and continuously learning to refine my craft.",
    },
  ];

  return (
    <div
      className="min-h-screen flex flex-col font-inter transition-colors duration-300
                 bg-gradient-to-br from-gray-100 via-white to-gray-200
                 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-black"
    >
      {/* Navigation Bar */}
      <header className="bg-white/80 dark:bg-black/40 backdrop-blur-md shadow-sm sticky top-0 z-40">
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

      {/* Hobbies Section */}
      <main className="flex-1 flex flex-col justify-center items-center px-6 py-12">
        <motion.h2
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4 text-gray-900 dark:text-white font-poppins"
        >
          My Hobbies
        </motion.h2>

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg max-w-2xl mb-10 leading-relaxed text-gray-700 dark:text-gray-300 font-inter text-center"
        >
          Beyond academics, I pursue hobbies that balance creativity, adventure, and technical curiosity — each one shaping how I learn, relax, and grow.
        </motion.p>

        {/* Hobby Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={index}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.2 }}
            >
              <Card className="rounded-xl shadow-lg border-2 border-indigo-500 dark:border-emerald-400 hover:scale-105 transition-transform duration-300">
                <CardContent className="p-6 text-left">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                    {hobby.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300">{hobby.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-black/40 text-gray-700 dark:text-gray-300 text-center py-4 text-sm font-inter">
        <p>&copy; 2025 Mark Lorenz Sarion. All rights reserved.</p>
      </footer>
    </div>
  );
}
