"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white text-gray-800">


      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="md:w-1/2"
        >
          <h2 className="text-5xl font-bold text-green-800 leading-tight mb-6">
            Empowering African Farmers with{" "}
            <span className="text-green-600">Blockchain Crowdfunding</span>
          </h2>
          <p className="text-lg mb-8 text-gray-600">
            FarmFundr connects farmers directly with funders through Hedera’s
            fast, low-cost, and eco-friendly blockchain. Every contribution
            grows a sustainable future.
          </p>
          <div className="flex space-x-4">
            <Link href="/dashboard">
              <button className="bg-green-700 text-white px-6 py-3 rounded-full hover:bg-green-800 transition">
                Launch Campaign
              </button>
            </Link>
            <Link href="about">
              <button className="border-2 border-green-700 text-green-700 px-6 py-3 rounded-full hover:bg-green-700 hover:text-white transition">
                Learn More
              </button>
            </Link>
          </div>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          src="/farmers-hero.png"
          alt="Farmers"
          className="w-full md:w-1/2 mt-10 md:mt-0 rounded-2xl shadow-xl"
        />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-green-50">
        <div className="max-w-6xl mx-auto px-10 text-center">
          <h3 className="text-4xl font-bold text-green-800 mb-10">
            Why FarmFundr?
          </h3>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Transparent Crowdfunding",
                desc: "All transactions recorded on Hedera ensure full transparency and accountability.",
                icon: "💡",
              },
              {
                title: "Instant Payments",
                desc: "Integrations with PayPal USD and Yellow Network enable seamless cross-border payments.",
                icon: "⚡",
              },
              {
                title: "Secure Smart Contracts",
                desc: "Using EVVM and Hedera Agent Kit for secure, automated funding distribution.",
                icon: "🔐",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-8 rounded-2xl shadow-md"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h4 className="text-2xl font-semibold mb-3 text-green-700">
                  {item.title}
                </h4>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-20 px-10 max-w-6xl mx-auto text-center">
        <h3 className="text-4xl font-bold text-green-800 mb-10">
          How It Works
        </h3>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              step: "1",
              title: "Create Campaign",
              desc: "Farmers create campaigns verified on-chain.",
            },
            {
              step: "2",
              title: "Fund & Support",
              desc: "Donors support via crypto or fiat payments.",
            },
            {
              step: "3",
              title: "Grow & Earn",
              desc: "Funds are released transparently and monitored through smart contracts.",
            },
          ].map((item, i) => (
            <div key={i} className="bg-green-100 p-8 rounded-2xl shadow-md">
              <div className="text-4xl font-bold text-green-700 mb-3">
                {item.step}
              </div>
              <h4 className="text-2xl font-semibold mb-2">{item.title}</h4>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="bg-green-800 text-white py-10 text-center"
      >
        <h4 className="text-2xl font-semibold mb-2">Join the Movement 🌍</h4>
        <p className="mb-6">
          Empower African farmers. Invest in the future of sustainable
          agriculture.
        </p>
        <button className="bg-white text-green-800 font-semibold px-6 py-3 rounded-full hover:bg-green-100">
          Get Started
        </button>
        <p className="mt-6 text-sm text-green-200">
          © {new Date().getFullYear()} FarmFundr — Built on Hedera
        </p>
      </footer>
    </main>
  );
}
