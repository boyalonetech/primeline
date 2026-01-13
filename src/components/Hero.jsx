import React from "react";
import { FaAndroid, FaApple, FaGamepad, FaPlay } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              The Future of <span className="text-accent">Competitive</span>{" "}
              Mobile Gaming
            </h1>
            <p className="text-xl mb-8 text-gray-800 dark:text-gray-300">
              Enter the arena. Pay to play. Earn with every shot. Experience
              next-gen 5v5 tactical shooter with real rewards system.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="dark:bg-accent bg-black text-white dark:text-white px-8 py-3 rounded-lg font-bold text-lg flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors">
                <FaPlay /> Play Now
              </button>
              <button className="border-2 border-accent text-accent px-8 py-3 rounded-lg font-bold text-lg hover:bg-accent/10 transition-colors">
                Watch Trailer
              </button>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <FaAndroid className="text-2xl" />
                <span>Android</span>
              </div>
              <div className="flex items-center gap-2">
                <FaApple className="text-2xl" />
                <span>iOS</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-secondary rounded-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="bg-primary rounded-xl overflow-hidden">
                {/* Game preview placeholder */}
                <div className="aspect-video border  bg-gradient-to-br from-accent/20 to-secondary flex items-center justify-center">
                  <iframe
                    src="https://boyalonetechs.onrender.com"
                    height="100%"
                    width="100%"
                    className="text-center rounded-xl"
                  >
                    <FaGamepad className="text-8xl mx-auto mb-4 text-accent/50" />
                    <p className="text-xl font-bold">Game Preview</p>
                  </iframe>
                </div>
              </div>

              {/* Stats overlay */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">5M+</div>
                  <div className="text-sm">Players</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">$2.5M+</div>
                  <div className="text-sm">Paid Out</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">99.9%</div>
                  <div className="text-sm">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
