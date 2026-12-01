"use client";

import { Card } from "@heroui/react";
import { FaArrowUp } from "react-icons/fa";

export default function StatsCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  className = "",
}) {
  return (
    <Card
      variant="default"
      className={`w-full rounded-xl border border-white/10 bg-[#121214] shadow-none ${className}`}
    >
      <Card.Content className="p-4">
        <div className="flex items-start justify-between">
          {/* Icon */}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#202024]">
            <Icon size={22} className="text-white/80" />
          </div>

          {/* Trend */}
          {trend && (
            <div className="flex items-center gap-1 text-xs font-medium text-emerald-400">
              <FaArrowUp size={10} />
              {trend}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-6">
          <p className="text-sm font-medium text-white/45">
            {title}
          </p>

          <h3 className="mt-1 text-3xl font-semibold tracking-tight text-white">
            {value}
          </h3>

          {description && (
            <p className="mt-2 text-xs text-white/30">
              {description}
            </p>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}