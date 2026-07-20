"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";
import Image from "next/image";


const projects = [

  {
    title: "Aerial Photography",
    category: "Professional Drone Imaging",

    cover: "/drone-shots/aerial/aerial1.jpg",

    images: [
      "/drone-shots/aerial/aerial1.jpg",
      "/drone-shots/aerial/aerial2.jpg",
      "/drone-shots/aerial/aerial3.jpg",
      "/drone-shots/aerial/aerial4.jpg",
      "/drone-shots/aerial/aerial5.jpg",
      "/drone-shots/aerial/aerial6.jpg",
      "/drone-shots/aerial/aerial7.jpg",
    ],
  },


  {
    title: "Real Estate & Property Views",
    category: "Aerial Property Showcase",

    cover: "/drone-shots/real-state-building/building1.jpg",

    images: [
      "/drone-shots/real-state-building/building1.jpg",
      "/drone-shots/real-state-building/building2.jpg",
      "/drone-shots/real-state-building/building3.jpg",
      "/drone-shots/real-state-building/building4.jpg",
      "/drone-shots/real-state-building/building5.jpg",
      "/drone-shots/real-state-building/building6.jpg",
    ],
  },


  {
    title: "Construction & Inspections",
    category: "Survey & Monitoring Solutions",

    cover: "/drone-shots/construction-parking/construction1.jpg",

    images: [
      "/drone-shots/construction-parking/construction1.jpg",
      "/drone-shots/construction-parking/construction2.jpg",
      "/drone-shots/construction-parking/construction3.jpg",
      "/drone-shots/construction-parking/construction4.jpg",
      "/drone-shots/construction-parking/construction5.jpg",
      "/drone-shots/construction-parking/construction6.jpg",
    ],
  },

];



export default function Portfolio() {


  const [selectedProject, setSelectedProject] = useState<any>(null);



  return (

    <section
      id="portfolio"
      className="
      py-24
      bg-[#050B14]
      "
    >


      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        "
      >


        {/* HEADER */}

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
          mb-16
          "

        >

          <p
            className="
            text-blue-400
            tracking-[0.4em]
            uppercase
            text-sm
            "
          >
            Our Work
          </p>



          <h2

            className="
            mt-4
            text-white
            text-4xl
            md:text-5xl
            font-bold
            "

          >

            Capturing The World

            <span className="text-blue-400">
              {" "}From Above
            </span>

          </h2>



          <p

            className="
            mt-5
            text-gray-400
            max-w-2xl
            mx-auto
            "

          >

            Explore our aerial solutions designed
            to deliver powerful visuals and valuable
            insights for every project.

          </p>


        </motion.div>






        {/* CARDS */}


        <div

          className="
          grid
          md:grid-cols-3
          gap-8
          "

        >


          {projects.map((project,index)=>(


            <motion.div


              key={project.title}



              onClick={() => setSelectedProject(project)}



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
                delay:index * 0.2
              }}



              viewport={{
                once:true
              }}



              className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              cursor-pointer
              "

            >



              <Image


                src={project.cover}


                alt={project.title}


                width={700}


                height={500}


                className="
                h-80
                w-full
                object-cover
                group-hover:scale-110
                transition
                duration-700
                "

              />





              {/* OVERLAY */}

              <div

                className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black
                via-black/40
                to-transparent
                pointer-events-none
                "

              />





              {/* TEXT */}

              <div

                className="
                absolute
                bottom-0
                p-6
                pointer-events-none
                "

              >


                <p

                  className="
                  text-blue-400
                  text-sm
                  "

                >

                  {project.category}

                </p>



                <h3

                  className="
                  text-white
                  text-xl
                  font-semibold
                  mt-2
                  "

                >

                  {project.title}

                </h3>



                <p

                  className="
                  text-gray-300
                  text-sm
                  mt-3
                  "

                >

                  Click to view gallery

                </p>


              </div>



            </motion.div>


          ))}



        </div>



      </div>








      {/* MODAL GALLERY */}



      <AnimatePresence>


      {selectedProject && (


        <motion.div


          initial={{
            opacity:0
          }}


          animate={{
            opacity:1
          }}


          exit={{
            opacity:0
          }}



          className="
          fixed
          inset-0
          z-50
          bg-black/80
          backdrop-blur-xl
          flex
          items-center
          justify-center
          p-6
          "

        >





          <motion.div


            initial={{
              scale:0.8,
              opacity:0
            }}


            animate={{
              scale:1,
              opacity:1
            }}



            className="
            bg-[#07101D]
            max-w-6xl
            w-full
            max-h-[90vh]
            overflow-y-auto
            rounded-3xl
            p-8
            border
            border-white/10
            relative
            "

          >




            <button


              onClick={() => setSelectedProject(null)}



              className="
              absolute
              top-5
              right-5
              text-white
              hover:text-blue-400
              transition
              "

            >

              <X size={32}/>

            </button>





            <h2

              className="
              text-white
              text-3xl
              font-bold
              mb-8
              "

            >

              {selectedProject.title}

            </h2>





            <div

              className="
              grid
              md:grid-cols-3
              gap-5
              "

            >



              {selectedProject.images.map((image:string)=>(


                <motion.div

                  key={image}


                  whileHover={{
                    scale:1.05
                  }}

                >


                  <Image


                    src={image}


                    alt={selectedProject.title}


                    width={500}


                    height={350}


                    className="
                    rounded-xl
                    h-56
                    w-full
                    object-cover
                    "

                  />


                </motion.div>


              ))}



            </div>




          </motion.div>





        </motion.div>


      )}



      </AnimatePresence>




    </section>

  );

}