import React from "react";
import {
  UserCheck,
  UserX,
  Clock,
  UserRoundCheck,
  CalendarOff,
} from "lucide-react";

const stats = [
  {
    label: "Present",
    value: 124,
    icon: UserCheck,
  },
  {
    label: "Absent",
    value: 18,
    icon: UserX,
  },
  {
    label: "Late",
    value: 7,
    icon: Clock,
  },
  {
    label: "Half Day",
    value: 3,
    icon: UserRoundCheck,
  },
  {
    label: "Weekly Off",
    value: 12,
    icon: CalendarOff,
  },
];

function AttendanceStats() {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.label}
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#111111]">
                  {stat.value}
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                <Icon size={20} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AttendanceStats;