"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="
      relative
      py-24
      bg-[#050B14]
      overflow-hidden
      "
    >

      {/* Background Glow */}
      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[500px]
        bg-blue-500/10
        blur-[120px]
        rounded-full
        "
      />


      <div
        className="
        relative
        max-w-7xl
        mx-auto
        px-6
        grid
        md:grid-cols-2
        gap-16
        items-center
        "
      >


        {/* Text Content */}

        <motion.div

          initial={{
            opacity:0,
            x:-50
          }}

          whileInView={{
            opacity:1,
            x:0
          }}

          transition={{
            duration:0.8
          }}

          viewport={{
            once:true
          }}

        >

          <p
            className="
            text-blue-400
            uppercase
            tracking-[0.4em]
            text-sm
            mb-5
            "
          >
            A New Perspective From Above
          </p>



          <h2
            className="
            text-white
            text-4xl
            md:text-5xl
            font-bold
            leading-tight
            "
          >

            Technology Meets
            <span className="text-blue-400">
              {" "}Precision.
            </span>

          </h2>



          <p
            className="
            mt-6
            text-gray-300
            text-lg
            leading-relaxed
            "
          >

            Kane Drone Services LLC provides professional
            aerial solutions using advanced drone technology.
            We help businesses, property owners, and
            organizations capture high-quality imagery,
            videos, and valuable data from above.

          </p>



          <p
            className="
            mt-4
            text-gray-400
            leading-relaxed
            "
          >

            From aerial photography and video production
            to inspections and mapping solutions, our mission
            is to deliver reliable results with a new
            perspective.

          </p>


        </motion.div>




        {/* Logo Card */}

        <motion.div

          initial={{
            opacity:0,
            scale:0.8
          }}

          whileInView={{
            opacity:1,
            scale:1
          }}

          transition={{
            duration:0.8
          }}

          viewport={{
            once:true
          }}

          className="
          flex
          justify-center
          "

        >

          <div
            className="
            relative
            w-80
            h-80
            rounded-3xl
            bg-white/5
            border
            border-white/10
            backdrop-blur-xl
            flex
            items-center
            justify-center
            "
          >

            <div
              className="
              absolute
              inset-0
              rounded-3xl
              bg-blue-500/20
              blur-3xl
              "
            />


            <Image

              src="/drone-shots/philip-holding-drone.jpg"

              alt="Kane Drone Services Logo"

              width={250}

              height={250}

              className="
              relative
              object-contain
              "
            />

          </div>


        </motion.div>


      </div>


    </section>
  );
}