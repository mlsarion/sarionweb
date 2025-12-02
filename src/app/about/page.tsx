"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";

import Image from "next/image";
import Link from "next/link";
import ModeToggle from "@/components/mode-toggle";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AboutPage() {
  const plugin = React.useRef(
    Autoplay({ delay: 2500, stopOnInteraction: false })
  );

  const slides = [
    { src: "/carousel1.jpg", caption: "Trip to Baguio with friends" },
    { src: "/carousel2.jpg", caption: "Relaxing day at the beach" },
    { src: "/carousel3.jpg", caption: "Outdoor adventure hike" },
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

      {/* About Section */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10 max-w-6xl w-full">
          
          {/* Left: Styled Carousel */}
          <div className="flex-shrink-0 w-[320px]">
            <Carousel
              plugins={[plugin.current]}
              className="w-full max-w-sm"
              onMouseEnter={plugin.current.stop}
              onMouseLeave={plugin.current.reset}
            >
              <CarouselContent>
                {slides.map((slide, index) => (
                  <CarouselItem key={index}>
                    <motion.div
                      initial={false}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      className="p-1"
                    >
                      <Card className="overflow-hidden rounded-xl shadow-lg border-2 border-indigo-500 dark:border-emerald-400">
                        <CardContent className="relative aspect-square">
                          {/* Image animation */}
                          <motion.div
                            initial={false}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="w-full h-full"
                          >
                            <Image
                              src={slide.src}
                              alt={slide.caption}
                              fill
                              priority={index === 0}
                              className="object-cover transition-transform duration-500 hover:scale-105"
                            />
                          </motion.div>

                          {/* Caption Overlay */}
                          <motion.div
                            initial={false}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4"
                          >
                            <p className="text-white text-sm font-medium">{slide.caption}</p>
                          </motion.div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>

          {/* Right: Text Content */}
          <div className="flex-1 text-left space-y-6 text-gray-700 dark:text-gray-300 transition-opacity duration-500">
            <h2 className="text-5xl font-bold font-poppins text-gray-900 dark:text-white">
              About Me
            </h2>
            <p className="italic text-indigo-500 dark:text-emerald-400 text-lg">
              “Solving problems one elegant line at a time.”
            </p>
            <p className="text-lg leading-relaxed font-inter">
              I'm <span className="font-semibold">Mark Lorenz Sarion</span>, a BS Information Systems student at Naga College Foundation. 
              I love to troubleshoot computers and build PCs. I was passionate about business back then, but now I'm focused on studying for a better future!
            </p>
            <div className="space-y-4 font-inter">
              <p><strong>Skills 🛠️:</strong> NestJS, Express, SQL, JWT, cloud deployment, and UI design with ShadCN and TailwindCSS.</p>
              <p><strong>Interests 💻:</strong> Designing websites and databases.</p>
              <p><strong>Current Focus 🚀:</strong> Building a polished portfolio site with theme toggling, stable navigation, and clean layout transitions.</p>
            </div>

            {/* Accordion */}
            <Accordion type="single" collapsible className="mt-6">
              <AccordionItem value="more">
                <AccordionTrigger className="text-indigo-500 dark:text-emerald-400 hover:underline">
                  Read More About Me
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed mt-2">
                  I enjoy refining backend logic, optimizing database schemas, and deploying secure cloud environments. 
                  My design philosophy blends minimalist UI with functional elegance, ensuring accessibility and responsiveness across devices. 
                  I'm currently exploring advanced authentication flows, dynamic routing, and motion-enhanced interfaces to elevate user experience.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/80 dark:bg-black/40 text-gray-700 dark:text-gray-300 text-center py-4 text-sm font-inter">
        <p>&copy; 2025 Mark Lorenz Sarion. All rights reserved.</p>
      </footer>
    </div>
  );
}
