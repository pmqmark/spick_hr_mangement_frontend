import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Hash,
  Building2,
  MapPin,
  User,
  Users,
  Clock,
  FileText,
  Save,
  X,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  branches,
  shifts,
  supervisors,
  getEvents,
  saveEvents,
  generateEventCode,
  formatDate,
  formatTime,
} from "../../data/eventData";

function AddEvent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    eventName: "",
    client: "",
    venue: "",
    branch: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    shift: "",
    supervisor: "",
    employees: "",
    eventDetails: "",
  });

  const [errors, setErrors] = useState({});

  // =====================================================
  // AUTOMATIC EVENT CODE
  // =====================================================

  const eventCode = useMemo(() => {
    if (!formData.branch) {
      return "Will be generated automatically";
    }

    const existingEvents = getEvents();

    return generateEventCode(
      formData.branch,
      existingEvents
    );
  }, [formData.branch]);

  // =====================================================
  // FILTER SUPERVISORS
  //
  // Supervisor depends on:
  // Branch + Shift
  // =====================================================

  const filteredSupervisors = useMemo(() => {
    if (!formData.branch || !formData.shift) {
      return [];
    }

    return supervisors.filter(
      (supervisor) =>
        supervisor.branch === formData.branch &&
        supervisor.shift === formData.shift
    );
  }, [formData.branch, formData.shift]);

  // =====================================================
  // HANDLE CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "branch") {
      setFormData((previous) => ({
        ...previous,
        branch: value,
        supervisor: "",
      }));
    } else if (name === "shift") {
      setFormData((previous) => ({
        ...previous,
        shift: value,
        supervisor: "",
      }));
    } else {
      setFormData((previous) => ({
        ...previous,
        [name]: value,
      }));
    }

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  // =====================================================
  // VALIDATION
  // =====================================================

  const validateForm = () => {
    const newErrors = {};

    if (!formData.eventName.trim()) {
      newErrors.eventName =
        "Event name is required";
    }

    if (!formData.client.trim()) {
      newErrors.client = "Client is required";
    }

    if (!formData.venue.trim()) {
      newErrors.venue = "Venue is required";
    }

    if (!formData.branch) {
      newErrors.branch = "Branch is required";
    }

    if (!formData.eventDate) {
      newErrors.eventDate =
        "Event date is required";
    }

    if (!formData.startTime) {
      newErrors.startTime =
        "Start time is required";
    }

    if (!formData.endTime) {
      newErrors.endTime =
        "End time is required";
    }

    if (
      formData.startTime &&
      formData.endTime &&
      formData.endTime <= formData.startTime
    ) {
      newErrors.endTime =
        "End time must be later than start time";
    }

    if (!formData.shift) {
      newErrors.shift = "Shift is required";
    }

    if (!formData.supervisor) {
      newErrors.supervisor =
        "Supervisor is required";
    }

    if (!formData.employees) {
      newErrors.employees =
        "Number of employees is required";
    } else if (Number(formData.employees) < 1) {
      newErrors.employees =
        "Employees must be at least 1";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const existingEvents = getEvents();

    const newEvent = {
      id:
        existingEvents.length > 0
          ? Math.max(
              ...existingEvents.map(
                (event) => event.id
              )
            ) + 1
          : 1,

      code: eventCode,

      name: formData.eventName.trim(),

      client: formData.client.trim(),

      venue: formData.venue.trim(),

      branch: formData.branch,

      date: formData.eventDate,

      startTime: formatTime(
        formData.startTime
      ),

      endTime: formatTime(
        formData.endTime
      ),

      shift: formData.shift,

      supervisor: formData.supervisor,

      employees: Number(formData.employees),

      assignedEmployees: 0,

      status: "Upcoming",

      description:
        formData.eventDetails.trim(),
    };

    const updatedEvents = [
      ...existingEvents,
      newEvent,
    ];

    saveEvents(updatedEvents);

    console.log("Created Event:", newEvent);

    alert(
      `Event created successfully!\n\nEvent Code: ${eventCode}`
    );

    navigate("/events");
  };

  // =====================================================
  // INPUT CLASS
  // =====================================================

  const getInputClass = (fieldName) => {
    return `w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#AAAAAA] focus:ring-1 ${
      errors[fieldName]
        ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
        : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
    }`;
  };

  const getSelectClass = (fieldName) => {
    return `w-full rounded-lg border py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition focus:ring-1 ${
      errors[fieldName]
        ? "border-[#C51F32] focus:border-[#C51F32] focus:ring-[#C51F32]"
        : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-[#C51F32]"
    } bg-white`;
  };

  return (
    <DashboardLayout>
      {/* HEADER */}

      <div className="mb-6">
        <button
          type="button"
          onClick={() => navigate("/events")}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#666666] transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={18} />
          Back to Events
        </button>

        <h1 className="text-2xl font-bold text-[#111111]">
          Add Event
        </h1>

        <p className="mt-1 text-sm text-[#777777]">
          Create a new event and assign its
          venue, shift, supervisor and employees.
        </p>
      </div>

      {/* FORM */}

      <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <CalendarDays size={20} />
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Event Information
              </h2>

              <p className="mt-0.5 text-xs text-[#777777]">
                Enter the basic information for
                this event.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">
            {/* EVENT NAME */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Event Name
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  name="eventName"
                  type="text"
                  value={formData.eventName}
                  onChange={handleChange}
                  placeholder="Enter event name"
                  className={getInputClass(
                    "eventName"
                  )}
                />
              </div>

              {errors.eventName && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.eventName}
                </p>
              )}
            </div>

            {/* EVENT CODE - AUTOMATIC */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Event Code
              </label>

              <div className="relative">
                <Hash
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  type="text"
                  value={eventCode}
                  readOnly
                  className="w-full cursor-not-allowed rounded-lg border border-[#DDDDDD] bg-[#F8F8F8] py-2.5 pl-10 pr-4 text-sm font-semibold text-[#555555] outline-none"
                />
              </div>

              <p className="mt-1.5 text-xs text-[#999999]">
                Automatically generated based on
                the selected branch.
              </p>
            </div>

            {/* CLIENT */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Client
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <Building2
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  name="client"
                  type="text"
                  value={formData.client}
                  onChange={handleChange}
                  placeholder="Enter client name"
                  className={getInputClass(
                    "client"
                  )}
                />
              </div>

              {errors.client && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.client}
                </p>
              )}
            </div>

            {/* VENUE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Venue
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  name="venue"
                  type="text"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Enter venue name"
                  className={getInputClass(
                    "venue"
                  )}
                />
              </div>

              {errors.venue && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.venue}
                </p>
              )}
            </div>

            {/* BRANCH */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Branch
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <Building2
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className={getSelectClass(
                    "branch"
                  )}
                >
                  <option value="">
                    Select branch
                  </option>

                  {branches.map((branch) => (
                    <option
                      key={branch.name}
                      value={branch.name}
                    >
                      {branch.name}
                    </option>
                  ))}
                </select>
              </div>

              {errors.branch && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.branch}
                </p>
              )}
            </div>

            {/* SHIFT */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Shift
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <Clock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <select
                  name="shift"
                  value={formData.shift}
                  onChange={handleChange}
                  className={getSelectClass(
                    "shift"
                  )}
                >
                  <option value="">
                    Select shift
                  </option>

                  {shifts.map((shift) => (
                    <option
                      key={shift}
                      value={shift}
                    >
                      {shift}
                    </option>
                  ))}
                </select>
              </div>

              {errors.shift && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.shift}
                </p>
              )}
            </div>

            {/* SUPERVISOR */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Supervisor
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <select
                  name="supervisor"
                  value={formData.supervisor}
                  onChange={handleChange}
                  disabled={
                    !formData.branch ||
                    !formData.shift
                  }
                  className={`${getSelectClass(
                    "supervisor"
                  )} disabled:cursor-not-allowed disabled:bg-[#F8F8F8]`}
                >
                  <option value="">
                    {!formData.branch
                      ? "Select branch first"
                      : !formData.shift
                      ? "Select shift first"
                      : filteredSupervisors.length ===
                        0
                      ? "No supervisors available"
                      : "Select supervisor"}
                  </option>

                  {filteredSupervisors.map(
                    (supervisor) => (
                      <option
                        key={supervisor.id}
                        value={supervisor.name}
                      >
                        {supervisor.name}
                      </option>
                    )
                  )}
                </select>
              </div>

              {formData.branch &&
                formData.shift &&
                filteredSupervisors.length === 0 && (
                  <p className="mt-1.5 text-xs text-[#C51F32]">
                    No supervisor is assigned to
                    this branch and shift.
                  </p>
                )}

              {errors.supervisor && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.supervisor}
                </p>
              )}
            </div>

            {/* DATE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Event Date
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  name="eventDate"
                  type="date"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className={getInputClass(
                    "eventDate"
                  )}
                />
              </div>

              {errors.eventDate && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.eventDate}
                </p>
              )}
            </div>

            {/* EMPLOYEES */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Employees
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <Users
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  name="employees"
                  type="number"
                  min="1"
                  value={formData.employees}
                  onChange={handleChange}
                  placeholder="Enter number of employees"
                  className={getInputClass(
                    "employees"
                  )}
                />
              </div>

              {errors.employees && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.employees}
                </p>
              )}
            </div>

            {/* START TIME */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Start Time
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <Clock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  name="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={handleChange}
                  className={getInputClass(
                    "startTime"
                  )}
                />
              </div>

              {errors.startTime && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.startTime}
                </p>
              )}
            </div>

            {/* END TIME */}

            <div>
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                End Time
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">
                <Clock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  name="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={handleChange}
                  className={getInputClass(
                    "endTime"
                  )}
                />
              </div>

              {errors.endTime && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.endTime}
                </p>
              )}
            </div>

            {/* DETAILS */}

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-[#333333]">
                Event Details
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-3 top-3 text-[#999999]"
                />

                <textarea
                  name="eventDetails"
                  rows="4"
                  value={formData.eventDetails}
                  onChange={handleChange}
                  placeholder="Enter additional event details..."
                  className="w-full resize-none rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />
              </div>
            </div>
          </div>

          {/* ACTIONS */}

          <div className="flex flex-col-reverse gap-3 border-t border-[#EEEEEE] bg-[#FAFAFA] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <button
              type="button"
              onClick={() => navigate("/events")}
              className="flex items-center justify-center gap-2 rounded-lg border border-[#DDDDDD] bg-white px-5 py-2.5 text-sm font-medium text-[#555555] transition hover:bg-[#F5F5F5]"
            >
              <X size={17} />
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
            >
              <Save size={18} />
              Save Event
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

export default AddEvent;