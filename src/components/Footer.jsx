import React from "react";
import { FaGamepad, FaTwitter, FaDiscord, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-white/10">
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-900 dark:via-gray-600 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <FaGamepad className="text-3xl text-accent" />
              <span className="text-2xl font-bold">PrimeLine</span>
            </div>
            <p className="text-sm  dark:text-gray-400 leading-relaxed">
              PrimeLine is a next-gen gaming platform built for competitive
              players, creators, and communities. Play smarter. Play together.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3  dark:text-gray-400 text-sm">
              <li>
                <a href="#features" className="hover:text-accent transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#gameplay" className="hover:text-accent transition">
                  Gameplay
                </a>
              </li>
              <li>
                <a href="#roadmap" className="hover:text-accent transition">
                  Roadmap
                </a>
              </li>
              <li>
                <a
                  href="#early-access"
                  className="hover:text-accent transition"
                >
                  Early Access
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Resources
            </h4>
            <ul className="space-y-3  dark:text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Community Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Connect
            </h4>
            <p className="text-sm  dark:text-gray-400 mb-4">
              Join the PrimeLine community and stay updated.
            </p>
            <div className="flex space-x-5">
              <a
                href="#"
                aria-label="Twitter"
                className=" dark:text-gray-400 hover:text-accent transition"
              >
                <FaTwitter className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="Discord"
                className=" dark:text-gray-400 hover:text-accent transition"
              >
                <FaDiscord className="text-2xl" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className=" dark:text-gray-400 hover:text-accent transition"
              >
                <FaInstagram className="text-2xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs dark:text-gray-500">
            © {new Date().getFullYear()} PrimeLine. All rights reserved.
          </p>
          <p className="text-xs dark:text-gray-500 text-center md:text-right max-w-md">
            For players 18+. Play responsibly. This platform does not promote
            gambling or illegal activities. Terms apply.
          </p>
        </div>
      </div>
    </footer>
  );
}
