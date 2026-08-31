import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  MoreVertical,
  MapPin,
  Users,
  Phone,
  Pencil,
  Eye,
  Trash2,
  X,
  AlertTriangle,
  Power,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// =====================================================
// DUMMY BRANCH DATA
// =====================================================

const initialBranches = [
  {
    id: 1,
    code: "KOC-001",
    name: "Kochi",
    address: "Kaloor, Kochi, Kerala",
    manager: "Anil Kumar",
    contact: "9876543210",
    employees: 45,
    status: "Active",
  },

  {
    id: 2,
    code: "CLT-001",
    name: "Calicut",
    address: "Mavoor Road, Calicut, Kerala",
    manager: "Rahul Kumar",
    contact: "9876543211",
    employees: 32,
    status: "Active",
  },

  {
    id: 3,
    code: "TVM-001",
    name: "Trivandrum",
    address: "Pattom, Trivandrum, Kerala",
    manager: "Arun Raj",
    contact: "9876543212",
    employees: 28,
    status: "Active",
  },

  {
    id: 4,
    code: "KNR-001",
    name: "Kannur",
    address: "Thavakkara, Kannur, Kerala",
    manager: "Vishnu Prasad",
    contact: "9876543213",
    employees: 18,
    status: "Inactive",
  },
];

// =====================================================
// BRANCHES
// =====================================================

