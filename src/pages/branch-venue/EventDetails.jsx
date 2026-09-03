import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  User,
  Clock,
  Hash,
  Users,
  Building2,
  Pencil,
  FileText,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getEvents,
} from "../../data/eventData";

function EventDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const events = getEvents();

  const event = events.find(
    (item) => item.id === Number(id)
  );

  // =====================================================
  // NOT FOUND
  // =====================================================

  if (!event) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <CalendarDays
              size={48}
              className="mx-auto mb-4 text-gray-300"
            />

            <h2 className="text-xl font-semibold text-[#111111]">
              Event Not Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              The event you are looking for does
              not exist.
            </p>

            <button
              type="button"
              onClick={() => navigate("/events")}
              className="mt-5 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
            >
              Back to Events
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // =====================================================
  // SHIFT STYLE
  // =====================================================

  const getShiftClass = () => {
    if (event.shift === "Morning") {
      return "bg-blue-50 text-blue-700";
    }

    if (event.shift === "Evening") {
      return "bg-orange-50 text-orange-700";
    }

    return "bg-purple-50 text-purple-700";
  };

  return (
    <DashboardLayout>
      {/* HEADER */}

      <div className="mb-6">
        <button
          type="button"
          onClick={() => navigate("/events")}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={18} />
          Back to Events
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                <CalendarDays size={22} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-[#111111]">
                  {event.name}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Event details and deployment
                  information
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate(
                `/events/${event.id}/edit`
              )
            }
            className="flex items-center justify-center gap-2 rounded-lg border border-[#DDDDDD] bg-white px-4 py-2.5 text-sm font-medium text-[#444444] transition hover:border-[#C51F32] hover:text-[#C51F32]"
          >
            <Pencil size={17} />
            Edit Event
          </button>
        </div>
      </div>

      {/* OVERVIEW */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Required Employees
          </p>

          <p className="mt-2 text-2xl font-bold text-[#111111]">
            {event.employees}
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Assigned Employees
          </p>

          <p className="mt-2 text-2xl font-bold text-[#111111]">
            {event.assignedEmployees || 0}
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Event Code
          </p>

          <p className="mt-2 text-lg font-bold text-[#111111]">
            {event.code}
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">
            Status
          </p>

          <p className="mt-2 text-lg font-bold text-blue-600">
            {event.status}
          </p>
        </div>
      </div>

      {/* EVENT INFORMATION */}

      <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">
          <h2 className="text-base font-semibold text-[#111111]">
            Event Information
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Basic information and operational
            details of the event.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 sm:p-6">
          {/* EVENT NAME */}

          <div className="flex gap-3">
            <CalendarDays
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Event Name
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.name}
              </p>
            </div>
          </div>

          {/* CODE */}

          <div className="flex gap-3">
            <Hash
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Event Code
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.code}
              </p>
            </div>
          </div>

          {/* CLIENT */}

          <div className="flex gap-3">
            <Building2
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Client
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.client}
              </p>
            </div>
          </div>

          {/* BRANCH */}

          <div className="flex gap-3">
            <Building2
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Branch
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.branch}
              </p>
            </div>
          </div>

          {/* VENUE */}

          <div className="flex gap-3">
            <MapPin
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Venue
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.venue}
              </p>
            </div>
          </div>

          {/* SHIFT */}

          <div className="flex gap-3">
            <Clock
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Shift
              </p>

              <span
                className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getShiftClass()}`}
              >
                {event.shift}
              </span>
            </div>
          </div>

          {/* SUPERVISOR */}

          <div className="flex gap-3">
            <User
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Supervisor
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.supervisor}
              </p>
            </div>
          </div>

          {/* DATE */}

          <div className="flex gap-3">
            <CalendarDays
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Event Date
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.date}
              </p>
            </div>
          </div>

          {/* TIME */}

          <div className="flex gap-3">
            <Clock
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Event Time
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {event.startTime} -{" "}
                {event.endTime}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* DESCRIPTION */}

      <div className="mt-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">
          <h2 className="text-base font-semibold text-[#111111]">
            Operational Details
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Additional information about this
            event.
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex gap-3">
            <FileText
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Description
              </p>

              <p className="mt-1 text-sm leading-6 text-[#333333]">
                {event.description ||
                  "No additional details provided."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* DEPLOYMENT */}

      <div className="mt-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">
          <h2 className="text-base font-semibold text-[#111111]">
            Employee Deployment
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Employee allocation for this event.
          </p>
        </div>

        <div className="p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-[#EEEEEE] bg-[#FAFAFA] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                  <Users size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Required Employees
                  </p>

                  <p className="mt-1 text-lg font-semibold text-[#111111]">
                    {event.employees}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#EEEEEE] bg-[#FAFAFA] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
                  <Users size={19} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Assigned Employees
                  </p>

                  <p className="mt-1 text-lg font-semibold text-[#111111]">
                    {event.assignedEmployees ||
                      0}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default EventDetails;