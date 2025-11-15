import React from "react";
import { motion } from "framer-motion";
import "./index.css"; // ensure Tailwind is loaded

const products = [
  { title: "Autonomous ISR Platform", desc: "Endurance-focused UAV for long-range intelligence, surveillance, and reconnaissance." },
  { title: "Precision Delivery System", desc: "High-accuracy drop systems with secure payload handling and mission planning." },
  { title: "Swarm & Autonomy Suite", desc: "Cooperative multi-UAV autonomy with robust comms and deconfliction." },
  { title: "Command & Control", desc: "Secure C2 with real-time telemetry, mission planning and fleet health analytics." },
];

const FeatureBullet = ({ title, subtitle }) => (
  <div className="flex items-start gap-3">
    <div className="flex-shrink-0 mt-1 w-9 h-9 rounded-full bg-[rgba(255,123,0,0.12)] flex items-center justify-center text-orange-500 font-semibold">✓</div>
    <div>
      <h4 className="font-semibold text-white">{title}</h4>
      <p className="text-sm text-gray-300">{subtitle}</p>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0d0f] text-white antialiased font-sans">
      <header className="max-w-7xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-gray-800 to-black flex items-center justify-center text-orange-400 font-bold tracking-wide">VG</div>
          <div>
            <div className="text-sm font-semibold">VyomGarud</div>
            <div className="text-xs text-gray-400">Advanced UAV Systems</div>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm text-gray-300">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#capabilities" className="hover:text-white">Capabilities</a>
          <a href="#contact" className="hover:text-white">Contact</a>
          <button className="ml-4 px-4 py-2 rounded-md bg-[rgba(255,123,0,0.14)] text-orange-400 border border-[rgba(255,123,0,0.14)]">Request Demo</button>
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-20">
          <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-[rgba(255,123,0,0.12)] text-sm text-orange-400 font-medium">Military-grade • Reliable</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
              Precision UAV systems built for mission-critical operations
            </h1>
            <p className="mt-6 text-gray-300 max-w-xl">
              VyomGarud designs and delivers autonomous aerial platforms and secure command systems engineered for enduring performance under the most demanding environments.
            </p>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="inline-flex items-center gap-3 bg-vg-orange hover:brightness-95 px-5 py-3 rounded-md text-black font-semibold shadow">Get a Demo</a>
              <a href="#capabilities" className="inline-flex items-center gap-3 border border-gray-700 px-5 py-3 rounded-md text-gray-300">Our Capabilities</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm">
              <div className="text-sm text-gray-400">Endurance: 18+ hrs</div>
              <div className="text-sm text-gray-400">Range: 600+ km</div>
              <div className="text-sm text-gray-400">Secure comms</div>
              <div className="text-sm text-gray-400">Rapid deploy</div>
            </div>
          </motion.div>

          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="flex justify-center md:justify-end">
            <div className="max-w-md w-full">
              <svg viewBox="0 0 800 600" className="w-full h-auto">
                <defs>
                  <linearGradient id="g1" x1="0" x2="1">
                    <stop offset="0%" stopColor="#ff7b00" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#ff7b00" stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="800" height="600" rx="16" fill="#0b0d0f" />
                <g transform="translate(80,60)">
                  <circle cx="320" cy="180" r="140" fill="none" stroke="#1f2933" strokeWidth="8" />
                  <g transform="translate(320,180)">
                    <path d="M-180-20 L-240-80 L-180-140 L-120-80 Z" fill="#081018" stroke="#17202a" />
                    <rect x="-20" y="-70" width="40" height="140" rx="8" fill="url(#g1)" opacity="0.12" />
                    <circle cx="0" cy="0" r="48" fill="#13171a" stroke="#2b3236" />
                    <circle cx="0" cy="0" r="22" fill="#ff7b00" opacity="0.9" />
                    <g transform="translate(180,0)"><rect x="-6" y="-60" width="12" height="120" rx="6" fill="#171b1e" /></g>
                  </g>
                </g>
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold">About VyomGarud</h3>
            <p className="mt-4 text-gray-300 max-w-prose">
              VyomGarud pushes the boundary of dependable unmanned systems. We combine rigorous engineering, hardened communication links, and autonomous decision-making to provide platforms that operators trust in high-stakes missions.
            </p>
            <p className="mt-4 text-gray-300 max-w-prose">
              Our teams specialise in systems-level integration, mission planning tools, and lifecycle support for deployed fleets.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-[rgba(255,123,0,0.06)] p-4 rounded-md">
              <div className="text-xs text-gray-300">Certifications</div>
              <div className="font-semibold">MIL-STD compatible</div>
            </div>
            <div className="bg-[rgba(255,123,0,0.04)] p-4 rounded-md">
              <div className="text-xs text-gray-300">Support</div>
              <div className="font-semibold">24/7 field and tech teams</div>
            </div>
          </div>
        </div>
      </section>

      <section id="capabilities" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold">Capabilities & Products</h3>
        <p className="text-gray-400 mt-2 max-w-xl">Modular systems tailored for endurance, precision, and secure operations.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <motion.div key={p.title} className="bg-[#081016] border border-gray-800 p-6 rounded-lg" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.08 * i }}>
              <div className="text-sm text-gray-400">{`Product ${i + 1}`}</div>
              <h4 className="mt-3 font-semibold text-white">{p.title}</h4>
              <p className="mt-2 text-gray-300 text-sm">{p.desc}</p>
              <div className="mt-4"><a className="text-sm font-medium text-orange-400 hover:underline">Learn more →</a></div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-[#060709]">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureBullet title="Built for redundancy" subtitle="Multiple fail-safes, dual comm-channels, and health-aware flight control." />
          <FeatureBullet title="Field-deployable" subtitle="Rapid setup and modular logistics for austere environments." />
          <FeatureBullet title="Secure by design" subtitle="End-to-end encrypted telemetry and authenticated mission updates." />
        </div>
      </section>

      <footer id="contact" className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xl font-bold">Contact</h4>
            <p className="text-gray-300 mt-3">Request a demo, partnership inquiry, or technical questions.</p>

            <div className="mt-6 text-sm text-gray-400">
              <div>email: <a className="text-gray-200">contact@vyomgarud.example</a></div>
              <div className="mt-1">phone: +91 90000 00000</div>
            </div>
          </div>

          <div className="md:col-span-2">
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); alert('Demo request submitted (placeholder)'); }}>
              <input required className="p-3 bg-[#081018] border border-gray-800 rounded" placeholder="Name" />
              <input required className="p-3 bg-[#081018] border border-gray-800 rounded" placeholder="Email" />
              <input className="p-3 bg-[#081018] border border-gray-800 rounded col-span-1 sm:col-span-2" placeholder="Organization (optional)" />
              <textarea className="p-3 bg-[#081018] border border-gray-800 rounded col-span-1 sm:col-span-2" placeholder="Message" rows={4}></textarea>
              <div className="col-span-1 sm:col-span-2 flex items-center gap-3">
                <button className="px-5 py-3 rounded-md bg-vg-orange text-black font-semibold">Send</button>
                <button type="reset" className="px-4 py-2 rounded-md border border-gray-700 text-gray-300">Reset</button>
              </div>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-gray-500">
            <div>© {new Date().getFullYear()} VyomGarud — All rights reserved.</div>
            <div className="flex items-center gap-4"><a className="hover:text-white">Privacy</a><a className="hover:text-white">Terms</a></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
