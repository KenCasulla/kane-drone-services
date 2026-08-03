'use client';

import { Mail, Send } from 'lucide-react';

export default function PilotApplication() {
  return (
    <section id="apply" className="bg-[#050B14] py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Mail size={60} className="text-blue-400 mx-auto mb-8" />

        <h2 className="text-white text-5xl font-bold">
          Ready to Join Our Team?
        </h2>

        <p className="text-gray-400 mt-6 text-lg leading-8">
          Email your resume, FAA certification, drone experience, and portfolio
          (if available). Well review your application and contact qualified
          candidates.
        </p>

        <a
          href={`mailto:kanedroneservicesllc@gmail.com?subject=Pilot%20Network%20Application&body=Hello%20Kane%20Drone%20Services,%0D%0A%0D%0AI%20would%20like%20to%20apply%20to%20join%20your%20Pilot%20Network.%0D%0A%0D%0APlease%20find%20my%20information%20below:%0D%0A%0D%0AName:%20%0D%0AEmail:%20%0D%0APhone:%20%0D%0AFAA%20Certification:%20%0D%0AYears%20of%20Experience:%20%0D%0ALocation:%20%0D%0ADrone%20Models:%20%0D%0A%0D%0AI%20have%20attached%20my%20resume%20and%20portfolio%20(if%20applicable).%0D%0A%0D%0AThank%20you!`}
          className="inline-flex items-center gap-3 mt-12 px-10 py-5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold hover:scale-105 transition"
        >
          <Send size={20} />
          Apply by Email
        </a>
      </div>
    </section>
  );
}
