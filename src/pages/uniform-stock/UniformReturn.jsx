import React, { useState } from "react";
import {
  PackageCheck,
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
  RotateCcw,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

// =====================================================
// MOCK EMPLOYEE DATA
// =====================================================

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

// =====================================================
// MOCK UNIFORM DATA
// =====================================================

const uniformItems = [
  {
    id: 1,
    name: "Security Shirt",
    size: "M",
  },
  {
    id: 2,
    name: "Security Shirt",
    size: "L",
  },
  {
    id: 3,
    name: "Security Pant",
    size: "M",
  },
  {
    id: 4,
    name: "Security Pant",
    size: "L",
  },
  {
    id: 5,
    name: "Security Cap",
    size: "Free Size",
  },
  {
    id: 6,
    name: "Safety Shoes",
    size: "9",
  },
];

// =====================================================
// INITIAL RETURN RECORDS
// =====================================================

const initialReturnRecords = [
  {
    id: 1,
    employeeCode: "KOC-SEC-26-001",
    employeeName: "Arun Kumar",
    item: "Security Shirt",
    size: "M",
    quantity: 1,
    returnDate: "2026-08-30",
    condition: "Good",
    status: "Returned",
    notes: "Returned after replacement.",
  },
  {
    id: 2,
    employeeCode: "KOC-SEC-26-002",
    employeeName: "Rahul Das",
    item: "Security Pant",
    size: "L",
    quantity: 1,
    returnDate: "2026-08-29",
    condition: "Damaged",
    status: "Returned",
    notes: "Minor damage near the pocket.",
  },
  {
    id: 3,
    employeeCode: "MAL-SEC-26-003",
    employeeName: "Nithin Raj",
    item: "Security Cap",
    size: "Free Size",
    quantity: 1,
    returnDate: "2026-08-28",
    condition: "Good",
    status: "Returned",
    notes: "",
  },
];

// =====================================================
// UNIFORM RETURN
// =====================================================

function UniformReturn() {
  // =====================================================
  // STATES
  // =====================================================

  const [returnRecords, setReturnRecords] = useState(
    initialReturnRecords
  );

  const [showModal, setShowModal] = useState(false);

  const [viewRecord, setViewRecord] = useState(null);

  const [editRecord, setEditRecord] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    employee: "",
    item: "",
    quantity: 1,
    returnDate: new Date().toISOString().split("T")[0],
    condition: "Good",
    notes: "",
  });

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredRecords = returnRecords.filter((record) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      record.employeeName.toLowerCase().includes(search) ||
      record.employeeCode.toLowerCase().includes(search) ||
      record.item.toLowerCase().includes(search) ||
      record.condition.toLowerCase().includes(search)
    );
  });

  // =====================================================
  // FORM CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // RESET FORM
  // =====================================================

  const resetForm = () => {
    setFormData({
      employee: "",
      item: "",
      quantity: 1,
      returnDate: new Date().toISOString().split("T")[0],
      condition: "Good",
      notes: "",
    });

    setEditRecord(null);
  };

  // =====================================================
  // OPEN ADD MODAL
  // =====================================================

  const handleAdd = () => {
    resetForm();
    setShowModal(true);
  };

  // =====================================================
  // OPEN EDIT MODAL
  // =====================================================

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
      returnDate: record.returnDate,
      condition: record.condition,
      notes: record.notes || "",
    });

    setEditRecord(record);
    setShowModal(true);
  };

  // =====================================================
  // SUBMIT
  // =====================================================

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

    if (!formData.returnDate) {
      alert("Please select return date.");
      return;
    }

    if (!formData.condition) {
      alert("Please select item condition.");
      return;
    }

    // ===================================================
    // UPDATE EXISTING RECORD
    // ===================================================

    if (editRecord) {
      setReturnRecords((previousRecords) =>
        previousRecords.map((record) =>
          record.id === editRecord.id
            ? {
                ...record,
                employeeCode: selectedEmployee.code,
                employeeName: selectedEmployee.name,
                item: selectedItem.name,
                size: selectedItem.size,
                quantity: Number(formData.quantity),
                returnDate: formData.returnDate,
                condition: formData.condition,
                notes: formData.notes,
              }
            : record
        )
      );
    }

    // ===================================================
    // ADD NEW RECORD
    // ===================================================

    else {
      const newRecord = {
        id: Date.now(),
        employeeCode: selectedEmployee.code,
        employeeName: selectedEmployee.name,
        item: selectedItem.name,
        size: selectedItem.size,
        quantity: Number(formData.quantity),
        returnDate: formData.returnDate,
        condition: formData.condition,
        status: "Returned",
        notes: formData.notes,
      };

      setReturnRecords((previousRecords) => [
        newRecord,
        ...previousRecords,
      ]);
    }

    setShowModal(false);
    resetForm();
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this uniform return record?"
    );

    if (!confirmed) return;

    setReturnRecords((previousRecords) =>
      previousRecords.filter((record) => record.id !== id)
    );
  };

  // =====================================================
  // SUMMARY DATA
  // =====================================================

  const totalReturnedItems = returnRecords.reduce(
    (total, record) => total + record.quantity,
    0
  );

  const goodConditionItems = returnRecords
    .filter((record) => record.condition === "Good")
    .reduce(
      (total, record) => total + record.quantity,
      0
    );

  const damagedItems = returnRecords
    .filter((record) => record.condition === "Damaged")
    .reduce(
      (total, record) => total + record.quantity,
      0
    );

  const employeesServed = new Set(
    returnRecords.map((record) => record.employeeCode)
  ).size;

  // =====================================================
  // CONDITION STYLE
  // =====================================================

  const getConditionClass = (condition) => {
    switch (condition) {
      case "Good":
        return "bg-green-50 text-green-700";

      case "Damaged":
        return "bg-orange-50 text-orange-700";

      case "Lost":
        return "bg-red-50 text-red-700";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">

        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>

            <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">

              <Package size={16} />

              <span>
                Uniform & Stock Management
              </span>

              <span>/</span>

              <span className="text-[#C51F32]">
                Uniform Return
              </span>

            </div>

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Uniform Return
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Record uniforms and company items returned by employees.
            </p>

          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#a7192a]"
          >
            <Plus size={18} />
            Record Return
          </button>

        </div>

        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* Total Return Records */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Return Records
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {returnRecords.length}
                </h2>

              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <PackageCheck size={22} />
              </div>

            </div>

          </div>

          {/* Items Returned */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Items Returned
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalReturnedItems}
                </h2>

              </div>

              <div className="rounded-lg bg-gray-100 p-3 text-gray-600">
                <Hash size={22} />
              </div>

            </div>

          </div>

          {/* Good Condition */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Good Condition
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {goodConditionItems}
                </h2>

              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <PackageCheck size={22} />
              </div>

            </div>

          </div>

          {/* Damaged Items */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Damaged Items
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {damagedItems}
                </h2>

              </div>

              <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
                <RotateCcw size={22} />
              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            TABLE CARD
        ================================================= */}

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* Table Header */}

          <div className="flex flex-col gap-4 border-b border-gray-200 p-5 md:flex-row md:items-center md:justify-between">

            <div>

              <h2 className="text-lg font-semibold text-gray-900">
                Returned Uniforms
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Track uniforms and items returned by employees.
              </p>

            </div>

            {/* Search */}

            <div className="relative w-full md:w-80">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                placeholder="Search employee or item..."
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              />

            </div>

          </div>

          {/* =================================================
              TABLE
          ================================================= */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px]">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Employee
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Item
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Size
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Quantity
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Return Date
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Condition
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredRecords.length > 0 ? (

                  filteredRecords.map((record) => (

                    <tr
                      key={record.id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* Employee */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF1F3] text-[#C51F32]">
                            <User size={17} />
                          </div>

                          <div>

                            <p className="text-sm font-medium text-gray-900">
                              {record.employeeName}
                            </p>

                            <p className="text-xs text-gray-500">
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
                            className="text-gray-400"
                          />

                          <span className="text-sm text-gray-700">
                            {record.item}
                          </span>

                        </div>

                      </td>

                      {/* Size */}

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {record.size}
                      </td>

                      {/* Quantity */}

                      <td className="px-5 py-4">

                        <span className="rounded-md bg-gray-100 px-2.5 py-1 text-sm font-medium text-gray-700">
                          {record.quantity}
                        </span>

                      </td>

                      {/* Return Date */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-2 text-sm text-gray-600">

                          <Calendar
                            size={16}
                            className="text-gray-400"
                          />

                          {record.returnDate}

                        </div>

                      </td>

                      {/* Condition */}

                      <td className="px-5 py-4">

                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getConditionClass(
                            record.condition
                          )}`}
                        >
                          {record.condition}
                        </span>

                      </td>

                      {/* Status */}

                      <td className="px-5 py-4">

                        <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                          {record.status}
                        </span>

                      </td>

                      {/* Actions */}

                      <td className="px-5 py-4">

                        <div className="flex justify-end gap-1">

                          {/* View */}

                          <button
                            type="button"
                            onClick={() =>
                              setViewRecord(record)
                            }
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#C51F32]"
                            title="View"
                          >
                            <Eye size={17} />
                          </button>

                          {/* Edit */}

                          <button
                            type="button"
                            onClick={() =>
                              handleEdit(record)
                            }
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-blue-600"
                            title="Edit"
                          >
                            <Pencil size={17} />
                          </button>

                          {/* Delete */}

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(record.id)
                            }
                            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"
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
                      colSpan="8"
                      className="px-5 py-12 text-center"
                    >

                      <PackageCheck
                        size={40}
                        className="mx-auto mb-3 text-gray-300"
                      />

                      <p className="text-sm font-medium text-gray-600">
                        No uniform return records found
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Try changing your search or record a new return.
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
                      ? "Edit Uniform Return"
                      : "Record Uniform Return"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {editRecord
                      ? "Update the uniform return details."
                      : "Record uniforms or company items returned by an employee."}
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
                          {item.name} — Size {item.size}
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

                  {/* Return Date */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">

                      Return Date

                      <span className="text-[#C51F32]">
                        {" "}*
                      </span>

                    </label>

                    <input
                      type="date"
                      name="returnDate"
                      value={formData.returnDate}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />

                  </div>

                  {/* Condition */}

                  <div className="md:col-span-2">

                    <label className="mb-2 block text-sm font-medium text-gray-700">

                      Item Condition

                      <span className="text-[#C51F32]">
                        {" "}*
                      </span>

                    </label>

                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    >

                      <option value="Good">
                        Good
                      </option>

                      <option value="Damaged">
                        Damaged
                      </option>

                      <option value="Lost">
                        Lost
                      </option>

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
                              Return Condition
                            </p>

                            <p
                              className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getConditionClass(
                                formData.condition
                              )}`}
                            >
                              {formData.condition}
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
                    className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#a7192a]"
                  >
                    {editRecord
                      ? "Update Return"
                      : "Record Return"}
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

              {/* Header */}

              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

                <div>

                  <h2 className="text-lg font-semibold text-gray-900">
                    Return Details
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Uniform return information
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

              {/* Content */}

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

                {/* Details */}

                <div className="grid grid-cols-2 gap-4">

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="mb-1 text-xs text-gray-500">
                      Item
                    </p>

                    <p className="text-sm font-medium text-gray-900">
                      {viewRecord.item}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="mb-1 text-xs text-gray-500">
                      Size
                    </p>

                    <p className="text-sm font-medium text-gray-900">
                      {viewRecord.size}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="mb-1 text-xs text-gray-500">
                      Quantity
                    </p>

                    <p className="text-sm font-medium text-gray-900">
                      {viewRecord.quantity}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="mb-1 text-xs text-gray-500">
                      Return Date
                    </p>

                    <p className="text-sm font-medium text-gray-900">
                      {viewRecord.returnDate}
                    </p>

                  </div>

                </div>

                {/* Condition */}

                <div className="rounded-lg border border-gray-200 p-4">

                  <p className="mb-2 text-xs text-gray-500">
                    Condition
                  </p>

                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getConditionClass(
                      viewRecord.condition
                    )}`}
                  >
                    {viewRecord.condition}
                  </span>

                </div>

                {/* Status */}

                <div className="rounded-lg border border-gray-200 p-4">

                  <p className="mb-2 text-xs text-gray-500">
                    Status
                  </p>

                  <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    {viewRecord.status}
                  </span>

                </div>

                {/* Notes */}

                {viewRecord.notes && (

                  <div className="rounded-lg bg-gray-50 p-4">

                    <p className="mb-1 text-xs font-medium text-gray-500">
                      Notes
                    </p>

                    <p className="text-sm leading-6 text-gray-700">
                      {viewRecord.notes}
                    </p>

                  </div>

                )}

                {/* Close */}

                <div className="flex justify-end pt-2">

                  <button
                    type="button"
                    onClick={() =>
                      setViewRecord(null)
                    }
                    className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#a7192a]"
                  >
                    Close
                  </button>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>
    </DashboardLayout>
  );
}

export default UniformReturn;