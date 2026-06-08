"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#07111F] text-white">

      {/* Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div
          className="
          absolute
          top-0
          left-1/2
          -translate-x-1/2
          w-[900px]
          h-[400px]
          bg-[#2563EB]/20
          blur-[180px]
          rounded-full
        "
        />

      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Main Footer */}

        <div className="grid lg:grid-cols-[1.4fr_.8fr_.8fr_.8fr] gap-12 py-20">

          {/* Brand */}

          <div>

            <div>

              <Link
                href="/"
                className="relative block h-24 w-72 max-w-full"
                aria-label="M.B. Patil Education home"
              >
                <Image
                  src="/mbp-education-logo.png"
                  alt="M.B. Patil Education"
                  fill
                  className="object-contain object-left"
                  sizes="288px"
                />
              </Link>

            </div>

            <p className="mt-6 text-slate-400 leading-relaxed max-w-md">
              India&apos;s smartest MBBS counselling platform helping
              students predict colleges, compare options and secure
              admissions confidently.
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3 text-slate-300">
                <Mail size={18} />
                hello@mbp.com
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Phone size={18} />
                +91 98765 43210
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <MapPin size={18} />
                Pune, Maharashtra
              </div>

            </div>

          </div>

          {/* Product */}

          <div>

            <h3 className="font-bold text-white">
              Product
            </h3>

            <div className="mt-5 space-y-3">

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                Features
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                Pricing
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                AI Counsellor
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                Counselling Tracker
              </Link>

            </div>

          </div>

          {/* Tools */}

          <div>

            <h3 className="font-bold text-white">
              Tools
            </h3>

            <div className="mt-5 space-y-3">

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                College Predictor
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                Closing Rank Explorer
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                College Compare
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                Choice Filling AI
              </Link>

            </div>

          </div>

          {/* Resources */}

          <div>

            <h3 className="font-bold text-white">
              Resources
            </h3>

            <div className="mt-5 space-y-3">

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                News & Updates
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                Blogs
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                FAQs
              </Link>

              <Link href="#" className="block text-slate-400 hover:text-blue-300 transition">
                Contact Us
              </Link>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="h-px bg-white/10" />

        {/* Bottom */}

        <div className="py-8 flex flex-col lg:flex-row items-center justify-between gap-6">

          <div className="text-slate-500 text-sm">
            © 2026 MBP. All Rights Reserved.
          </div>

          {/* Social */}

          <div className="flex gap-4">

            <button
              className="
              w-11
              h-11
              rounded-full
              bg-white/5
              border
              border-white/10
              hover:bg-blue-500
              transition
            "
            >
              IG
            </button>

            <button
              className="
              w-11
              h-11
              rounded-full
              bg-white/5
              border
              border-white/10
              hover:bg-blue-500
              transition
            "
            >
              IN
            </button>

            <button
              className="
              w-11
              h-11
              rounded-full
              bg-white/5
              border
              border-white/10
              hover:bg-blue-500
              transition
            "
            >
              YT
            </button>

          </div>

          <div className="flex gap-6 text-sm">

            <Link href="#" className="text-slate-500 hover:text-blue-300">
              Privacy Policy
            </Link>

            <Link href="#" className="text-slate-500 hover:text-blue-300">
              Terms
            </Link>

            <Link href="#" className="text-slate-500 hover:text-blue-300">
              Disclaimer
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}
