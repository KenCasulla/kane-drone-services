"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Building2,
  Map,
} from "lucide-react";


const services = [
  {
    icon: Camera,
    title: "Aerial Photography",
    description:
      "Capture stunning aerial images for real estate, businesses, events, and commercial projects with a unique perspective from above.",
  },

  {
    icon: Video,
    title: "Video Production",
    description:
      "Professional drone video solutions designed for marketing, promotional content, storytelling, and visual experiences.",
  },

  {
    icon: Building2,
    title: "Inspections & Surveys",
    description:
      "Efficient aerial inspections providing detailed visual data for properties, construction, infrastructure, and projects.",
  },

  {
    icon: Map,
    title: "Mapping & More",
    description:
      "Drone-based mapping solutions delivering accurate aerial information for planning, analysis, and documentation.",
  },
];


export default function Services() {

  return (

    <section
      id="services"
      className="
      py-24
      bg-[#07101D]
      relative
      overflow-hidden
      "
    >


      {/* Background Glow */}

      <div
        className="
        absolute
        right-0
        top-20
        w-[400px]
        h-[400px]
        bg-blue-500/10
        blur-[120px]
        rounded-full
        "
      />



      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        relative
        "
      >


        {/* Heading */}

        <motion.div

          initial={{
            opacity:0,
            y:30
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.7
          }}

          viewport={{
            once:true
          }}

          className="
          text-center
          max-w-3xl
          mx-auto
          "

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
            Our Capabilities
          </p>


          <h2
            className="
            text-white
            text-4xl
            md:text-5xl
            font-bold
            "
          >

            Drone Solutions Built
            <span className="text-blue-400">
              {" "}For Modern Projects
            </span>

          </h2>


          <p
            className="
            mt-5
            text-gray-400
            text-lg
            "
          >

            Advanced aerial technology delivering
            high-quality imagery, data, and insights.

          </p>


        </motion.div>




        {/* Service Cards */}


        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-4
          gap-6
          mt-16
          "
        >

          {services.map((service,index)=>{


            const Icon = service.icon;


            return (

              <motion.div

                key={service.title}

                initial={{
                  opacity:0,
                  y:40
                }}

                whileInView={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  duration:0.6,
                  delay:index * 0.15
                }}

                viewport={{
                  once:true
                }}


                className="
                group
                relative
                bg-white/5
                border
                border-white/10
                backdrop-blur-xl
                rounded-2xl
                p-7
                hover:border-blue-400/50
                transition
                "

              >


                {/* Hover Glow */}

                <div
                  className="
                  absolute
                  inset-0
                  rounded-2xl
                  bg-blue-500/0
                  group-hover:bg-blue-500/10
                  transition
                  "
                />



                <div
                  className="
                  relative
                  "
                >

                  <div
                    className="
                    w-14
                    h-14
                    rounded-xl
                    bg-blue-500/20
                    flex
                    items-center
                    justify-center
                    mb-6
                    "
                  >

                    <Icon
                      size={28}
                      className="text-blue-400"
                    />

                  </div>



                  <h3
                    className="
                    text-white
                    text-xl
                    font-semibold
                    mb-3
                    "
                  >

                    {service.title}

                  </h3>



                  <p
                    className="
                    text-gray-400
                    leading-relaxed
                    "
                  >

                    {service.description}

                  </p>


                </div>


              </motion.div>

            )


          })}

        </div>


      </div>


    </section>

  );

}