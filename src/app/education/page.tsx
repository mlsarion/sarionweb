"use client";

import Image from "next/image";
import Link from "next/link";
import ModeToggle from "@/components/mode-toggle";
import { motion } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function EducationPage() {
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

      {/* Education Section */}
      <main className="flex-1 flex flex-col justify-center items-center px-6 py-12">
        <motion.h2
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-4 text-gray-900 dark:text-white font-poppins"
        >
          My Education
        </motion.h2>

        <motion.p
          initial={false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg max-w-2xl mb-6 leading-relaxed text-gray-700 dark:text-gray-300 font-inter"
        >
          I'm currently pursuing a{" "}
          <span className="font-semibold text-indigo-500 dark:text-emerald-400">
            Bachelor of Science in Information Systems
          </span>{" "}
          at Naga College Foundation, Inc. My academic journey is focused on
          mastering frontend development, database normalization, and designing a webpage.
        </motion.p>

        {/* Education Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl w-full">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="rounded-xl shadow-lg border-2 border-indigo-500 dark:border-emerald-400">
              <CardContent className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Core Subjects 📚
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Information Management, ADET, Business Process Management, Evaluation of Business Performance, Fundamentals of Information Management.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card className="rounded-xl shadow-lg border-2 border-indigo-500 dark:border-emerald-400">
              <CardContent className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Recent Project 🛠️
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Personal website deployment using Next.js and Shadcn.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Card className="rounded-xl shadow-lg border-2 border-indigo-500 dark:border-emerald-400">
              <CardContent className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Academic Goals 🎯
                </h3>
                <p className="text-gray-700 dark:text-gray-300">
                  Excel in relational schema design, API architecture, and technical documentation for midterm and final reporting.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Accordion for Extended Details */}
        <Accordion type="single" collapsible className="mt-8 max-w-3xl w-full">
          <AccordionItem value="more">
            <AccordionTrigger className="text-indigo-500 dark:text-emerald-400 hover:underline">
              Read More About My Studies
            </AccordionTrigger>
            <AccordionContent className="text-base leading-relaxed mt-2 text-gray-700 dark:text-gray-300">
              I am currently in my 2nd year of studying Information Systems at Naga College Foundation, Inc. My coursework emphasizes practical skills in frontend development using frameworks like Next.js, as well as backend technologies including database normalization and API design. I have completed projects that involve deploying personal websites and creating efficient data models. My academic goals include mastering the intricacies of web development, enhancing my understanding of cloud deployment, and refining my technical documentation skills to effectively communicate complex concepts.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-black/40 text-gray-700 dark:text-gray-300 text-center py-4 text-sm font-inter">
        <p>&copy; 2025 Mark Lorenz Sarion. All rights reserved.</p>
      </footer>
    </div>
  );
}
