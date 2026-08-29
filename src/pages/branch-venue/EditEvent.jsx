import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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

// =====================================================
// TEMPORARY EVENT DATA
// Later this will come from the backend API
// =====================================================

const events = [
  {
    id: 1,
    eventName: "Annual Corporate Meeting",
    eventCode: "EVT-KOC-001",
    client: "ABC Corporation",
    venue: "Grand Hyatt Kochi",
    branch: "Kochi",
    eventDate: "2026-09-05",
    startTime: "09:00",
    endTime: "17:00",
    supervisor: "Suresh Kumar",
    employees: "12",
    eventDetails:
      "Security deployment for annual corporate meeting.",
  },
  {
    id: 2,
    eventName: "Product Launch Event",
    eventCode: "EVT-KOC-002",
    client: "XYZ Industries",
    venue: "Lulu Convention Centre",
    branch: "Kochi",
    eventDate: "2026-09-12",
    startTime: "10:00",
    endTime: "18:00",
    supervisor: "Rajesh Menon",
    employees: "15",
    eventDetails:
      "Security arrangements for product launch.",
  },
  {
    id: 3,
    eventName: "Business Conference",
    eventCode: "EVT-CLT-001",
    client: "Global Solutions",
    venue: "Calicut Trade Centre",
    branch: "Calicut",
    eventDate: "2026-09-18",
    startTime: "08:30",
    endTime: "16:30",
    supervisor: "Vishnu Raj",
    employees: "10",
    eventDetails:
      "Conference security and entry management.",
  },
];

// =====================================================
// COMPONENT
// =====================================================

