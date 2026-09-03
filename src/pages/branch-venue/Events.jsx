import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  MoreVertical,
  CalendarDays,
  Building2,
  MapPin,
  Users,
  Clock,
  Pencil,
  Eye,
  Trash2,
  X,
  AlertTriangle,
  User,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getEvents,
  saveEvents,
} from "../../data/eventData";

function Events() {
  const navigate = useNavigate();

  const [events, setEvents] = useState(() =>
    getEvents()
  );

  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [deleteEvent, setDeleteEvent] = useState(null);

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredEvents = events.filter((event) => {
    const searchValue = search.toLowerCase();

    return (
      event.name.toLowerCase().includes(searchValue) ||
      event.code.toLowerCase().includes(searchValue) ||
      event.client.toLowerCase().includes(searchValue) ||
      event.venue.toLowerCase().includes(searchValue) ||
      event.branch.toLowerCase().includes(searchValue) ||
      event.shift.toLowerCase().includes(searchValue) ||
      event.supervisor.toLowerCase().includes(searchValue)
    );
  });

  // =====================================================
  // DELETE
  // =====================================================

  const handleDeleteEvent = () => {
    if (!deleteEvent) return;

    const updatedEvents = events.filter(
      (event) => event.id !== deleteEvent.id
    );

    setEvents(updatedEvents);
    saveEvents(updatedEvents);

    setDeleteEvent(null);
    setOpenMenu(null);
  };

  // =====================================================
  // SUMMARY
  // =====================================================

  const upcomingEvents = events.filter(
    (event) => event.status === "Upcoming"
  ).length;

  const ongoingEvents = events.filter(
    (event) => event.status === "Ongoing"
  ).length;

  const completedEvents = events.filter(
    (event) => event.status === "Completed"
  ).length;

  // =====================================================
  // SHIFT BADGE
  // =====================================================

  const getShiftClass = (shift) => {
    if (shift === "Morning") {
      return "bg-blue-50 text-blue-700";
    }

    if (shift === "Evening") {
      return "bg-orange-50 text-orange-700";
    }

    return "bg-purple-50 text-purple-700";
  };

  // =====================================================
  // STATUS BADGE
  // =====================================================

  const getStatusClass = (status) => {
    if (status === "Upcoming") {
      return "bg-blue-50 text-blue-700";
    }

    if (status === "Ongoing") {
      return "bg-yellow-50 text-yellow-700";
    }

    return "bg-green-50 text-green-700";
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>
      {/* PAGE HEADER */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Event Management
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Create and manage company events, venues and
            employee deployments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/events/add")}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
        >
          <Plus size={18} />
          Add Event
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#777777]">
                Total Events
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {events.length}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <CalendarDays size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#777777]">
                Upcoming Events
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {upcomingEvents}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <CalendarDays size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#777777]">
                Ongoing Events
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {ongoingEvents}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-yellow-50 text-yellow-600">
              <Clock size={21} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#777777]">
                Completed Events
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {completedEvents}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-600">
              <CalendarDays size={21} />
            </div>
          </div>
        </div>
      </div>

      {/* TABLE */}

      <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-[#EEEEEE] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#111111]">
              Events
            </h2>

            <p className="mt-1 text-xs text-[#777777]">
              View and manage all company events.
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search events..."
              className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1350px]">
            <thead>
              <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">
                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Event
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Code
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Client
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Venue
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Date & Time
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Shift
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Supervisor
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Employees
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Status
                </th>

                <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredEvents.map((event) => (
                <tr
                  key={event.id}
                  className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                >
                  {/* EVENT */}

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                        <CalendarDays size={18} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#222222]">
                          {event.name}
                        </p>

                        <p className="mt-0.5 text-xs text-[#888888]">
                          {event.branch}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* CODE */}

                  <td className="px-5 py-4">
                    <span className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-xs font-semibold text-[#555555]">
                      {event.code}
                    </span>
                  </td>

                  {/* CLIENT */}

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Building2
                        size={15}
                        className="text-[#999999]"
                      />

                      <p className="text-sm font-medium text-[#333333]">
                        {event.client}
                      </p>
                    </div>
                  </td>

                  {/* VENUE */}

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <MapPin
                        size={15}
                        className="text-[#999999]"
                      />

                      <p className="text-sm text-[#333333]">
                        {event.venue}
                      </p>
                    </div>
                  </td>

                  {/* DATE */}

                  <td className="px-5 py-4">
                    <div>
                      <p className="flex items-center gap-2 text-sm font-medium text-[#333333]">
                        <CalendarDays
                          size={15}
                          className="text-[#999999]"
                        />

                        {event.date}
                      </p>

                      <p className="mt-1 flex items-center gap-2 text-xs text-[#888888]">
                        <Clock size={13} />

                        {event.startTime} -{" "}
                        {event.endTime}
                      </p>
                    </div>
                  </td>

                  {/* SHIFT */}

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getShiftClass(
                        event.shift
                      )}`}
                    >
                      {event.shift}
                    </span>
                  </td>

                  {/* SUPERVISOR */}

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <User
                        size={15}
                        className="text-[#999999]"
                      />

                      <span className="text-sm text-[#333333]">
                        {event.supervisor}
                      </span>
                    </div>
                  </td>

                  {/* EMPLOYEES */}

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-[#555555]">
                      <Users size={15} />
                      {event.employees}
                    </div>
                  </td>

                  {/* STATUS */}

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClass(
                        event.status
                      )}`}
                    >
                      {event.status}
                    </span>
                  </td>

                  {/* ACTIONS */}

                  <td className="relative px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenu(
                          openMenu === event.id
                            ? null
                            : event.id
                        )
                      }
                      className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-[#C51F32]"
                    >
                      <MoreVertical size={18} />
                    </button>

                    {openMenu === event.id && (
                      <div className="absolute right-5 top-12 z-20 w-40 rounded-lg border border-[#E5E5E5] bg-white p-1.5 text-left shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(
                              `/events/${event.id}`
                            );
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                        >
                          <Eye size={16} />
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(
                              `/events/${event.id}/edit`
                            );
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteEvent(event);
                            setOpenMenu(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#C51F32] transition hover:bg-[#FDF1F3]"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredEvents.length === 0 && (
                <tr>
                  <td
                    colSpan="10"
                    className="px-5 py-12 text-center"
                  >
                    <CalendarDays
                      size={35}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    <p className="text-sm font-medium text-[#555555]">
                      No events found
                    </p>

                    <p className="mt-1 text-xs text-[#999999]">
                      Try changing your search.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DELETE MODAL */}

      {deleteEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={() =>
                  setDeleteEvent(null)
                }
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-4">
              <h2 className="text-lg font-semibold text-[#111111]">
                Delete Event?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-gray-700">
                  {deleteEvent.name}
                </span>
                ?
              </p>

              <p className="mt-2 text-xs text-gray-400">
                This action cannot be undone.
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() =>
                  setDeleteEvent(null)
                }
                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteEvent}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
              >
                <Trash2 size={17} />
                Delete Event
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

export default Events;