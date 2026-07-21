'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#050B14]
        pt-32
      "
    >
      {/* Background Image */}
      <Image
        src="/Images/Hero-Drone.png"
        alt="Kane Drone Services aerial drone"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#050B14]/75" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#050B14] via-[#050B14]/80 to-transparent" />

      <div className="absolute top-20 right-0 w-[700px] h-[700px] bg-blue-500/10 blur-[180px] rounded-full" />

      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full" />

      {/* Bottom Gradient */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#050B14]
          via-transparent
          to-transparent
        "
      />

      {/* Content */}
      <div
        className="
          relative
          z-10
          max-w-7xl
          mx-auto
          px-6
          grid
          lg:grid-cols-2
          items-center
          gap-20
          min-h-[90vh]
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="max-w-3xl"
        >
          <p
            className="
              text-blue-400
              tracking-[0.4em]
              uppercase
              text-sm
              mb-5
            "
          >
            Kane Drone Services LLC
          </p>

          <h1
            className="
              text-white
              text-5xl
              md:text-7xl
              lg:text-8xl
              font-black
              leading-[1.05]
              tracking-tight
            "
          >
            Elevating
            <span
              className="
                bg-gradient-to-r
                from-blue-400
                via-cyan-300
                to-blue-500
                bg-clip-text
                text-transparent
              "
            >
              {' '}
              Perspectives.
            </span>
            <br />
            Delivering Results.
          </h1>

          <p
            className="
              mt-6
              text-gray-300
              text-lg
              max-w-xl
              leading-relaxed
            "
          >
            Professional aerial photography, video production, inspections, and
            mapping solutions powered by advanced drone technology.
          </p>

          <div
            className="
              flex
              flex-wrap
              gap-5
              mt-10
            "
          >
            {/* Request Quote */}
            <Link
              href="#contact"
              className="
                flex
                items-center
                gap-2
                bg-blue-500
                hover:bg-blue-600
                text-white
                px-7
                py-3
                rounded-full
                transition
              "
            >
              Request Quote
              <ArrowRight size={18} />
            </Link>

            {/* View Services */}
            <Link
              href="#services"
              className="
                flex
                items-center
                gap-2
                border
                border-white/30
                text-white
                px-7
                py-3
                rounded-full
                hover:bg-white/10
                transition
              "
            >
              <Play size={18} />
              View Services
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
