"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/#about",
  },
  {
    name: "Services",
    href: "/#services",
  },
  {
    name: "Portfolio",
    href: "/#portfolio",
  },
  {
    name: "Contact",
    href: "/#contact",
  },
  {
    name: "Pilot Network",
    href: "/pilot-network",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    if (pathname === "/pilot-network") {
      setActive("Pilot Network");
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = [
        "home",
        "about",
        "services",
        "portfolio",
        "contact",
      ];

      for (const id of sections) {
        const el = document.getElementById(id);

        if (!el) continue;

        const top = el.offsetTop - 120;
        const bottom = top + el.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActive(id.charAt(0).toUpperCase() + id.slice(1));
        }
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-0 left-0 z-50 w-full"
    >
      <div className="max-w-7xl mx-auto px-6 pt-5">
        <nav
          className={`rounded-2xl border transition-all duration-500 ${
            scrolled || pathname === "/pilot-network"
              ? "bg-[#07101D]/80 backdrop-blur-xl border-white/10 shadow-2xl py-3"
              : "bg-transparent border-transparent py-5"
          }`}
        >
          <div className="flex items-center justify-between px-6">
            {/* Logo */}

            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/logo/kane-logo.jpg"
                alt="Kane Drone Logo"
                width={60}
                height={60}
                className="rounded-full"
              />

              <div>
                <h1 className="text-white font-bold tracking-wide">
                  KANE DRONE
                </h1>

                <p className="text-xs tracking-[0.35em] text-blue-400">
                  SERVICES LLC
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}

            <div className="hidden lg:flex items-center gap-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-5 py-2 rounded-full transition-all duration-300 ${
                    active === link.name
                      ? "bg-blue-500/20 text-blue-400"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA */}

            <div className="hidden lg:block">
              <Link
                href="/#contact"
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/40"
              >
                Request Quote

                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Mobile Button */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}

          {menuOpen && (
            <div className="lg:hidden mt-6 px-6 pb-6 flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-blue-400"
                >
                  {link.name}
                </Link>
              ))}

              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 rounded-full bg-blue-500 py-3 text-center text-white"
              >
                Request Quote
              </Link>
            </div>
          )}
        </nav>
      </div>
    </motion.header>
  );
}