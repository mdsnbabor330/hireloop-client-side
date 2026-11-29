"use client";

import Link from "next/link";
import { GrSearch, GrLocation, GrBriefcase, GrUser } from "react-icons/gr";
import { Button, Input } from "@heroui/react";
import Image from "next/image";

import heroimg from "@/assets/images/globe.png";
import { IoStatsChart } from "react-icons/io5";
import { IoIosStar } from "react-icons/io";

const stats = [
  {
    icon: GrBriefcase,
    value: "50K",
    label: "Active Jobs",
  },
  {
    icon: IoStatsChart,
    value: "12K",
    label: "Companies",
  },
  {
    icon: GrUser,
    value: "2M",
    label: "Job Seekers",
  },
  {
    icon: IoIosStar,
    value: "97%",
    label: "Satisfaction Rate",
  },
];

export default function HeroBanner() {
  return (
    <section className="relative min-h-205 overflow-hidden bg-black ">
      {/* Banner Background */}
      {/* Globe Background */}
      <div
        className="
    pointer-events-none
    absolute
    inset-x-0
    top-62.5
    sm:top-67.5
    md:top-70
    lg:top-0
  "
      >
        <Image
          src={heroimg}
          alt=""
          priority
          sizes="(max-width: 640px) 150vw, (max-width: 1024px) 120vw, 1000px"
          className="
      relative
      left-1/2
      h-auto
      w-[150vw]
      max-w-none
      -translate-x-1/2

      sm:w-[135vw]
      md:w-[120vw]

      lg:w-250
      xl:w-275
    "
        />
      </div>

      {/* Dark gradient to blend the image */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,rgba(0,0,0,0.96)_28%,rgba(0,0,0,0.15)_58%,#000_100%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-300 px-4 pt-24 sm:px-6 sm:pt-28 lg:px-0 lg:pt-28">
        {/* Top Badge */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-1.5 text-[11px] text-white/50 backdrop-blur-md">
            <span>💼</span>
            <span className="font-medium text-white/80">50,000+</span>
            <span>NEW JOBS THIS MONTH</span>
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto mt-7 max-w-190 text-center">
          <h1 className="text-4xl font-semibold tracking-[-1.5px] text-white sm:text-5xl lg:text-[48px] lg:leading-[1.1]">
            Find Your Dream Job Today
          </h1>

          <p className="mx-auto mt-4 max-w-162.5 text-sm leading-6 text-white/40 sm:text-[15px]">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mt-8 max-w-122.5">
          <div className="flex h-10.5 items-center rounded-xl border border-white/15 bg-[#111111]/90 px-3 shadow-[0_0_30px_rgba(80,70,255,0.08)] backdrop-blur-xl">
            {/* Job Search */}
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <GrSearch
                width={17}
                height={17}
                className="shrink-0 text-white/50"
              />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="w-full bg-transparent text-[10px] text-white outline-none placeholder:text-white/35"
              />
            </div>

            <div className="mx-3 h-5 w-px bg-white/10" />

            {/* Location */}
            <div className="hidden flex-1 items-center gap-2 sm:flex">
              <GrLocation
                width={16}
                height={16}
                className="shrink-0 text-white/50"
              />

              <input
                type="text"
                placeholder="Location or Remote"
                className="w-full bg-transparent text-[10px] text-white outline-none placeholder:text-white/35"
              />
            </div>

            {/* Search Button */}
            <Button
              isIconOnly
              className="ml-2 h-8 w-8 min-w-8 rounded-lg bg-[#5b4df6] text-white shadow-[0_0_18px_rgba(91,77,246,0.35)]"
            >
              <GrSearch width={17} height={17} />
            </Button>
          </div>
        </div>

        {/* Trending */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[10px]">
          <span className="mr-1 text-white/40">Trending Position</span>

          {["Product Designer", "AI Engineering", "Dev-ops Engineer"].map(
            (item) => (
              <Link
                key={item}
                href={`/jobs?search=${encodeURIComponent(item)}`}
                className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-white/50 transition hover:border-white/20 hover:text-white/80"
              >
                {item}
              </Link>
            ),
          )}
        </div>

        {/* Globe Text */}
        <div className="relative mx-auto mt-56.25 max-w-125 text-center sm:mt-58.75 lg:mt-55">
          <h2 className="text-2xl font-medium leading-tight tracking-[-0.8px] text-white/80 sm:text-[25px]">
            Assisting over 15,000 job seekers
            <br />
            find their dream positions.
          </h2>
        </div>

        {/* Stats */}
        <div className="relative mx-auto mt-8 grid max-w-282.5 grid-cols-2 gap-3 px-0 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group min-h-31.25 rounded-xl border border-white/8 bg-black/80 p-4 backdrop-blur-xl transition hover:border-white/15"
              >
                <div className="text-white/70">
                  <Icon width={16} height={16} />
                </div>

                <div className="mt-7">
                  <div className="text-4xl font-medium tracking-[-1px] text-white">
                    {stat.value}
                  </div>

                  <p className="mt-1 text-[10px] text-white/40">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