function EditEvent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const event = events.find(
    (item) => item.id === Number(id)
  );

  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState(
    event || {
      eventName: "",
      eventCode: "",
      client: "",
      venue: "",
      branch: "",
      eventDate: "",
      startTime: "",
      endTime: "",
      supervisor: "",
      employees: "",
      eventDetails: "",
    }
  );

  const [errors, setErrors] = useState({});

  // =====================================================
  // EVENT NOT FOUND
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
              The event you are trying to edit does not exist.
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
  // HANDLE CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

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
      newErrors.eventName = "Event name is required";
    }

    if (!formData.eventCode.trim()) {
      newErrors.eventCode = "Event code is required";
    }

    if (!formData.client.trim()) {
      newErrors.client = "Client is required";
    }

    if (!formData.venue.trim()) {
      newErrors.venue = "Venue is required";
    }

    if (!formData.branch.trim()) {
      newErrors.branch = "Branch is required";
    }

    if (!formData.eventDate) {
      newErrors.eventDate = "Event date is required";
    }

    if (!formData.startTime) {
      newErrors.startTime = "Start time is required";
    }

    if (!formData.endTime) {
      newErrors.endTime = "End time is required";
    }

    if (
      formData.startTime &&
      formData.endTime &&
      formData.endTime <= formData.startTime
    ) {
      newErrors.endTime =
        "End time must be later than start time";
    }

    if (!formData.supervisor.trim()) {
      newErrors.supervisor = "Supervisor is required";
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

    // Temporary frontend update
    // Backend API will be connected later
    console.log("Updated Event:", {
      id: event.id,
      ...formData,
    });

    alert("Event updated successfully!");

    navigate(`/events/${event.id}`);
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

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6">

        {/* Back */}

        <button
          type="button"
          onClick={() =>
            navigate(`/events/${event.id}`)
          }
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#666666] transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={18} />
          Back to Event Details
        </button>

        <div>

          <h1 className="text-2xl font-bold text-[#111111]">
            Edit Event
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Update the event information below.
          </p>

        </div>

      </div>


      {/* =================================================
          FORM CARD
      ================================================= */}

      <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* =================================================
            CARD HEADER
        ================================================= */}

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
                Modify the existing event details.
              </p>

            </div>

          </div>

        </div>


        {/* =================================================
            FORM
        ================================================= */}

        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">


            {/* =================================================
                EVENT NAME
            ================================================= */}

            <div>

              <label
                htmlFor="eventName"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="eventName"
                  name="eventName"
                  type="text"
                  value={formData.eventName}
                  onChange={handleChange}
                  placeholder="Enter event name"
                  className={getInputClass("eventName")}
                />

              </div>

              {errors.eventName && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.eventName}
                </p>
              )}

            </div>


            {/* =================================================
                EVENT CODE
            ================================================= */}

            <div>

              <label
                htmlFor="eventCode"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
                Event Code
                <span className="ml-1 text-[#C51F32]">
                  *
                </span>
              </label>

              <div className="relative">

                <Hash
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
                />

                <input
                  id="eventCode"
                  name="eventCode"
                  type="text"
                  value={formData.eventCode}
                  onChange={handleChange}
                  placeholder="Example: EVT-KOC-001"
                  className={`${getInputClass(
                    "eventCode"
                  )} uppercase`}
                />

              </div>

              {errors.eventCode && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.eventCode}
                </p>
              )}

            </div>


            {/* =================================================
                CLIENT
            ================================================= */}

            <div>

              <label
                htmlFor="client"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="client"
                  name="client"
                  type="text"
                  value={formData.client}
                  onChange={handleChange}
                  placeholder="Enter client name"
                  className={getInputClass("client")}
                />

              </div>

              {errors.client && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.client}
                </p>
              )}

            </div>


            {/* =================================================
                VENUE
            ================================================= */}

            <div>

              <label
                htmlFor="venue"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="venue"
                  name="venue"
                  type="text"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Enter venue name"
                  className={getInputClass("venue")}
                />

              </div>

              {errors.venue && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.venue}
                </p>
              )}

            </div>


            {/* =================================================
                BRANCH
            ================================================= */}

            <div>

              <label
                htmlFor="branch"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="branch"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className={`${getInputClass(
                    "branch"
                  )} bg-white`}
                >

                  <option value="">
                    Select branch
                  </option>

                  <option value="Kochi">
                    Kochi
                  </option>

                  <option value="Calicut">
                    Calicut
                  </option>

                  <option value="Trivandrum">
                    Trivandrum
                  </option>

                  <option value="Kannur">
                    Kannur
                  </option>

                </select>

              </div>

              {errors.branch && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.branch}
                </p>
              )}

            </div>


            {/* =================================================
                SUPERVISOR
            ================================================= */}

            <div>

              <label
                htmlFor="supervisor"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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

                <input
                  id="supervisor"
                  name="supervisor"
                  type="text"
                  value={formData.supervisor}
                  onChange={handleChange}
                  placeholder="Enter supervisor name"
                  className={getInputClass(
                    "supervisor"
                  )}
                />

              </div>

              {errors.supervisor && (
                <p className="mt-1.5 text-xs text-[#C51F32]">
                  {errors.supervisor}
                </p>
              )}

            </div>


            {/* =================================================
                EVENT DATE
            ================================================= */}

            <div>

              <label
                htmlFor="eventDate"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="eventDate"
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


            {/* =================================================
                NUMBER OF EMPLOYEES
            ================================================= */}

            <div>

              <label
                htmlFor="employees"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="employees"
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


            {/* =================================================
                START TIME
            ================================================= */}

            <div>

              <label
                htmlFor="startTime"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="startTime"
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


            {/* =================================================
                END TIME
            ================================================= */}

            <div>

              <label
                htmlFor="endTime"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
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
                  id="endTime"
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


            {/* =================================================
                EVENT DETAILS
            ================================================= */}

            <div className="sm:col-span-2">

              <label
                htmlFor="eventDetails"
                className="mb-2 block text-sm font-medium text-[#333333]"
              >
                Event Details
              </label>

              <div className="relative">

                <FileText
                  size={18}
                  className="absolute left-3 top-3 text-[#999999]"
                />

                <textarea
                  id="eventDetails"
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


          {/* =================================================
              FORM ACTIONS
          ================================================= */}

          <div className="flex flex-col-reverse gap-3 border-t border-[#EEEEEE] bg-[#FAFAFA] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">

            {/* Cancel */}

            <button
              type="button"
              onClick={() =>
                navigate(`/events/${event.id}`)
              }
              className="flex items-center justify-center gap-2 rounded-lg border border-[#DDDDDD] bg-white px-5 py-2.5 text-sm font-medium text-[#555555] transition hover:bg-[#F5F5F5]"
            >
              <X size={17} />
              Cancel
            </button>


            {/* Save */}

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
            >

              <Save size={18} />

              Save Changes

            </button>

          </div>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default EditEvent;

