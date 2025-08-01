"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Nav() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/menus", label: "MENUS" },
    { href: "/services", label: "SERVICE" },
    { href: "/about", label: "ABOUT" },
    { href: "/contact", label: "CONTACT" },
  ];

  return (
    <>
      <nav className="bg-white px-6 py-4 font-medium tracking-widest text-black fixed top-0 left-0 w-full z-50 shadow-md">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="text-2xl font-light tracking-widest hover:opacity-80 transition"
          >
            ZENKO
          </Link>

          <div className="hidden md:flex space-x-10 text-sm font-light">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="group relative hover:opacity-80 transition"
              >
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle menu"
            >
              {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-md z-40 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden pt-20 px-6`}
      >
        <div className="flex flex-col space-y-6 text-lg font-light tracking-widest">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="hover:text-blue-600 transition-colors"
              onClick={() => setSidebarOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}
