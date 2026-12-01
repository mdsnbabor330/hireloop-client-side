"use client";
import StatsGrid from "@/components/Dashboard/StatsGrid";
import { useSession } from "@/lib/auth-client";
import React from "react";
import { FaBriefcase, FaUsers, FaBolt, FaCheckCircle } from "react-icons/fa";

const Recruiter = () => {
  const { data: session, isPending } = useSession();

  const user = session?.user;

  if (isPending) {
    return <div>Loading...</div>;
  }

  const recruiterStats = [
    {
      id: 1,
      title: "Total Job Posts",
      value: "48",
      icon: FaBriefcase,
    },
    {
      id: 2,
      title: "Total Applicants",
      value: "1,284",
      icon: FaUsers,
    },
    {
      id: 3,
      title: "Active Jobs",
      value: "18",
      icon: FaBolt,
    },
    {
      id: 4,
      title: "Jobs Closed",
      value: "32",
      icon: FaCheckCircle,
    },
  ];
  return (
    <div className="flex flex-col gap-8 bg-[#121212] p-2 text-white ">
      <h1 className="text-3xl font-bold">Welcome back, <span className="text-[#5b4df6]">{user?.name}</span> </h1>
      <StatsGrid stats={recruiterStats} />
    </div>
  );
};

export default Recruiter;