function Branches() {
  const navigate = useNavigate();

  // =====================================================
  // STATES
  // =====================================================

  const [branches, setBranches] = useState(initialBranches);

  const [search, setSearch] = useState("");

  const [openMenu, setOpenMenu] = useState(null);

  const [deleteBranch, setDeleteBranch] = useState(null);

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredBranches = branches.filter((branch) => {
    const searchValue = search.trim().toLowerCase();

    return (
      branch.name.toLowerCase().includes(searchValue) ||
      branch.code.toLowerCase().includes(searchValue) ||
      branch.manager.toLowerCase().includes(searchValue) ||
      branch.address.toLowerCase().includes(searchValue)
    );
  });

  // =====================================================
  // ACTIVATE / DEACTIVATE BRANCH
  // =====================================================

  const handleToggleStatus = (branchId) => {
    setBranches((previousBranches) =>
      previousBranches.map((branch) =>
        branch.id === branchId
          ? {
              ...branch,
              status:
                branch.status === "Active"
                  ? "Inactive"
                  : "Active",
            }
          : branch
      )
    );

    setOpenMenu(null);
  };

  // =====================================================
  // DELETE BRANCH
  // =====================================================

  const handleDeleteBranch = () => {
    if (!deleteBranch) return;

    setBranches((previousBranches) =>
      previousBranches.filter(
        (branch) => branch.id !== deleteBranch.id
      )
    );

    setDeleteBranch(null);
    setOpenMenu(null);
  };

  // =====================================================
  // SUMMARY DATA
  // =====================================================

  const activeBranches = branches.filter(
    (branch) => branch.status === "Active"
  ).length;

  const inactiveBranches = branches.filter(
    (branch) => branch.status === "Inactive"
  ).length;

  const totalEmployees = branches.reduce(
    (total, branch) => total + branch.employees,
    0
  );

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-[#111111]">
            Branch Management
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Manage company branches, managers and branch operations.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/branches/add")}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
        >
          <Plus size={18} />
          Add Branch
        </button>

      </div>


      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Total Branches */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Total Branches
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {branches.length}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <MapPin size={21} />
            </div>

          </div>

        </div>


        {/* Active Branches */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Active Branches
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {activeBranches}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F3F8F3] text-green-600">
              <Power size={21} />
            </div>

          </div>

        </div>


        {/* Inactive Branches */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Inactive Branches
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {inactiveBranches}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-gray-500">
              <Power size={21} />
            </div>

          </div>

        </div>


        {/* Total Employees */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Employees Across Branches
              </p>

              <p className="mt-2 text-2xl font-bold text-[#111111]">
                {totalEmployees}
              </p>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5F5F5] text-[#555555]">
              <Users size={21} />
            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          BRANCH TABLE CARD
      ================================================= */}

      <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* =================================================
            TABLE HEADER
        ================================================= */}

        <div className="flex flex-col gap-4 border-b border-[#EEEEEE] p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Branches
            </h2>

            <p className="mt-1 text-xs text-[#777777]">
              View and manage all company branches.
            </p>

          </div>


          {/* SEARCH */}

          <div className="relative w-full sm:w-72">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search branches..."
              className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />

          </div>

        </div>


        {/* =================================================
            TABLE
        ================================================= */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[900px]">

            <thead>

              <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Branch
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Code
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Manager
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Contact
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

              {filteredBranches.map((branch) => (

                <tr
                  key={branch.id}
                  className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                >

                  {/* =================================================
                      BRANCH
                  ================================================= */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                        <MapPin size={18} />
                      </div>

                      <div>

                        <p className="text-sm font-semibold text-[#222222]">
                          {branch.name}
                        </p>

                        <p className="mt-0.5 text-xs text-[#888888]">
                          {branch.address}
                        </p>

                      </div>

                    </div>

                  </td>


                  {/* =================================================
                      CODE
                  ================================================= */}

                  <td className="px-5 py-4">

                    <span className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-xs font-semibold text-[#555555]">
                      {branch.code}
                    </span>

                  </td>


                  {/* =================================================
                      MANAGER
                  ================================================= */}

                  <td className="px-5 py-4">

                    <p className="text-sm font-medium text-[#333333]">
                      {branch.manager}
                    </p>

                  </td>


                  {/* =================================================
                      CONTACT
                  ================================================= */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2 text-sm text-[#555555]">

                      <Phone size={15} />

                      {branch.contact}

                    </div>

                  </td>


                  {/* =================================================
                      EMPLOYEES
                  ================================================= */}

                  <td className="px-5 py-4">

                    <div className="flex items-center gap-2 text-sm text-[#555555]">

                      <Users size={15} />

                      {branch.employees}

                    </div>

                  </td>


                  {/* =================================================
                      STATUS
                  ================================================= */}

                  <td className="px-5 py-4">

                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                        branch.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {branch.status}
                    </span>

                  </td>


                  {/* =================================================
                      ACTIONS
                  ================================================= */}

                  <td className="relative px-5 py-4 text-right">

                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenu(
                          openMenu === branch.id
                            ? null
                            : branch.id
                        )
                      }
                      className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-[#C51F32]"
                    >
                      <MoreVertical size={18} />
                    </button>


                    {/* =================================================
                        ACTION MENU
                    ================================================= */}

                    {openMenu === branch.id && (

                      <div className="absolute right-5 top-12 z-20 w-48 rounded-lg border border-[#E5E5E5] bg-white p-1.5 text-left shadow-lg">

                        {/* VIEW */}

                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(`/branches/${branch.id}`);
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                        >
                          <Eye size={16} />
                          View
                        </button>


                        {/* EDIT */}

                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            navigate(`/branches/${branch.id}/edit`);
                          }}
                          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-[#444444] transition hover:bg-[#F7F7F7]"
                        >
                          <Pencil size={16} />
                          Edit
                        </button>


                        {/* =================================================
                            ACTIVATE / DEACTIVATE
                        ================================================= */}

                        <button
                          type="button"
                          onClick={() =>
                            handleToggleStatus(branch.id)
                          }
                          className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
                            branch.status === "Active"
                              ? "text-orange-600 hover:bg-orange-50"
                              : "text-green-600 hover:bg-green-50"
                          }`}
                        >

                          <Power size={16} />

                          {branch.status === "Active"
                            ? "Deactivate"
                            : "Activate"}

                        </button>


                        {/* DELETE */}

                        <button
                          type="button"
                          onClick={() => {
                            setDeleteBranch(branch);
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


              {/* =================================================
                  NO RESULTS
              ================================================= */}

              {filteredBranches.length === 0 && (

                <tr>

                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center"
                  >

                    <div className="flex flex-col items-center">

                      <MapPin
                        size={35}
                        className="mb-3 text-gray-300"
                      />

                      <p className="text-sm font-medium text-[#555555]">
                        No branches found
                      </p>

                      <p className="mt-1 text-xs text-[#999999]">
                        Try changing your search.
                      </p>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* =================================================
          DELETE CONFIRMATION MODAL
      ================================================= */}

      {deleteBranch && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

            {/* TOP */}

            <div className="flex items-start justify-between">

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={() => setDeleteBranch(null)}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
              >
                <X size={19} />
              </button>

            </div>


            {/* CONTENT */}

            <div className="mt-4">

              <h2 className="text-lg font-semibold text-[#111111]">
                Delete Branch?
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">

                Are you sure you want to delete{" "}

                <span className="font-semibold text-gray-700">
                  {deleteBranch.name}
                </span>

                ?

              </p>

              <p className="mt-2 text-xs text-gray-400">
                This action cannot be undone.
              </p>

            </div>


            {/* BUTTONS */}

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              {/* CANCEL */}

              <button
                type="button"
                onClick={() => setDeleteBranch(null)}
                className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>


              {/* DELETE */}

              <button
                type="button"
                onClick={handleDeleteBranch}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
              >
                <Trash2 size={17} />
                Delete Branch
              </button>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default Branches;