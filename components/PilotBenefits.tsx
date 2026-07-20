"use client";

import { motion } from "framer-motion";
import {
    Plane,
    DollarSign,
    Calendar,
    MapPin
} from "lucide-react";

const benefits = [
    {
        icon: Plane,
        title: "Commercial Projects",
        desc: "Work on aerial photography, inspections, mapping, and real estate projects."
    },
    {
        icon: DollarSign,
        title: "Competitive Pay",
        desc: "Earn per completed project with transparent compensation."
    },
    {
        icon: Calendar,
        title: "Flexible Schedule",
        desc: "Accept only the jobs that fit your availability."
    },
    {
        icon: MapPin,
        title: "Local Opportunities",
        desc: "Receive assignments close to your location whenever possible."
    }
];

export default function PilotBenefits() {
    return (
        <section className="bg-[#07101D] py-28">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="text-white text-5xl font-bold text-center">
                    Why Join Our Network
                </h2>

                <p className="text-gray-400 text-center mt-5 max-w-2xl mx-auto">
                    Join a growing team of professional FAA-certified drone
                    pilots helping businesses across the country.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

                    {benefits.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={index}
                                whileHover={{ y: -8 }}
                                className="bg-[#0A1627] rounded-3xl p-8 border border-white/5"
                            >

                                <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center">

                                    <Icon size={28} color="white" />

                                </div>

                                <h3 className="text-white font-bold text-xl mt-8">
                                    {item.title}
                                </h3>

                                <p className="text-gray-400 mt-4">
                                    {item.desc}
                                </p>

                            </motion.div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
}