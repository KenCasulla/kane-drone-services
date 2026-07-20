"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PilotHero() {
  return (
    <section
      className="relative min-h-screen flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(5,11,20,.82), rgba(5,11,20,.90)), url('/Images/Hero-drone.png')",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          className="uppercase tracking-[0.4em] text-blue-400 mb-6"
        >
          Careers
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          className="text-6xl lg:text-8xl font-black text-white leading-none max-w-4xl"
        >
          Join Our
          <br />
          <span className="text-blue-400">
            Pilot Network
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .9 }}
          className="mt-8 max-w-2xl text-gray-300 text-xl leading-relaxed"
        >
          Were building a nationwide network of licensed drone pilots to
          support aerial photography, inspections, mapping, and commercial
          drone operations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="mt-12 flex gap-5 flex-wrap"
        >
          <Link
            href="#apply"
            className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center gap-2 transition"
          >
            Apply Today
            <ArrowRight size={18} />
          </Link>

          <Link
            href="#requirements"
            className="px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/5 transition"
          >
            View Requirements
          </Link>
        </motion.div>

      </div>
    </section>
  );
}