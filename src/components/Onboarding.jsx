// pages/index.js
"use client";
import { useState } from "react";
import Head from "next/head";
import {
  FaGamepad,
  FaMobileAlt,
  FaUsers,
  FaTrophy,
  FaShieldAlt,
  FaCreditCard,
  FaChartLine,
  FaServer,
  FaCheckCircle,
  FaPlay,
  FaAndroid,
  FaApple,
  FaTwitter,
  FaDiscord,
  FaInstagram,
  FaChevronRight,
} from "react-icons/fa";
import { Play } from "lucide-react";
import Link from "next/link";
import { Unbounded } from "next/font/google";
import Header from "./Header";
import Hero from "./Hero";

const unbounded = Unbounded({ subsets: ["latin"], weight: ["400", "700"] });

export default function Home() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle email submission
    alert(
      `Thanks for signing up! We'll notify you at ${email} when we launch.`
    );
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-primary text-text">
      <Head>
        <title>PrimeLine - Next-Gen Mobile Shooter</title>
        <meta
          name="description"
          content="Experience the future of competitive mobile gaming. Earn rewards with every shot!"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <Hero />
      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Core Features</h2>
          <p className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            Built with cutting-edge technology for the ultimate competitive
            experience
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-primary border rounded-xl p-6 hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-accent text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gameplay Section */}
      <section id="gameplay" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Revolutionary{" "}
                <span className="text-accent">Earn-While-You-Play</span> System
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <FaCheckCircle className="text-accent text-2xl flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Pay to Enter</h3>
                    <p className="text-gray-300">
                      Buy entry tokens to join competitive matches with real
                      rewards on the line.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaCheckCircle className="text-accent text-2xl flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">Earn Per Shot</h3>
                    <p className="text-gray-300">
                      Get rewarded for every successful hit. More skill = more
                      earnings.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaCheckCircle className="text-accent text-2xl flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold mb-2">
                      Secure Withdrawals
                    </h3>
                    <p className="text-gray-300">
                      Convert your in-game earnings to real money through secure
                      payment gateways.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-secondary rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">
                Match Economy Flow
              </h3>
              <div className="space-y-6 ">
                {[
                  {
                    step: "1",
                    title: "Buy Entry Token",
                    desc: "Purchase match entry",
                  },
                  {
                    step: "2",
                    title: "Join Match",
                    desc: "5v5 competitive gameplay",
                  },
                  {
                    step: "3",
                    title: "Earn Rewards",
                    desc: "Get coins per kill/win",
                  },
                  { step: "4", title: "Cash Out", desc: "Withdraw to wallet" },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="flex border items-center gap-4 p-4 bg-primary rounded-lg"
                  >
                    <div className="bg-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-gray-300">{item.desc}</p>
                    </div>
                    {item.step !== "4" && (
                      <FaChevronRight className="ml-auto text-gray-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            Built by Experts
          </h2>
          <p className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            Our team brings decades of gaming and technology experience
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-primary rounded-xl p-6 text-center"
              >
                <div className="w-24 h-24 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-3xl">{member.emoji}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-accent font-semibold mb-3">{member.role}</p>
                <p className="text-sm text-gray-300">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-6" id="roadmap">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            Powered by Cutting-Edge Technology
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="bg-secondary rounded-xl p-6 text-center hover:bg-secondary/80 transition-colors"
              >
                <div className="text-4xl mb-4">{tech.icon}</div>
                <h3 className="font-bold">{tech.name}</h3>
                <p className="text-sm text-gray-300 mt-2">{tech.purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-secondary" id="early-access">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join the Arena?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Be among the first to experience next-generation competitive gaming
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-grow px-6 py-3 rounded-lg bg-primary border border-gray-700 focus:border-accent focus:outline-none text-white"
                required
              />
              <button
                type="submit"
                className="bg-accent text-white px-8 py-3 rounded-lg font-bold hover:bg-accent/90 transition-colors whitespace-nowrap"
              >
                Early Access
              </button>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              By signing up, you agree to our Terms of Service and Privacy
              Policy
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-primary border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <FaGamepad className="text-3xl text-accent" />
              <span className="text-2xl font-bold">PrimeLine</span>
            </div>

            <div className="flex space-x-6 mb-6 md:mb-0">
              <a href="#" className="hover:text-accent transition-colors">
                <FaTwitter className="text-2xl" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <FaDiscord className="text-2xl" />
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                <FaInstagram className="text-2xl" />
              </a>
            </div>

            <div className="text-center md:text-right">
              <p className="text-gray-400">
                © 2024 PrimeLine. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 mt-2">
                For players 18+. Play responsibly. Terms apply.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: <FaShieldAlt />,
    title: "Advanced Anti-Cheat",
    description:
      "Server-side validation ensures fair gameplay and prevents exploitation.",
  },
  {
    icon: <FaCreditCard />,
    title: "Secure Wallet System",
    description:
      "Real-time wallet updates with encrypted transactions and instant withdrawals.",
  },
  {
    icon: <FaServer />,
    title: "Dedicated Game Servers",
    description: "Low-latency servers worldwide for seamless 60fps gameplay.",
  },
  {
    icon: <FaChartLine />,
    title: "Live Analytics",
    description: "Real-time match statistics and performance tracking.",
  },
  {
    icon: <FaTrophy />,
    title: "Competitive Leaderboards",
    description: "Global and regional rankings with seasonal rewards.",
  },
  {
    icon: <FaUsers />,
    title: "Social Features",
    description: "Clans, friends system, and in-game voice chat.",
  },
];

const teamMembers = [
  {
    emoji: "🎮",
    name: "Alex Chen",
    role: "Lead Game Developer",
    bio: "10+ years in Unity development, former lead at major gaming studio",
  },
  {
    emoji: "⚡",
    name: "Sarah Johnson",
    role: "Backend Architect",
    bio: "Specialized in real-time systems and microservices architecture",
  },
  {
    emoji: "🎨",
    name: "Marcus Lee",
    role: "Creative Director",
    bio: "AAA game artist with expertise in mobile optimization",
  },
  {
    emoji: "🔒",
    name: "David Park",
    role: "Security Lead",
    bio: "Cybersecurity expert focused on anti-cheat and payment systems",
  },
];

const techStack = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={50}
        height={50}
        viewBox="0 0 256 256"
      >
        <g fill="none">
          <rect width="256" height="256" fill="#242938" rx="60" />
          <path
            fill="#ccc"
            d="M216.042 167.814V74.743L135.38 28.207v35.78l31.645 18.201c1.241.62 1.241 2.482 0 3.102l-37.643 21.717c-1.034.621-2.481.621-3.516 0L88.224 85.084c-1.24-.62-1.24-2.482 0-3.103l31.645-18.2V28L39.207 74.536v93.278v-.414v.414l31.024-17.787v-36.608c0-1.241 1.447-2.275 2.688-1.448l37.642 21.717c1.035.62 1.862 1.861 1.862 3.102v43.433c0 1.241-1.448 2.275-2.689 1.448L78.09 163.47l-31.024 17.787l80.662 46.536l80.662-46.536l-31.024-17.787l-31.644 18.201c-1.034.62-2.689-.207-2.689-1.448V136.79c0-1.241.62-2.482 1.861-3.102l37.643-21.717c1.034-.621 2.688.207 2.688 1.448v36.608z"
          />
          <path
            fill="#a6a6a6"
            d="m127.521 228l80.662-46.536l-31.024-17.787l-31.644 18.201c-1.034.621-2.689-.207-2.689-1.448v-43.433c0-1.241.621-2.482 1.862-3.102l37.642-21.717c1.034-.62 2.689.207 2.689 1.448v36.608l31.023 17.787V74.743l-88.521 51.085z"
          />
          <path
            fill="#fff"
            d="M135.174 28v35.78l31.644 18.201c1.241.62 1.241 2.482 0 3.103L129.176 106.8c-1.034.621-2.482.621-3.516 0L88.224 85.084c-1.24-.62-1.24-2.482 0-3.103l31.645-18.2V28L39.207 74.536l88.521 51.085l88.521-51.085z"
          />
          <path
            fill="#ccc"
            d="m109.32 181.671l-31.644-18.2l-31.023 17.787l80.661 46.535V125.622L39 74.742v93.279v-.414v.414l31.024-17.787v-36.608c0-1.241 1.448-2.275 2.689-1.448l37.642 21.717c1.034.62 1.861 1.861 1.861 3.102v43.433c-.207 1.034-1.655 1.862-2.896 1.241"
          />
        </g>
      </svg>
    ),
    name: "Unity Engine",
    purpose: "Game Development",
  },
  {
    icon: "🔄",
    name: "Photon Fusion",
    purpose: "Multiplayer Networking",
  },
  {
    icon: "⚙️",
    name: "Node.js",
    purpose: "Backend Services",
  },
  {
    icon: "🗄️",
    name: "PostgreSQL",
    purpose: "Database",
  },
  {
    icon: "🚀",
    name: "AWS",
    purpose: "Cloud Infrastructure",
  },
  {
    icon: "🔧",
    name: "Docker",
    purpose: "Containerization",
  },
  {
    icon: "📱",
    name: "React Native",
    purpose: "Mobile App",
  },
  {
    icon: "💳",
    name: "Stripe",
    purpose: "Payment Processing",
  },
];
