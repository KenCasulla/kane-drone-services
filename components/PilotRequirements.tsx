"use client";

import { motion } from "framer-motion";
import {
  CheckCircle,
  Shield,
  Plane,
  Briefcase,
  Camera,
  MapPinned,
} from "lucide-react";

const requirements = [
  {
    icon: Plane,
    title: "FAA Part 107 License",
    description:
      "Must hold a valid FAA Part 107 Remote Pilot Certificate.",
  },
  {
    icon: Shield,
    title: "Commercial Insurance",
    description:
      "Maintain liability insurance for commercial drone operations.",
  },
  {
    icon: Camera,
    title: "Professional Equipment",
    description:
      "Own a reliable drone capable of capturing high-quality photos and videos.",
  },
  {
    icon: Briefcase,
    title: "Professional Attitude",
    description:
      "Excellent communication, punctuality, and customer service skills.",
  },
  {
    icon: MapPinned,
    title: "Travel Availability",
    description:
      "Be willing to travel within your service area when required.",
  },
  {
    icon: CheckCircle,
    title: "Safety First",
    description:
      "Always comply with FAA regulations and prioritize safe operations.",
  },
];

export default function PilotRequirements() {
  return (
    <section
      id="requirements"
      className="bg-[#050B14] py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-white text-5xl font-bold text-center">
          Pilot Requirements
        </h2>

        <p className="text-gray-400 text-center mt-5 max-w-2xl mx-auto">
          Were looking for dependable drone professionals who take pride in
          delivering exceptional results.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {requirements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="bg-[#0A1627] rounded-3xl p-8 border border-white/5"
              >
                <Icon
                  className="text-blue-400 mb-6"
                  size={40}
                />

                <h3 className="text-white text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-7">
                  {item.description}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}