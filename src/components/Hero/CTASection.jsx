"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import Image from "next/image";

import ctaimg from "@/assets/images/cta-bg.png";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-black">
      {/* Background Grid Image */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-175 overflow-hidden">
        <Image
          src={ctaimg}
          alt="ctaimg"
          className="
            absolute
            left-1/2
            top-10
            h-auto
            w-235
            max-w-none
            -translate-x-1/2
            opacity-80
          "
        />

        {/* Fade the grid into black */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black" />
      </div>

      {/* Purple Glow */}
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-7.5
          h-90
          w-162.5
          -translate-x-1/2
          rounded-full
          bg-[#5048ff]/20
          blur-[120px]
        "
      />

      {/* Content */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-130
          max-w-300
          flex-col
          items-center
          justify-center
          px-4
          pb-30
          text-center
          sm:px-6
          sm:pt-28
          lg:px-0
          lg:pt-26.25
        "
      >
        {/* Heading */}
        <h2
          className="
            max-w-155
            text-4xl
            font-medium
            leading-[1.12]
            tracking-[-1.5px]
            text-white
            sm:text-5xl
            lg:text-[48px]
          "
        >
          Your next role is
          <br />
          already looking for you
        </h2>

        {/* Description */}
        <p
          className="
            mt-5
            max-w-162.5
            text-xs
            leading-6
            text-white/40
            sm:text-sm
          "
        >
          Build a profile in three minutes. The matches start arriving tomorrow
          morning.
        </p>

        {/* Buttons */}
        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
          <Button
            as={Link}
            href="/signup"
            className="
              h-10
              rounded-lg
              bg-white
              px-5
              text-xs
              font-medium
              text-black
              shadow-[0_0_25px_rgba(255,255,255,0.08)]
              transition-all
              hover:bg-white/90
            "
          >
            Create a free account
          </Button>

          <Button
            as={Link}
            href="/pricing"
            variant="secondary"
            className="
              h-10
              rounded-lg
              border
              border-white/10
              bg-white/4
              px-5
              text-xs
              font-medium
              text-white/80
              backdrop-blur-md
              transition-all
              hover:bg-white/8
              hover:text-white
            "
          >
            View pricing
          </Button>
        </div>
      </div>
    </section>
  );
}
