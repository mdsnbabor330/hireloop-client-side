"use client";

import Link from "next/link";
import { FaFacebook, FaLinkedin, FaPinterest } from "react-icons/fa";

const productLinks = [
  { label: "Job discovery", href: "/jobs" },
  { label: "Worker AI", href: "/worker-ai" },
  { label: "Companies", href: "/companies" },
  { label: "Salary data", href: "/salary-data" },
];

const navigationLinks = [
  { label: "Help center", href: "/help" },
  { label: "Career library", href: "/career-library" },
  { label: "Contact", href: "/contact" },
];

const resourceLinks = [
  { label: "Brand Guideline", href: "/brand-guideline" },
  { label: "Newsroom", href: "/newsroom" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/6 bg-black text-white">
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
            maskImage: "linear-gradient(to bottom, black 0%, transparent 70%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Top Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-45 w-175 -translate-x-1/2 rounded-full bg-[#2920ff]/5 blur-[100px]" />

      <div className="relative mx-auto max-w-300 px-6 py-12 sm:px-8 lg:px-0 lg:py-16">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-8">
          {/* Brand */}
          <div className="max-w-72.5">
            <Link
              href="/"
              className="inline-flex text-[28px] font-extrabold tracking-[-1.8px]"
            >
              <span className="text-[#1687f8]">hire</span>
              <span className="text-[#ff8a00]">l</span>
              <span className="text-[#ff8a00]">oo</span>
              <span className="text-[#1687f8]">p</span>
            </Link>

            <p className="mt-4 text-[13px] leading-6 text-white/30">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          {/* Product */}
          <FooterColumn title="Product" links={productLinks} />

          {/* Navigations */}
          <FooterColumn title="Navigations" links={navigationLinks} />

          {/* Resources */}
          <FooterColumn title="Resources" links={resourceLinks} />
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col gap-6 border-t border-white/6 pt-6 md:mt-16 md:flex-row md:items-center md:justify-between">
          {/* Social */}
          <div className="flex items-center gap-2">
            <SocialButton
              href="#"
              label="Facebook"
              icon={<FaFacebook width={17} height={17} />}
            />

            <SocialButton
              href="#"
              label="Pinterest"
              icon={<FaPinterest width={17} height={17} />}
              active
            />

            <SocialButton
              href="#"
              label="LinkedIn"
              icon={<FaLinkedin width={17} height={17} />}
            />
          </div>

          {/* Copyright */}
          <div className="flex flex-col gap-3 text-[11px] text-white/30 sm:flex-row sm:items-center sm:gap-6 md:justify-end">
            <span>Copyright 2024 — Programming Hero</span>

            <div className="flex flex-wrap gap-5">
              <Link
                href="/terms"
                className="transition-colors hover:text-white/60"
              >
                Terms & Policy
              </Link>

              <Link
                href="/privacy"
                className="transition-colors hover:text-white/60"
              >
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-[13px] font-medium text-[#6d5cf6]">{title}</h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[12px] text-white/30 transition-colors hover:text-white/70"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialButton({ href, label, icon, active = false }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`flex h-7 w-7 items-center justify-center rounded-md transition-all ${
        active
          ? "bg-[#5146d8] text-white"
          : "bg-white/8 text-white/50 hover:bg-white/[0.14] hover:text-white"
      }`}
    >
      {icon}
    </Link>
  );
}
