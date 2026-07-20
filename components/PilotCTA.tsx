"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PilotCTA() {
  return (
    <section className="bg-[#07101D] py-24">

      <div className="max-w-6xl mx-auto px-6">

        <div className="rounded-[40px] bg-gradient-to-r from-blue-700 to-blue-500 p-16 text-center">

          <h2 className="text-white text-5xl font-bold">
            Fly With Kane Drone Services
          </h2>

          <p className="text-blue-100 mt-6 max-w-2xl mx-auto text-lg">
            Join a trusted network of drone professionals delivering high-quality
            aerial solutions for commercial clients across the country.
          </p>

          <Link
            href="#apply"
            className="inline-flex items-center gap-3 mt-10 bg-white text-blue-700 px-10 py-5 rounded-full font-bold hover:scale-105 transition"
          >
            Join Now
            <ArrowRight size={20} />
          </Link>

        </div>

      </div>

    </section>
  );
}