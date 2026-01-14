import { Play, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#gameplay", label: "Gameplay" },
    { href: "#team", label: "Team" },
    { href: "#roadmap", label: "Roadmap" },
  ];

  return (
    <header>
      <nav className="fixed w-full bg-white dark:bg-black md:backdrop-blur-md z-50 py-4 px-6">
        <div className="max-w-7xl overflow-hidden mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center justify-center z-50 relative space-x-0 play"
          >
            <div className="scale-170">
              <Image
                src="/logo/logo.png"
                height={40}
                width={40}
                alt="PrimeLine Logo"
                className="filter brightness-0 dark:invert translate-y-1"
              />
            </div>

            <span className="text-2xl font-bold">PrimeLine</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="relative group">
                <span className="relative z-10 block px-4 py-2 text-black dark:text-white font-medium overflow-hidden">
                  {/* First text */}
                  <motion.span className="block transform transition-transform duration-300 group-hover:opacity-0 group-hover:-translate-y-full">
                    {link.label}
                  </motion.span>
                  {/* Second text on hover */}
                  <motion.span className="absolute inset-0 flex items-center justify-center bg-black dark:bg-white text-white dark:text-black rounded-full transform translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    {link.label}
                  </motion.span>
                </span>
              </Link>
            ))}
          </div>

          {/* Early Access Button */}
          <Link
            href="#early-access"
            className="bg-accent hidden md:flex border border-black/70 gap-2 text-black dark:bg-white dark:text-black p-2 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
          >
            <Play /> Early Access
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden ml-4 text-black dark:text-white z-50 relative"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu - positioned relative to header */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute left-0 right-0 top-13 mt-4 bg-white dark:bg-black shadow-lg rounded-b-xl overflow-hidden z-50"
            >
              <div className="flex flex-col space-y-1 p-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-3 text-gray-800 dark:text-white rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="#early-access"
                  className="bg-accent flex items-center justify-center border border-black/70 gap-2 text-white bg-black dark:bg-white dark:text-black p-3 rounded-xl font-semibold hover:bg-accent/90 transition-colors m-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Play size={20} /> Early Access
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Overlay - positioned outside of the nav/header */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setIsOpen(false)}
            style={{ top: "64px" }} // Adjust this value based on your header height
          />
        )}
      </AnimatePresence>
    </header>
  );
}
