"use client";

import StatsGrid from "@/components/dashboard/StatsGrid";

import {
  FaBriefcase,
  FaUsers,
  FaBolt,
  FaCheckCircle,
} from "react-icons/fa";

const jobStats = [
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

export default function JobStats() {
  return <StatsGrid stats={jobStats} />;
}