import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  User,
  Phone,
  Hash,
  Users,
  MapPinned,
  Pencil,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// Temporary data
// This will later come from the backend API
const branches = [
  {
    id: 1,
    name: "Kochi Branch",
    code: "KOC-001",
    address: "Kaloor, Kochi, Kerala",
    manager: "Anil Kumar",
    contact: "9876543210",
    employees: 48,
    venues: 6,
  },
  {
    id: 2,
    name: "Thrissur Branch",
    code: "TSR-001",
    address: "MG Road, Thrissur, Kerala",
    manager: "Rahul Kumar",
    contact: "9876543211",
    employees: 32,
    venues: 4,
  },
];

function BranchDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const branch = branches.find(
    (item) => item.id === Number(id)
  );

  // Branch not found
  if (!branch) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">

            <Building2
              size={48}
              className="mx-auto mb-4 text-gray-300"
            />

            <h2 className="text-xl font-semibold text-[#111111]">
              Branch Not Found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              The branch you are looking for does not exist.
            </p>

            <button
              type="button"
              onClick={() => navigate("/branches")}
              className="mt-5 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
            >
              Back to Branches
            </button>

          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      {/* =========================
          PAGE HEADER
      ========================= */}
      <div className="mb-6">

        <button
          type="button"
          onClick={() => navigate("/branches")}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={18} />
          Back to Branches
        </button>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                <Building2 size={22} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-[#111111]">
                  {branch.name}
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Branch details and operational information
                </p>
              </div>

            </div>
          </div>

          {/* Edit Button */}
          <button
            type="button"
            onClick={() => navigate(`/branches/${branch.id}/edit`)}
            className="flex items-center justify-center gap-2 rounded-lg border border-[#DDDDDD] bg-white px-4 py-2.5 text-sm font-medium text-[#444444] transition hover:border-[#C51F32] hover:text-[#C51F32]"
          >
            <Pencil size={17} />
            Edit Branch
          </button>

        </div>

      </div>

      {/* =========================
          BRANCH OVERVIEW
      ========================= */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Employees */}
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Employees
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {branch.employees}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <Users size={21} />
            </div>

          </div>

        </div>

        {/* Venues */}
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Active Venues
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {branch.venues}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <MapPinned size={21} />
            </div>

          </div>

        </div>

        {/* Branch Code */}
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Branch Code
              </p>

              <p className="mt-2 text-lg font-bold text-[#111111]">
                {branch.code}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <Hash size={21} />
            </div>

          </div>

        </div>

        {/* Status */}
        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                Status
              </p>

              <p className="mt-2 text-lg font-bold text-green-600">
                Active
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50">
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>

          </div>

        </div>

      </div>

      {/* =========================
          BRANCH INFORMATION
      ========================= */}
      <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* Header */}
        <div className="border-b border-[#EEEEEE] px-5 py-4 sm:px-6">

          <h2 className="text-base font-semibold text-[#111111]">
            Branch Information
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Basic information and contact details of the branch.
          </p>

        </div>

        {/* Information */}
        <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 sm:p-6">

          {/* Branch Name */}
          <div className="flex gap-3">

            <Building2
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Branch Name
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {branch.name}
              </p>
            </div>

          </div>

          {/* Branch Code */}
          <div className="flex gap-3">

            <Hash
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Branch Code
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {branch.code}
              </p>
            </div>

          </div>

          {/* Manager */}
          <div className="flex gap-3">

            <User
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Branch Manager
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {branch.manager}
              </p>
            </div>

          </div>

          {/* Contact */}
          <div className="flex gap-3">

            <Phone
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Contact Number
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {branch.contact}
              </p>
            </div>

          </div>

          {/* Address */}
          <div className="flex gap-3 sm:col-span-2">

            <MapPin
              size={19}
              className="mt-0.5 text-[#C51F32]"
            />

            <div>
              <p className="text-xs text-gray-500">
                Branch Address
              </p>

              <p className="mt-1 text-sm font-medium text-[#111111]">
                {branch.address}
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* =========================
          VENUES SECTION
      ========================= */}
      <div className="mt-6 rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        <div className="flex items-center justify-between border-b border-[#EEEEEE] px-5 py-4 sm:px-6">

          <div>
            <h2 className="text-base font-semibold text-[#111111]">
              Venues
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Client locations assigned to this branch.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/venues/add")}
            className="flex items-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#A91829]"
          >
            <MapPinned size={17} />
            Add Venue
          </button>

        </div>

        <div className="p-5 sm:p-6">

          <div className="rounded-lg border border-dashed border-[#DDDDDD] px-5 py-10 text-center">

            <MapPinned
              size={32}
              className="mx-auto mb-3 text-gray-300"
            />

            <p className="text-sm font-medium text-gray-600">
              No venue data available yet
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Venues assigned to this branch will appear here.
            </p>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default BranchDetails;