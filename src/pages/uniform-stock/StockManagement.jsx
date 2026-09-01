import React, { useState } from "react";
import {
  Package,
  PackagePlus,
  Search,
  Plus,
  X,
  Eye,
  Pencil,
  Trash2,
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  Boxes,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

function StockManagement() {
  // =================================================
  // INITIAL STOCK DATA
  // =================================================

  const [stockItems, setStockItems] = useState([
    {
      id: 1,
      itemName: "Security Shirt",
      category: "Uniform",
      size: "M",
      totalQuantity: 50,
      issuedQuantity: 20,
      returnedQuantity: 5,
      damagedQuantity: 2,
      minimumStock: 10,
    },
    {
      id: 2,
      itemName: "Security Shirt",
      category: "Uniform",
      size: "L",
      totalQuantity: 40,
      issuedQuantity: 22,
      returnedQuantity: 4,
      damagedQuantity: 1,
      minimumStock: 10,
    },
    {
      id: 3,
      itemName: "Security Pant",
      category: "Uniform",
      size: "M",
      totalQuantity: 45,
      issuedQuantity: 18,
      returnedQuantity: 3,
      damagedQuantity: 2,
      minimumStock: 10,
    },
    {
      id: 4,
      itemName: "Security Pant",
      category: "Uniform",
      size: "L",
      totalQuantity: 35,
      issuedQuantity: 17,
      returnedQuantity: 2,
      damagedQuantity: 1,
      minimumStock: 8,
    },
    {
      id: 5,
      itemName: "Security Cap",
      category: "Uniform",
      size: "Free Size",
      totalQuantity: 60,
      issuedQuantity: 25,
      returnedQuantity: 6,
      damagedQuantity: 3,
      minimumStock: 10,
    },
    {
      id: 6,
      itemName: "Safety Shoes",
      category: "Safety Equipment",
      size: "9",
      totalQuantity: 20,
      issuedQuantity: 12,
      returnedQuantity: 2,
      damagedQuantity: 1,
      minimumStock: 8,
    },
    {
      id: 7,
      itemName: "Rain Coat",
      category: "Safety Equipment",
      size: "L",
      totalQuantity: 12,
      issuedQuantity: 8,
      returnedQuantity: 1,
      damagedQuantity: 1,
      minimumStock: 5,
    },
  ]);

  // =================================================
  // STATES
  // =================================================

  const [showModal, setShowModal] = useState(false);
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [formData, setFormData] = useState({
    itemName: "",
    category: "Uniform",
    size: "",
    totalQuantity: "",
    minimumStock: "",
  });

  // =================================================
  // AVAILABLE STOCK
  // =================================================

  const getAvailableStock = (item) => {
    return (
      item.totalQuantity -
      item.issuedQuantity +
      item.returnedQuantity -
      item.damagedQuantity
    );
  };

  // =================================================
  // FILTER
  // =================================================

  const filteredItems = stockItems.filter((item) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      item.itemName.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search) ||
      item.size.toLowerCase().includes(search);

    const matchesCategory =
      categoryFilter === "All" ||
      item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // =================================================
  // SUMMARY
  // =================================================

  const totalStock = stockItems.reduce(
    (total, item) => total + item.totalQuantity,
    0
  );

  const totalIssued = stockItems.reduce(
    (total, item) => total + item.issuedQuantity,
    0
  );

  const totalReturned = stockItems.reduce(
    (total, item) => total + item.returnedQuantity,
    0
  );

  const totalDamaged = stockItems.reduce(
    (total, item) => total + item.damagedQuantity,
    0
  );

  const totalAvailable = stockItems.reduce(
    (total, item) => total + getAvailableStock(item),
    0
  );

  const lowStockItems = stockItems.filter(
    (item) => getAvailableStock(item) <= item.minimumStock
  ).length;

  // =================================================
  // FORM CHANGE
  // =================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =================================================
  // RESET FORM
  // =================================================

  const resetForm = () => {
    setFormData({
      itemName: "",
      category: "Uniform",
      size: "",
      totalQuantity: "",
      minimumStock: "",
    });

    setEditItem(null);
  };

  // =================================================
  // ADD
  // =================================================

  const handleAdd = () => {
    resetForm();
    setShowModal(true);
  };

  // =================================================
  // EDIT
  // =================================================

  const handleEdit = (item) => {
    setFormData({
      itemName: item.itemName,
      category: item.category,
      size: item.size,
      totalQuantity: item.totalQuantity,
      minimumStock: item.minimumStock,
    });

    setEditItem(item);
    setShowModal(true);
  };

  // =================================================
  // SUBMIT
  // =================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.itemName.trim()) {
      alert("Please enter item name.");
      return;
    }

    if (!formData.size.trim()) {
      alert("Please enter item size.");
      return;
    }

    if (Number(formData.totalQuantity) <= 0) {
      alert("Quantity must be greater than 0.");
      return;
    }

    if (Number(formData.minimumStock) < 0) {
      alert("Minimum stock cannot be negative.");
      return;
    }

    if (editItem) {
      setStockItems((prev) =>
        prev.map((item) =>
          item.id === editItem.id
            ? {
                ...item,
                itemName: formData.itemName.trim(),
                category: formData.category,
                size: formData.size.trim(),
                totalQuantity: Number(
                  formData.totalQuantity
                ),
                minimumStock: Number(
                  formData.minimumStock
                ),
              }
            : item
        )
      );
    } else {
      const newItem = {
        id: Date.now(),
        itemName: formData.itemName.trim(),
        category: formData.category,
        size: formData.size.trim(),
        totalQuantity: Number(
          formData.totalQuantity
        ),
        issuedQuantity: 0,
        returnedQuantity: 0,
        damagedQuantity: 0,
        minimumStock: Number(
          formData.minimumStock
        ),
      };

      setStockItems((prev) => [
        ...prev,
        newItem,
      ]);
    }

    setShowModal(false);
    resetForm();
  };

  // =================================================
  // DELETE
  // =================================================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this stock item?"
    );

    if (!confirmed) return;

    setStockItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // =================================================
  // RETURN
  // =================================================

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">

        {/* =================================================
            HEADER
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
                Stock Management
              </span>

            </div>

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Stock Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage uniforms, safety equipment and available stock.
            </p>

          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#a7192a]"
          >
            <Plus size={18} />
            Add Stock
          </button>

        </div>

        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total Stock */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Total Stock
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalStock}
                </h2>

              </div>

              <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                <Boxes size={22} />
              </div>

            </div>

          </div>

          {/* Available */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Available Stock
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalAvailable}
                </h2>

              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <Package size={22} />
              </div>

            </div>

          </div>

          {/* Issued */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Issued Stock
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {totalIssued}
                </h2>

              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <ArrowUpFromLine size={22} />
              </div>

            </div>

          </div>

          {/* Low Stock */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Low Stock Items
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {lowStockItems}
                </h2>

              </div>

              <div className="rounded-lg bg-orange-50 p-3 text-orange-600">
                <AlertTriangle size={22} />
              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            SECONDARY SUMMARY
        ================================================= */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* Issued */}

          <div className="rounded-xl border border-gray-200 bg-white p-4">

            <div className="flex items-center gap-3">

              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <ArrowUpFromLine size={19} />
              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Issued
                </p>

                <p className="text-lg font-semibold text-gray-900">
                  {totalIssued}
                </p>

              </div>

            </div>

          </div>

          {/* Returned */}

          <div className="rounded-xl border border-gray-200 bg-white p-4">

            <div className="flex items-center gap-3">

              <div className="rounded-lg bg-green-50 p-2.5 text-green-600">
                <ArrowDownToLine size={19} />
              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Returned
                </p>

                <p className="text-lg font-semibold text-gray-900">
                  {totalReturned}
                </p>

              </div>

            </div>

          </div>

          {/* Damaged */}

          <div className="rounded-xl border border-gray-200 bg-white p-4">

            <div className="flex items-center gap-3">

              <div className="rounded-lg bg-red-50 p-2.5 text-red-600">
                <Trash2 size={19} />
              </div>

              <div>

                <p className="text-xs text-gray-500">
                  Damaged
                </p>

                <p className="text-lg font-semibold text-gray-900">
                  {totalDamaged}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            TABLE
        ================================================= */}

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* TABLE HEADER */}

          <div className="flex flex-col gap-4 border-b border-gray-200 p-5 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <h2 className="text-lg font-semibold text-gray-900">
                Uniform & Stock Items
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Monitor stock levels and item movement.
              </p>

            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              {/* SEARCH */}

              <div className="relative">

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
                  placeholder="Search stock..."
                  className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32] sm:w-64"
                />

              </div>

              {/* CATEGORY */}

              <select
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value)
                }
                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >

                <option value="All">
                  All Categories
                </option>

                <option value="Uniform">
                  Uniform
                </option>

                <option value="Safety Equipment">
                  Safety Equipment
                </option>

              </select>

            </div>

          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1100px]">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Item
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Category
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Size
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Total
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Issued
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Returned
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Damaged
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Available
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredItems.length > 0 ? (

                  filteredItems.map((item) => {

                    const available =
                      getAvailableStock(item);

                    const isLowStock =
                      available <= item.minimumStock;

                    return (

                      <tr
                        key={item.id}
                        className="transition hover:bg-gray-50"
                      >

                        {/* ITEM */}

                        <td className="px-5 py-4">

                          <div className="flex items-center gap-3">

                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
                              <Package size={17} />
                            </div>

                            <div>

                              <p className="text-sm font-medium text-gray-900">
                                {item.itemName}
                              </p>

                              <p className="text-xs text-gray-500">
                                Item ID: #{item.id}
                              </p>

                            </div>

                          </div>

                        </td>

                        {/* CATEGORY */}

                        <td className="px-5 py-4">

                          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                            {item.category}
                          </span>

                        </td>

                        {/* SIZE */}

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {item.size}
                        </td>

                        {/* TOTAL */}

                        <td className="px-5 py-4 text-center text-sm font-medium text-gray-900">
                          {item.totalQuantity}
                        </td>

                        {/* ISSUED */}

                        <td className="px-5 py-4 text-center">

                          <span className="rounded-md bg-blue-50 px-2.5 py-1 text-sm font-medium text-blue-700">
                            {item.issuedQuantity}
                          </span>

                        </td>

                        {/* RETURNED */}

                        <td className="px-5 py-4 text-center">

                          <span className="rounded-md bg-green-50 px-2.5 py-1 text-sm font-medium text-green-700">
                            {item.returnedQuantity}
                          </span>

                        </td>

                        {/* DAMAGED */}

                        <td className="px-5 py-4 text-center">

                          <span className="rounded-md bg-red-50 px-2.5 py-1 text-sm font-medium text-red-700">
                            {item.damagedQuantity}
                          </span>

                        </td>

                        {/* AVAILABLE */}

                        <td className="px-5 py-4 text-center">

                          <span
                            className={`rounded-md px-2.5 py-1 text-sm font-semibold ${
                              isLowStock
                                ? "bg-orange-50 text-orange-700"
                                : "bg-green-50 text-green-700"
                            }`}
                          >
                            {available}
                          </span>

                        </td>

                        {/* STATUS */}

                        <td className="px-5 py-4 text-center">

                          {isLowStock ? (

                            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">

                              <AlertTriangle size={13} />

                              Low Stock

                            </span>

                          ) : (

                            <span className="inline-flex rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                              Available
                            </span>

                          )}

                        </td>

                        {/* ACTIONS */}

                        <td className="px-5 py-4">

                          <div className="flex justify-end gap-1">

                            <button
                              type="button"
                              onClick={() =>
                                setViewItem(item)
                              }
                              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-[#C51F32]"
                              title="View"
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleEdit(item)
                              }
                              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-blue-600"
                              title="Edit"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(item.id)
                              }
                              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>

                        </td>

                      </tr>

                    );

                  })

                ) : (

                  <tr>

                    <td
                      colSpan="10"
                      className="px-5 py-12 text-center"
                    >

                      <Package
                        size={40}
                        className="mx-auto mb-3 text-gray-300"
                      />

                      <p className="text-sm font-medium text-gray-600">
                        No stock items found
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Try changing your search or category filter.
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

            <div className="w-full max-w-xl rounded-xl bg-white shadow-2xl">

              {/* HEADER */}

              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

                <div>

                  <h2 className="text-lg font-semibold text-gray-900">
                    {editItem
                      ? "Edit Stock Item"
                      : "Add Stock Item"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    {editItem
                      ? "Update stock item details."
                      : "Add a new uniform or equipment item."}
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

              {/* FORM */}

              <form
                onSubmit={handleSubmit}
                className="p-6"
              >

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  {/* ITEM NAME */}

                  <div className="md:col-span-2">

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Item Name
                      <span className="text-[#C51F32]">
                        {" "}*
                      </span>
                    </label>

                    <input
                      type="text"
                      name="itemName"
                      value={formData.itemName}
                      onChange={handleChange}
                      placeholder="e.g. Security Shirt"
                      required
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />

                  </div>

                  {/* CATEGORY */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Category
                      <span className="text-[#C51F32]">
                        {" "}*
                      </span>
                    </label>

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    >

                      <option value="Uniform">
                        Uniform
                      </option>

                      <option value="Safety Equipment">
                        Safety Equipment
                      </option>

                    </select>

                  </div>

                  {/* SIZE */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Size
                      <span className="text-[#C51F32]">
                        {" "}*
                      </span>
                    </label>

                    <input
                      type="text"
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      placeholder="e.g. M, L, XL, 9"
                      required
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />

                  </div>

                  {/* QUANTITY */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Total Quantity
                      <span className="text-[#C51F32]">
                        {" "}*
                      </span>
                    </label>

                    <input
                      type="number"
                      name="totalQuantity"
                      value={formData.totalQuantity}
                      onChange={handleChange}
                      min="1"
                      placeholder="Enter quantity"
                      required
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />

                  </div>

                  {/* MINIMUM STOCK */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Minimum Stock Alert
                      <span className="text-[#C51F32]">
                        {" "}*
                      </span>
                    </label>

                    <input
                      type="number"
                      name="minimumStock"
                      value={formData.minimumStock}
                      onChange={handleChange}
                      min="0"
                      placeholder="e.g. 10"
                      required
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                    />

                  </div>

                </div>

                {/* INFO */}

                <div className="mt-5 rounded-lg bg-gray-50 p-4">

                  <div className="flex gap-3">

                    <PackagePlus
                      size={19}
                      className="mt-0.5 shrink-0 text-[#C51F32]"
                    />

                    <div>

                      <p className="text-sm font-medium text-gray-800">
                        Stock Tracking
                      </p>

                      <p className="mt-1 text-xs leading-5 text-gray-500">
                        Issued, returned and damaged quantities
                        will be tracked separately. Available
                        stock is calculated automatically.
                      </p>

                    </div>

                  </div>

                </div>

                {/* BUTTONS */}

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
                    {editItem
                      ? "Update Stock"
                      : "Add Stock"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        )}

        {/* =================================================
            VIEW MODAL
        ================================================= */}

        {viewItem && (

          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

            <div className="w-full max-w-lg rounded-xl bg-white shadow-2xl">

              {/* HEADER */}

              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">

                <div>

                  <h2 className="text-lg font-semibold text-gray-900">
                    Stock Details
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Complete stock information
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    setViewItem(null)
                  }
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100"
                >
                  <X size={20} />
                </button>

              </div>

              {/* DETAILS */}

              <div className="space-y-4 p-6">

                <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">

                  <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
                    <Package size={22} />
                  </div>

                  <div>

                    <p className="text-sm font-semibold text-gray-900">
                      {viewItem.itemName}
                    </p>

                    <p className="text-xs text-gray-500">
                      {viewItem.category} · Size {viewItem.size}
                    </p>

                  </div>

                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Total Stock
                    </p>

                    <p className="mt-1 text-lg font-semibold text-gray-900">
                      {viewItem.totalQuantity}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Available
                    </p>

                    <p className="mt-1 text-lg font-semibold text-green-600">
                      {getAvailableStock(viewItem)}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Issued
                    </p>

                    <p className="mt-1 text-lg font-semibold text-blue-600">
                      {viewItem.issuedQuantity}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Returned
                    </p>

                    <p className="mt-1 text-lg font-semibold text-green-600">
                      {viewItem.returnedQuantity}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Damaged
                    </p>

                    <p className="mt-1 text-lg font-semibold text-red-600">
                      {viewItem.damagedQuantity}
                    </p>

                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">

                    <p className="text-xs text-gray-500">
                      Minimum Stock
                    </p>

                    <p className="mt-1 text-lg font-semibold text-orange-600">
                      {viewItem.minimumStock}
                    </p>

                  </div>

                </div>

                <div className="flex justify-end pt-2">

                  <button
                    type="button"
                    onClick={() =>
                      setViewItem(null)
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

export default StockManagement;

