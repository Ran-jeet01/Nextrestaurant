"use client";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black text-gray-500 py-6 mt-auto w-full text-center">
      <h1>&copy; ZENKO {currentYear}</h1>
      <p className="m-5">
        15 West 39th Street, New York, NY 10018 &nbsp; | &nbsp; 212.757.6100 |
        ZENKO.COM.NP
      </p>
      <div className="flex justify-center gap-6 mt-4 text-gray-600 text-xl">
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebookF className="hover:text-blue-600 transition-colors" />
        </a>
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram className="hover:text-pink-500 transition-colors" />
        </a>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedinIn className="hover:text-blue-800 transition-colors" />
        </a>
      </div>
      <div className="m-5">
        <Link href="/privacy" className="m-5 hover:underline">
          PRIVACY POLICY
        </Link>
        <Link href="/terms" className="m-5 hover:underline">
          TERMS OF USE
        </Link>
      </div>
    </footer>
  );
}
