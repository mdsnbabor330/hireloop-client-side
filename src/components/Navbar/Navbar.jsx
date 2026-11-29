"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Bars, Xmark } from "@gravity-ui/icons";
import Link from "next/link";
import Image from "next/image";

import hirelooplogo from "@/assets/images/logo.png";

const navItems = [
  { name: "Browse Jobs", href: "/jobs" },
  { name: "Company", href: "/company" },
  { name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full px-4 py-3 bg-black">
      <div className="mx-auto w-full max-w-300">
        <div className="relative flex h-13.5 items-center justify-between rounded-xl bg-[#202020] px-4 sm:px-5">
          <Link href="/" className="object-cover w-100">
            <Image
              src={hirelooplogo}
              alt="hirelooplogo"
              width={100}
              height={100}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center md:flex">
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-[13px] text-white/60 transition hover:text-white"
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="mx-6 h-5 w-px bg-white/15" />

            <div className="flex items-center gap-7">
              <a
                href="/login"
                className="text-[13px] text-[#8b72ff] transition hover:text-[#a594ff]"
              >
                Sign In
              </a>

              <Button
                as="a"
                href="/signup"
                className="h-10 rounded-lg bg-[#5b4df6] px-5 text-[13px] font-medium text-white transition hover:bg-[#685aff]"
              >
                Get Started
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <Button
            isIconOnly
            variant="ghost"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onPress={() => setIsOpen(!isOpen)}
            className="text-white md:hidden"
          >
            {isOpen ? (
              <Xmark width={20} height={20} />
            ) : (
              <Bars width={20} height={20} />
            )}
          </Button>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="absolute left-0 right-0 top-15.5 z-50 rounded-xl border border-white/10 bg-[#202020] p-4 shadow-2xl md:hidden">
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg px-3 py-3 text-sm text-white/60 transition hover:bg-white/5 hover:text-white"
                  >
                    {item.name}
                  </a>
                ))}

                <div className="my-2 h-px bg-white/10" />

                <a
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm text-[#8b72ff] hover:bg-white/5"
                >
                  Sign In
                </a>

                <Button
                  as="a"
                  href="/signup"
                  className="mt-2 h-10 w-full rounded-lg bg-[#5b4df6] text-sm text-white"
                >
                  Get Started
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
