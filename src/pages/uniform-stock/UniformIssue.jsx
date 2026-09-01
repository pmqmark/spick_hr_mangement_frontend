
import React, { useState } from "react";
import {
  PackagePlus,
  Search,
  Plus,
  X,
  Eye,
  Pencil,
  Trash2,
  Calendar,
  User,
  Package,
  Hash,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

function UniformIssue() {
  // =========================
  // MOCK EMPLOYEE DATA
  // =========================

  const employees = [
    {
      id: 1,
      code: "KOC-SEC-26-001",
      name: "Arun Kumar",
      branch: "Kochi",
    },
    {
      id: 2,
      code: "KOC-SEC-26-002",
      name: "Rahul Das",
      branch: "Kochi",
    },
    {
      id: 3,
      code: "MAL-SEC-26-003",
      name: "Nithin Raj",
      branch: "Malappuram",
    },
    {
      id: 4,
      code: "KOC-SEC-26-004",
      name: "Shameer Ali",
      branch: "Kochi",
    },
  ];

  // =========================
  // MOCK UNIFORM DATA
  // =========================

  const uniformItems = [
    {
      id: 1,
      name: "Security Shirt",
      size: "M",
      available: 25,
    },
    {
      id: 2,
      name: "Security Shirt",
      size: "L",
      available: 18,
    },
    {
      id: 3,
      name: "Security Pant",
      size: "M",
      available: 20,
    },
    {
      id: 4,
      name: "Security Pant",
      size: "L",
      available: 15,
    },
    {
      id: 5,
      name: "Security Cap",
      size: "Free Size",
      available: 30,
    },
    {
      id: 6,
      name: "Safety Shoes",
      size: "9",
      available: 12,
    },
  ];

  // =========================
  // STATUS OPTIONS
  // =========================

  const statusOptions = [
    "Issued",
    "Cancelled",
  ];

  // =========================
  // ISSUED RECORDS
  // =========================

  const [issuedRecords, setIssuedRecords] = useState([
    {
      id: 1,
      employeeCode: "KOC-SEC-26-001",
      employeeName: "Arun Kumar",
      item: "Security Shirt",
      size: "M",
      quantity: 2,
      issueDate: "2026-08-28",
      status: "Issued",
    },
    {
      id: 2,
      employeeCode: "KOC-SEC-26-002",
      employeeName: "Rahul Das",
      item: "Security Pant",
      size: "L",
      quantity: 2,
      issueDate: "2026-08-27",
      status: "Issued",
    },
    {
      id: 3,
      employeeCode: "MAL-SEC-26-003",
      employeeName: "Nithin Raj",
      item: "Security Cap",
      size: "Free Size",
      quantity: 1,
      issueDate: "2026-08-25",
      status: "Issued",
    },
  ]);

  // =========================
  // STATES
  // =========================

  const [showModal, setShowModal] = useState(false);
  const [viewRecord, setViewRecord] = useState(null);
  const [editRecord, setEditRecord] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    employee: "",
    item: "",
    quantity: 1,
    issueDate: new Date().toISOString().split("T")[0],
    status: "Issued",
    notes: "",
  });

  // =========================
  // STATUS BADGE
  // =========================

  const getStatusClasses = (status) => {
    switch (status) {
      case "Issued":
        return "bg-green-50 text-green-700";

      case "Partially Returned":
        return "bg-yellow-50 text-yellow-700";

      case "Returned":
        return "bg-blue-50 text-blue-700";

      case "Lost":
        return "bg-red-50 text-red-700";

      case "Damaged":
        return "bg-orange-50 text-orange-700";

      case "Cancelled":
        return "bg-gray-100 text-gray-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // =========================
  // SEARCH
  // =========================

  const filteredRecords = issuedRecords.filter((record) => {
    const search = searchTerm.toLowerCase();

    return (
      record.employeeName.toLowerCase().includes(search) ||
      record.employeeCode.toLowerCase().includes(search) ||
      record.item.toLowerCase().includes(search) ||
      record.status.toLowerCase().includes(search)
    );
  });

  // =========================
  // FORM CHANGE
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setFormData({
      employee: "",
      item: "",
      quantity: 1,
      issueDate: new Date().toISOString().split("T")[0],
      status: "Issued",
      notes: "",
    });

    setEditRecord(null);
  };

  // =========================
  // OPEN ADD MODAL
  // =========================

  const handleAdd = () => {
    resetForm();
    setShowModal(true);
  };

  // =========================
  // OPEN EDIT MODAL
  // =========================

  const handleEdit = (record) => {
    const employee = employees.find(
      (emp) => emp.code === record.employeeCode
    );

    const uniform = uniformItems.find(
      (item) =>
        item.name === record.item &&
        item.size === record.size
    );

    setFormData({
      employee: employee ? employee.id : "",
      item: uniform ? uniform.id : "",
      quantity: record.quantity,
      issueDate: record.issueDate,
      status: record.status || "Issued",
      notes: record.notes || "",
    });

    setEditRecord(record);
    setShowModal(true);
  };

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedEmployee = employees.find(
      (employee) =>
        employee.id === Number(formData.employee)
    );

    const selectedItem = uniformItems.find(
      (item) => item.id === Number(formData.item)
    );

    if (!selectedEmployee || !selectedItem) {
      alert("Please select employee and uniform item.");
      return;
    }

    if (Number(formData.quantity) <= 0) {
      alert("Quantity must be greater than 0.");
      return;
    }

    if (
      Number(formData.quantity) >
      selectedItem.available
    ) {
      alert(
        `Only ${selectedItem.available} items are available in stock.`
      );
      return;
    }

    if (!formData.status) {
      alert("Please select a status.");
      return;
    }

    // =========================
    // UPDATE EXISTING RECORD
    // =========================

    if (editRecord) {
      setIssuedRecords((prev) =>
        prev.map((record) =>
          record.id === editRecord.id
            ? {
                ...record,
                employeeCode: selectedEmployee.code,
                employeeName: selectedEmployee.name,
                item: selectedItem.name,
                size: selectedItem.size,
                quantity: Number(formData.quantity),
                issueDate: formData.issueDate,
                status: formData.status,
                notes: formData.notes,
              }
            : record
        )
      );
    }

    // =========================
    // CREATE NEW RECORD
    // =========================

    else {
      const newRecord = {
        id: Date.now(),
        employeeCode: selectedEmployee.code,
        employeeName: selectedEmployee.name,
        item: selectedItem.name,
        size: selectedItem.size,
        quantity: Number(formData.quantity),
        issueDate: formData.issueDate,
        status: formData.status,
        notes: formData.notes,
      };

      setIssuedRecords((prev) => [
        newRecord,
        ...prev,
      ]);
    }

    setShowModal(false);
    resetForm();
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this uniform issue record?"
    );

    if (!confirmed) return;

    setIssuedRecords((prev) =>
      prev.filter((record) => record.id !== id)
    );
  };

  return (
    <DashboardLayout>

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">

            <Package size={16} />

            <span>
              Uniform & Stock Management
            </span>

            <span>/</span>

            <span className="text-[#C51F32]">
              Uniform Issue
            </span>

          </div>

          <h1 className="text-2xl font-bold text-[#111111]">
            Uniform Issue
          </h1>

          <p className="mt-1 text-sm text-[#777777]">
            Issue uniforms and other company items to employees.
          </p>

        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
        >
          <Plus size={18} />
          Issue Uniform
        </button>

      </div>


      {/* =================================================
          SUMMARY CARDS
      ================================================= */}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* Total Issues */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Total Issue Records
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#111111]">
                {issuedRecords.length}
              </h2>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
              <PackagePlus size={22} />
            </div>

          </div>

        </div>


        {/* Total Quantity */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Items Issued
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#111111]">
                {issuedRecords.reduce(
                  (total, record) =>
                    total + record.quantity,
                  0
                )}
              </h2>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5F5F5] text-[#555555]">
              <Hash size={22} />
            </div>

          </div>

        </div>


        {/* Employees */}

        <div className="rounded-xl border border-[#E5E5E5] bg-white p-5 shadow-sm">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-[#777777]">
                Employees Served
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#111111]">
                {
                  new Set(
                    issuedRecords.map(
                      (record) =>
                        record.employeeCode
                    )
                  ).size
                }
              </h2>

            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5F5F5] text-[#555555]">
              <User size={22} />
            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          TABLE CARD
      ================================================= */}

      <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

        {/* Table Header */}

        <div className="flex flex-col gap-4 border-b border-[#EEEEEE] p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h2 className="text-base font-semibold text-[#111111]">
              Issued Uniforms
            </h2>

            <p className="mt-1 text-xs text-[#777777]">
              Track uniforms issued to employees.
            </p>

          </div>


          {/* Search */}

          <div className="relative w-full sm:w-80">

            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999999]"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              placeholder="Search employee, item or status..."
              className="w-full rounded-lg border border-[#DDDDDD] py-2.5 pl-10 pr-4 text-sm text-[#333333] outline-none transition placeholder:text-[#999999] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
            />

          </div>

        </div>


        {/* =================================================
            TABLE
        ================================================= */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px]">

            <thead>

              <tr className="border-b border-[#EEEEEE] bg-[#FAFAFA]">

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Employee
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Item
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Size
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Quantity
                </th>

                <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-[#777777]">
                  Issue Date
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

              {filteredRecords.length > 0 ? (

                filteredRecords.map((record) => (

                  <tr
                    key={record.id}
                    className="border-b border-[#F0F0F0] transition hover:bg-[#FCFCFC]"
                  >

                    {/* Employee */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF1F3] text-[#C51F32]">
                          <User size={17} />
                        </div>

                        <div>

                          <p className="text-sm font-medium text-[#222222]">
                            {record.employeeName}
                          </p>

                          <p className="text-xs text-[#888888]">
                            {record.employeeCode}
                          </p>

                        </div>

                      </div>

                    </td>


                    {/* Item */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2">

                        <Package
                          size={17}
                          className="text-[#999999]"
                        />

                        <span className="text-sm text-[#555555]">
                          {record.item}
                        </span>

                      </div>

                    </td>


                    {/* Size */}

                    <td className="px-5 py-4 text-sm text-[#555555]">
                      {record.size}
                    </td>


                    {/* Quantity */}

                    <td className="px-5 py-4">

                      <span className="rounded-md bg-[#F5F5F5] px-2.5 py-1 text-sm font-medium text-[#555555]">
                        {record.quantity}
                      </span>

                    </td>


                    {/* Date */}

                    <td className="px-5 py-4">

                      <div className="flex items-center gap-2 text-sm text-[#555555]">

                        <Calendar
                          size={16}
                          className="text-[#999999]"
                        />

                        {record.issueDate}

                      </div>

                    </td>


                    {/* Status */}

                    <td className="px-5 py-4">

                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                          record.status
                        )}`}
                      >
                        {record.status}
                      </span>

                    </td>


                    {/* Actions */}

                    <td className="px-5 py-4">

                      <div className="flex justify-end gap-1">

                        <button
                          type="button"
                          onClick={() =>
                            setViewRecord(record)
                          }
                          className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-[#C51F32]"
                          title="View"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(record)
                          }
                          className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-blue-600"
                          title="Edit"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(record.id)
                          }
                          className="rounded-lg p-2 text-[#777777] transition hover:bg-[#F5F5F5] hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center"
                  >

                    <Package
                      size={40}
                      className="mx-auto mb-3 text-gray-300"
                    />

                    <p className="text-sm font-medium text-[#555555]">
                      No uniform issue records found
                    </p>

                    <p className="mt-1 text-xs text-[#999999]">
                      Try changing your search or issue a new uniform.
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>


      {/* =================================================
          ADD / EDIT MODAL
      ================================================= */}

      {showModal && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-2xl rounded-xl bg-white shadow-2xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

              <div>

                <h2 className="text-lg font-semibold text-gray-900">
                  {editRecord
                    ? "Edit Uniform Issue"
                    : "Issue Uniform"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {editRecord
                    ? "Update the uniform issue details."
                    : "Assign a uniform or company item to an employee."}
                </p>

              </div>

              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>

            </div>


            {/* Modal Body */}

            <form
              onSubmit={handleSubmit}
              className="p-6"
            >

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* Employee */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Employee
                    <span className="text-[#C51F32]">
                      {" "}*
                    </span>
                  </label>

                  <select
                    name="employee"
                    value={formData.employee}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  >

                    <option value="">
                      Select employee
                    </option>

                    {employees.map((employee) => (

                      <option
                        key={employee.id}
                        value={employee.id}
                      >
                        {employee.name} — {employee.code}
                      </option>

                    ))}

                  </select>

                </div>


                {/* Uniform Item */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Uniform / Item
                    <span className="text-[#C51F32]">
                      {" "}*
                    </span>
                  </label>

                  <select
                    name="item"
                    value={formData.item}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  >

                    <option value="">
                      Select item
                    </option>

                    {uniformItems.map((item) => (

                      <option
                        key={item.id}
                        value={item.id}
                      >
                        {item.name} — Size {item.size} — Stock:{" "}
                        {item.available}
                      </option>

                    ))}

                  </select>

                </div>


                {/* Quantity */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Quantity
                    <span className="text-[#C51F32]">
                      {" "}*
                    </span>
                  </label>

                  <input
                    type="number"
                    name="quantity"
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>


                {/* Issue Date */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Issue Date
                    <span className="text-[#C51F32]">
                      {" "}*
                    </span>
                  </label>

                  <input
                    type="date"
                    name="issueDate"
                    value={formData.issueDate}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  />

                </div>


                {/* Status */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Status
                    <span className="text-[#C51F32]">
                      {" "}*
                    </span>
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                  >

                    {statusOptions.map((status) => (

                      <option
                        key={status}
                        value={status}
                      >
                        {status}
                      </option>

                    ))}

                  </select>

                </div>

              </div>


              {/* Notes */}

              <div className="mt-5">

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Notes
                </label>

                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Add any additional notes..."
                  className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

              </div>


              {/* Selected Item Info */}

              {formData.item && (

                <div className="mt-5 rounded-lg bg-gray-50 p-4">

                  {(() => {

                    const selectedItem =
                      uniformItems.find(
                        (item) =>
                          item.id ===
                          Number(formData.item)
                      );

                    if (!selectedItem) {
                      return null;
                    }

                    return (

                      <div className="flex items-center justify-between">

                        <div className="flex items-center gap-3">

                          <div className="rounded-lg bg-white p-2 shadow-sm">

                            <Package
                              size={18}
                              className="text-[#C51F32]"
                            />

                          </div>

                          <div>

                            <p className="text-sm font-medium text-gray-800">
                              {selectedItem.name}
                            </p>

                            <p className="text-xs text-gray-500">
                              Size: {selectedItem.size}
                            </p>

                          </div>

                        </div>

                        <div className="text-right">

                          <p className="text-xs text-gray-500">
                            Available Stock
                          </p>

                          <p className="text-sm font-semibold text-gray-900">
                            {selectedItem.available}
                          </p>

                        </div>

                      </div>

                    );

                  })()}

                </div>

              )}


              {/* Buttons */}

              <div className="mt-6 flex justify-end gap-3">

                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#A91829]"
                >
                  {editRecord
                    ? "Update Issue"
                    : "Issue Uniform"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}


      {/* =================================================
          VIEW MODAL
      ================================================= */}

      {viewRecord && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-lg rounded-xl bg-white shadow-2xl">

            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

              <div>

                <h2 className="text-lg font-semibold text-gray-900">
                  Issue Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Uniform issue information
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  setViewRecord(null)
                }
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>


            <div className="space-y-4 p-6">

              {/* Employee */}

              <div className="rounded-lg bg-gray-50 p-4">

                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                  Employee
                </p>

                <p className="text-sm font-semibold text-gray-900">
                  {viewRecord.employeeName}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {viewRecord.employeeCode}
                </p>

              </div>


              <div className="grid grid-cols-2 gap-4">

                {/* Item */}

                <div className="rounded-lg border border-gray-200 p-4">

                  <p className="mb-1 text-xs text-gray-500">
                    Item
                  </p>

                  <p className="text-sm font-medium text-gray-900">
                    {viewRecord.item}
                  </p>

                </div>


                {/* Size */}

                <div className="rounded-lg border border-gray-200 p-4">

                  <p className="mb-1 text-xs text-gray-500">
                    Size
                  </p>

                  <p className="text-sm font-medium text-gray-900">
                    {viewRecord.size}
                  </p>

                </div>


                {/* Quantity */}

                <div className="rounded-lg border border-gray-200 p-4">

                  <p className="mb-1 text-xs text-gray-500">
                    Quantity
                  </p>

                  <p className="text-sm font-medium text-gray-900">
                    {viewRecord.quantity}
                  </p>

                </div>


                {/* Issue Date */}

                <div className="rounded-lg border border-gray-200 p-4">

                  <p className="mb-1 text-xs text-gray-500">
                    Issue Date
                  </p>

                  <p className="text-sm font-medium text-gray-900">
                    {viewRecord.issueDate}
                  </p>

                </div>

              </div>


              {/* Status */}

              <div className="rounded-lg border border-gray-200 p-4">

                <p className="mb-2 text-xs text-gray-500">
                  Status
                </p>

                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(
                    viewRecord.status
                  )}`}
                >
                  {viewRecord.status}
                </span>

              </div>


              {/* Notes */}

              {viewRecord.notes && (

                <div className="rounded-lg border border-gray-200 p-4">

                  <p className="mb-1 text-xs text-gray-500">
                    Notes
                  </p>

                  <p className="text-sm text-gray-700">
                    {viewRecord.notes}
                  </p>

                </div>

              )}


              <div className="flex justify-end pt-2">

                <button
                  type="button"
                  onClick={() =>
                    setViewRecord(null)
                  }
                  className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#A91829]"
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </DashboardLayout>
  );
}

export default UniformIssue;

