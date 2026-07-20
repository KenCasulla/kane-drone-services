"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Submit Your Resume",
    description:
      "Send your resume, certifications, and drone experience.",
  },
  {
    number: "02",
    title: "Application Review",
    description:
      "Our team reviews your qualifications and experience.",
  },
  {
    number: "03",
    title: "Join the Network",
    description:
      "Once approved, you'll receive project opportunities in your area.",
  },
];

export default function PilotProcess() {
  return (
    <section className="bg-[#07101D] py-28">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-white text-center text-5xl font-bold">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {steps.map((step) => (

            <motion.div
              key={step.number}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-[#0A1627] p-10 border border-white/5"
            >
              <span className="text-6xl font-black text-blue-500">
                {step.number}
              </span>

              <h3 className="text-white text-2xl font-bold mt-6">
                {step.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                {step.description}
              </p>
            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}