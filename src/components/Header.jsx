import { Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaGamepad } from "react-icons/fa";

export default function Header() {
  return (
    <header>
      {/* Navigation */}
      <nav className="fixed w-full bg-secondary/90 backdrop-blur-md shadow z-50 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <FaGamepad className="text-3xl text-accent" />
            <span className="text-2xl font-bold">PrimeLine</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <a href="#features" className="hover:text-accent transition-colors">
              Features
            </a>
            <a href="#gameplay" className="hover:text-accent transition-colors">
              Gameplay
            </a>
            <a href="#team" className="hover:text-accent transition-colors">
              Team
            </a>
            <a href="#roadmap" className="hover:text-accent transition-colors">
              Roadmap
            </a>
          </div>

          <Link
            href="#early-access"
            className="bg-accent flex border border-black/70  gap-2  text-black dark:bg-white dark:text-black p-2 rounded-xl font-semibold hover:bg-accent/90 transition-colors"
          >
            <Play /> Early Access
          </Link>
        </div>
      </nav>
    </header>
  );
}
