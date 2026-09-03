import React, { useEffect, useMemo, useState } from "react";
import {
  PackagePlus,
  Search,
  Plus,
  X,
  Eye,
  Trash2,
  Pencil,
  Package,
  AlertTriangle,
  Boxes,
  CheckCircle2,
} from "lucide-react";
import { toast } from "react-hot-toast";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  uniformSets,
  shirtSizes,
  pantSizes,
  getInitialStock,
  saveStock,
  addStockItem,
  getAvailableStock,
} from "../../data/uniformData";

const StockManagement = () => {
  /* =========================================================
     STATE
  ========================================================= */

  const [stock, setStock] = useState(() => getInitialStock());

  const [searchTerm, setSearchTerm] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedStock, setSelectedStock] = useState(null);

  const [editForm, setEditForm] = useState({
    totalQuantity: "",
    minimumStock: "",
  });

  const [addForm, setAddForm] = useState({
    category: "",
    itemId: "",
    size: "",
    quantity: "",
    minimumStock: "5",
  });

  /* =========================================================
     REFRESH STOCK
     This allows Stock Management to immediately reflect
     changes made by Uniform Issue / Return / other modules.
  ========================================================= */

  const refreshStock = () => {
    setStock(getInitialStock());
  };

  useEffect(() => {
    const handleStorageChange = () => {
      refreshStock();
    };

    const handleUniformDataChanged = () => {
      refreshStock();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener(
      "uniformDataChanged",
      handleUniformDataChanged
    );

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(
        "uniformDataChanged",
        handleUniformDataChanged
      );
    };
  }, []);

  /* =========================================================
     SAVE STOCK TO LOCAL STORAGE
  ========================================================= */

  useEffect(() => {
    saveStock(stock);
  }, [stock]);

  /* =========================================================
     ALL ITEMS
  ========================================================= */

  const allItems = useMemo(() => {
    const items = [];

    uniformSets.forEach((set) => {
      set.components.forEach((component) => {
        items.push({
          itemId: component.itemId,
          itemName: component.itemName,
          category: set.category,
          componentCategory: component.category,
          fixedSize: component.fixedSize || null,
        });
      });
    });

    return items;
  }, []);

  /* =========================================================
     SELECTED CATEGORY ITEMS
  ========================================================= */

  const categoryItems = useMemo(() => {
    if (!addForm.category) return [];

    return allItems.filter(
      (item) => item.category === addForm.category
    );
  }, [allItems, addForm.category]);

  /* =========================================================
     AVAILABLE SIZES
  ========================================================= */

  const availableSizes = useMemo(() => {
    if (!addForm.itemId) return [];

    const item = allItems.find(
      (item) => item.itemId === addForm.itemId
    );

    if (!item) return [];

    if (item.componentCategory === "Shirt") {
      return shirtSizes;
    }

    if (item.componentCategory === "Pant") {
      return pantSizes;
    }

    return ["Free Size"];
  }, [allItems, addForm.itemId]);

  /* =========================================================
     FILTER STOCK
  ========================================================= */

  const filteredStock = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return stock;

    return stock.filter((item) =>
      [
        item.itemName,
        item.itemId,
        item.category,
        item.size,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search)
    );
  }, [stock, searchTerm]);

  /* =========================================================
     SUMMARY
  ========================================================= */

  const summary = useMemo(() => {
    const totalStock = stock.reduce(
      (sum, item) => sum + Number(item.totalQuantity || 0),
      0
    );

    const issuedStock = stock.reduce(
      (sum, item) => sum + Number(item.issuedQuantity || 0),
      0
    );

    const damagedStock = stock.reduce(
      (sum, item) => sum + Number(item.damagedQuantity || 0),
      0
    );

    const availableStock = stock.reduce(
      (sum, item) => sum + getAvailableStock(item),
      0
    );

    const lowStockItems = stock.filter(
      (item) =>
        getAvailableStock(item) <= Number(item.minimumStock || 0)
    ).length;

    return {
      totalStock,
      issuedStock,
      damagedStock,
      availableStock,
      lowStockItems,
    };
  }, [stock]);

  /* =========================================================
     RESET ADD FORM
  ========================================================= */

  const resetAddForm = () => {
    setAddForm({
      category: "",
      itemId: "",
      size: "",
      quantity: "",
      minimumStock: "5",
    });
  };

  /* =========================================================
     OPEN ADD MODAL
  ========================================================= */

  const handleOpenAddModal = () => {
    resetAddForm();
    setShowAddModal(true);
  };

  /* =========================================================
     CLOSE ADD MODAL
  ========================================================= */

  const handleCloseAddModal = () => {
    setShowAddModal(false);
    resetAddForm();
  };

  /* =========================================================
     CATEGORY CHANGE
  ========================================================= */

  const handleCategoryChange = (e) => {
    const category = e.target.value;

    setAddForm({
      category,
      itemId: "",
      size: "",
      quantity: "",
      minimumStock: "5",
    });
  };

  /* =========================================================
     ITEM CHANGE
  ========================================================= */

  const handleItemChange = (e) => {
    const itemId = e.target.value;

    const item = allItems.find(
      (item) => item.itemId === itemId
    );

    let defaultSize = "";

    if (item) {
      if (item.componentCategory === "Shirt") {
        defaultSize = "";
      } else if (item.componentCategory === "Pant") {
        defaultSize = "";
      } else {
        defaultSize = "Free Size";
      }
    }

    setAddForm((prev) => ({
      ...prev,
      itemId,
      size: defaultSize,
    }));
  };

  /* =========================================================
     ADD STOCK
  ========================================================= */

  const handleAddStock = (e) => {
    e.preventDefault();

    if (!addForm.category) {
      toast.error("Please select a category.");
      return;
    }

    if (!addForm.itemId) {
      toast.error("Please select an item.");
      return;
    }

    if (!addForm.size) {
      toast.error("Please select a size.");
      return;
    }

    const quantity = Number(addForm.quantity);

    if (!quantity || quantity <= 0) {
      toast.error("Please enter a valid quantity.");
      return;
    }

    const minimumStock = Number(addForm.minimumStock);

    if (minimumStock < 0) {
      toast.error("Minimum stock cannot be negative.");
      return;
    }

    const selectedItem = allItems.find(
      (item) => item.itemId === addForm.itemId
    );

    if (!selectedItem) {
      toast.error("Selected item was not found.");
      return;
    }

    const updatedStock = addStockItem(stock, {
      itemId: selectedItem.itemId,
      itemName: selectedItem.itemName,
      category: selectedItem.category,
      size: addForm.size,
      quantity,
      minimumStock,
    });

    setStock(updatedStock);
    saveStock(updatedStock);

    window.dispatchEvent(new Event("uniformDataChanged"));

    toast.success("Stock added successfully.");

    setShowAddModal(false);
    resetAddForm();
  };

  /* =========================================================
     VIEW STOCK
  ========================================================= */

  const handleView = (item) => {
    setSelectedStock(item);
    setShowViewModal(true);
  };

  /* =========================================================
     EDIT STOCK
  ========================================================= */

  const handleOpenEdit = (item) => {
    setSelectedStock(item);

    setEditForm({
      totalQuantity: String(item.totalQuantity || 0),
      minimumStock: String(item.minimumStock || 0),
    });

    setShowEditModal(true);
  };

  /* =========================================================
     SAVE EDIT
  ========================================================= */

  const handleSaveEdit = (e) => {
    e.preventDefault();

    if (!selectedStock) return;

    const totalQuantity = Number(editForm.totalQuantity);
    const minimumStock = Number(editForm.minimumStock);

    if (Number.isNaN(totalQuantity) || totalQuantity < 0) {
      toast.error("Enter a valid total quantity.");
      return;
    }

    if (Number.isNaN(minimumStock) || minimumStock < 0) {
      toast.error("Enter a valid minimum stock.");
      return;
    }

    const currentlyIssued =
      Number(selectedStock.issuedQuantity || 0);

    const damagedQuantity =
      Number(selectedStock.damagedQuantity || 0);

    if (totalQuantity < currentlyIssued + damagedQuantity) {
      toast.error(
        `Total quantity cannot be less than issued + damaged quantity (${currentlyIssued + damagedQuantity}).`
      );
      return;
    }

    const updatedStock = stock.map((item) =>
      item.id === selectedStock.id
        ? {
            ...item,
            totalQuantity,
            minimumStock,
          }
        : item
    );

    setStock(updatedStock);
    saveStock(updatedStock);

    window.dispatchEvent(new Event("uniformDataChanged"));

    toast.success("Stock updated successfully.");

    setShowEditModal(false);
    setSelectedStock(null);
  };

  /* =========================================================
     DELETE
  ========================================================= */

  const handleOpenDelete = (item) => {
    setSelectedStock(item);
    setShowDeleteModal(true);
  };

  const handleDelete = () => {
    if (!selectedStock) return;

    const issuedQuantity =
      Number(selectedStock.issuedQuantity || 0);

    if (issuedQuantity > 0) {
      toast.error(
        "This stock item cannot be deleted while items are currently issued."
      );
      setShowDeleteModal(false);
      return;
    }

    const updatedStock = stock.filter(
      (item) => item.id !== selectedStock.id
    );

    setStock(updatedStock);
    saveStock(updatedStock);

    window.dispatchEvent(new Event("uniformDataChanged"));

    toast.success("Stock item deleted successfully.");

    setShowDeleteModal(false);
    setSelectedStock(null);
  };

  /* =========================================================
     STOCK STATUS
  ========================================================= */

  const getStockStatus = (item) => {
    const available = getAvailableStock(item);
    const minimum = Number(item.minimumStock || 0);

    if (available <= 0) {
      return {
        label: "Out of Stock",
        className:
          "bg-red-50 text-red-700 border border-red-200",
      };
    }

    if (available <= minimum) {
      return {
        label: "Low Stock",
        className:
          "bg-amber-50 text-amber-700 border border-amber-200",
      };
    }

    return {
      label: "In Stock",
      className:
        "bg-green-50 text-green-700 border border-green-200",
    };
  };

  /* =========================================================
     FORMAT NUMBER
  ========================================================= */

  const formatNumber = (value) => {
    return Number(value || 0).toLocaleString();
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 md:p-6">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#C51F32]">
                <PackagePlus size={23} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Stock Management
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Manage uniform stock, availability and inventory levels.
                </p>
              </div>
            </div>
          </div>

          {/* ADD STOCK BUTTON */}

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829] focus:outline-none focus:ring-2 focus:ring-[#C51F32] focus:ring-offset-2"
          >
            <Plus size={18} />
            Add Stock
          </button>
        </div>

        {/* =====================================================
            SUMMARY CARDS
        ===================================================== */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {/* Total */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Stock
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {formatNumber(summary.totalStock)}
                </p>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <Boxes size={22} />
              </div>
            </div>
          </div>

          {/* Available */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Available
                </p>

                <p className="mt-2 text-2xl font-bold text-green-600">
                  {formatNumber(summary.availableStock)}
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-3 text-green-600">
                <CheckCircle2 size={22} />
              </div>
            </div>
          </div>

          {/* Issued */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Currently Issued
                </p>

                <p className="mt-2 text-2xl font-bold text-blue-600">
                  {formatNumber(summary.issuedStock)}
                </p>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                <Package size={22} />
              </div>
            </div>
          </div>

          {/* Damaged */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Damaged
                </p>

                <p className="mt-2 text-2xl font-bold text-red-600">
                  {formatNumber(summary.damagedStock)}
                </p>
              </div>

              <div className="rounded-lg bg-red-50 p-3 text-red-600">
                <AlertTriangle size={22} />
              </div>
            </div>
          </div>

          {/* Low Stock */}

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Low Stock Items
                </p>

                <p className="mt-2 text-2xl font-bold text-amber-600">
                  {formatNumber(summary.lowStockItems)}
                </p>
              </div>

              <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
                <AlertTriangle size={22} />
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            TABLE CARD
        ===================================================== */}

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {/* Search */}

          <div className="border-b border-gray-200 p-4">
            <div className="relative max-w-md">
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
                placeholder="Search item, category, size..."
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
              />
            </div>
          </div>

          {/* ===================================================
              TABLE
          =================================================== */}

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Item
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Category
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Size
                  </th>

                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Total
                  </th>

                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Issued
                  </th>

                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Returned
                  </th>

                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Damaged
                  </th>

                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Available
                  </th>

                  <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Status
                  </th>

                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredStock.length === 0 ? (
                  <tr>
                    <td
                      colSpan="10"
                      className="px-6 py-12 text-center"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <Package
                          size={40}
                          className="mb-3 text-gray-300"
                        />

                        <p className="text-sm font-medium text-gray-600">
                          No stock items found
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Try changing your search or add new stock.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredStock.map((item) => {
                    const available =
                      getAvailableStock(item);

                    const status =
                      getStockStatus(item);

                    return (
                      <tr
                        key={item.id}
                        className="transition hover:bg-gray-50"
                      >
                        {/* Item */}

                        <td className="whitespace-nowrap px-6 py-4">
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {item.itemName}
                            </p>

                            <p className="mt-0.5 text-xs text-gray-500">
                              {item.itemId}
                            </p>
                          </div>
                        </td>

                        {/* Category */}

                        <td className="whitespace-nowrap px-6 py-4">
                          <span className="text-sm text-gray-700">
                            {item.category}
                          </span>
                        </td>

                        {/* Size */}

                        <td className="whitespace-nowrap px-6 py-4">
                          <span className="inline-flex rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700">
                            {item.size}
                          </span>
                        </td>

                        {/* Total */}

                        <td className="whitespace-nowrap px-6 py-4 text-center text-sm font-semibold text-gray-900">
                          {formatNumber(item.totalQuantity)}
                        </td>

                        {/* Issued */}

                        <td className="whitespace-nowrap px-6 py-4 text-center text-sm font-medium text-blue-600">
                          {formatNumber(item.issuedQuantity)}
                        </td>

                        {/* Returned */}

                        <td className="whitespace-nowrap px-6 py-4 text-center text-sm font-medium text-green-600">
                          {formatNumber(item.returnedQuantity)}
                        </td>

                        {/* Damaged */}

                        <td className="whitespace-nowrap px-6 py-4 text-center text-sm font-medium text-red-600">
                          {formatNumber(item.damagedQuantity)}
                        </td>

                        {/* Available */}

                        <td className="whitespace-nowrap px-6 py-4 text-center">
                          <span className="text-sm font-bold text-gray-900">
                            {formatNumber(available)}
                          </span>
                        </td>

                        {/* Status */}

                        <td className="whitespace-nowrap px-6 py-4 text-center">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>

                        {/* Actions */}

                        <td className="whitespace-nowrap px-6 py-4">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                handleView(item)
                              }
                              title="View"
                              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleOpenEdit(item)
                              }
                              title="Edit"
                              className="rounded-lg p-2 text-blue-500 transition hover:bg-blue-50 hover:text-blue-700"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleOpenDelete(item)
                              }
                              title="Delete"
                              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* TABLE FOOTER */}

          <div className="border-t border-gray-200 bg-gray-50 px-6 py-3">
            <p className="text-xs text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-700">
                {filteredStock.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-700">
                {stock.length}
              </span>{" "}
              stock items
            </p>
          </div>
        </div>

        {/* =====================================================
            ADD STOCK MODAL
        ===================================================== */}

        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
              {/* Modal Header */}

              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Add Stock
                  </h2>

                  <p className="mt-0.5 text-sm text-gray-500">
                    Add new uniform stock to your inventory.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCloseAddModal}
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}

              <form onSubmit={handleAddStock}>
                <div className="space-y-5 px-6 py-5">
                  {/* Category */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Category
                    </label>

                    <select
                      value={addForm.category}
                      onChange={handleCategoryChange}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                    >
                      <option value="">
                        Select category
                      </option>

                      {uniformSets.map((set) => (
                        <option
                          key={set.id}
                          value={set.category}
                        >
                          {set.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Item */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Item
                    </label>

                    <select
                      value={addForm.itemId}
                      onChange={handleItemChange}
                      disabled={!addForm.category}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition disabled:cursor-not-allowed disabled:bg-gray-100 focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                    >
                      <option value="">
                        {addForm.category
                          ? "Select item"
                          : "Select category first"}
                      </option>

                      {categoryItems.map((item) => (
                        <option
                          key={item.itemId}
                          value={item.itemId}
                        >
                          {item.itemName}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Size */}

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Size
                    </label>

                    <select
                      value={addForm.size}
                      onChange={(e) =>
                        setAddForm((prev) => ({
                          ...prev,
                          size: e.target.value,
                        }))
                      }
                      disabled={!addForm.itemId}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition disabled:cursor-not-allowed disabled:bg-gray-100 focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                    >
                      <option value="">
                        {addForm.itemId
                          ? "Select size"
                          : "Select item first"}
                      </option>

                      {availableSizes.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity + Minimum */}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Quantity
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={addForm.quantity}
                        onChange={(e) =>
                          setAddForm((prev) => ({
                            ...prev,
                            quantity: e.target.value,
                          }))
                        }
                        placeholder="Enter quantity"
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-gray-700">
                        Minimum Stock
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={addForm.minimumStock}
                        onChange={(e) =>
                          setAddForm((prev) => ({
                            ...prev,
                            minimumStock: e.target.value,
                          }))
                        }
                        placeholder="Minimum level"
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                      />
                    </div>
                  </div>

                  {/* Existing Stock Info */}

                  {addForm.itemId &&
                    addForm.size &&
                    (() => {
                      const existing = stock.find(
                        (item) =>
                          item.itemId === addForm.itemId &&
                          item.size === addForm.size
                      );

                      if (!existing) return null;

                      return (
                        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
                          <div className="flex items-start gap-3">
                            <Package
                              size={18}
                              className="mt-0.5 text-blue-600"
                            />

                            <div>
                              <p className="text-sm font-semibold text-blue-900">
                                Existing stock found
                              </p>

                              <p className="mt-1 text-xs text-blue-700">
                                Current total:{" "}
                                <strong>
                                  {existing.totalQuantity}
                                </strong>
                                . The quantity you enter will be
                                added to this stock.
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                </div>

                {/* Modal Footer */}

                <div className="flex items-center justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
                  <button
                    type="button"
                    onClick={handleCloseAddModal}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
                  >
                    <Plus size={17} />
                    Save Stock
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* =====================================================
            VIEW MODAL
        ===================================================== */}

        {showViewModal && selectedStock && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Stock Details
                  </h2>

                  <p className="mt-0.5 text-sm text-gray-500">
                    View complete stock information.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowViewModal(false);
                    setSelectedStock(null);
                  }}
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 px-6 py-5">
                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                    Item
                  </p>

                  <p className="mt-1 text-lg font-bold text-gray-900">
                    {selectedStock.itemName}
                  </p>

                  <p className="text-xs text-gray-500">
                    {selectedStock.itemId}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Category
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-900">
                      {selectedStock.category}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Size
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-900">
                      {selectedStock.size}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Total
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-900">
                      {formatNumber(
                        selectedStock.totalQuantity
                      )}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Available
                    </p>

                    <p className="mt-1 text-sm font-semibold text-green-600">
                      {formatNumber(
                        getAvailableStock(selectedStock)
                      )}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Currently Issued
                    </p>

                    <p className="mt-1 text-sm font-semibold text-blue-600">
                      {formatNumber(
                        selectedStock.issuedQuantity
                      )}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Returned
                    </p>

                    <p className="mt-1 text-sm font-semibold text-green-600">
                      {formatNumber(
                        selectedStock.returnedQuantity
                      )}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Damaged
                    </p>

                    <p className="mt-1 text-sm font-semibold text-red-600">
                      {formatNumber(
                        selectedStock.damagedQuantity
                      )}
                    </p>
                  </div>

                  <div className="rounded-lg border border-gray-200 p-4">
                    <p className="text-xs text-gray-500">
                      Minimum Stock
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-900">
                      {formatNumber(
                        selectedStock.minimumStock
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end border-t border-gray-200 bg-gray-50 px-6 py-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowViewModal(false);
                    setSelectedStock(null);
                  }}
                  className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================
            EDIT MODAL
        ===================================================== */}

        {showEditModal && selectedStock && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Edit Stock
                  </h2>

                  <p className="mt-0.5 text-sm text-gray-500">
                    {selectedStock.itemName} -{" "}
                    {selectedStock.size}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowEditModal(false);
                    setSelectedStock(null);
                  }}
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSaveEdit}>
                <div className="space-y-5 px-6 py-5">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Total Quantity
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={editForm.totalQuantity}
                      onChange={(e) =>
                        setEditForm((prev) => ({
                          ...prev,
                          totalQuantity: e.target.value,
                        }))
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                    />

                    <p className="mt-1 text-xs text-gray-500">
                      Currently issued:{" "}
                      {selectedStock.issuedQuantity || 0}
                      {" | "}
                      Damaged:{" "}
                      {selectedStock.damagedQuantity || 0}
                    </p>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Minimum Stock
                    </label>

                    <input
                      type="number"
                      min="0"
                      value={editForm.minimumStock}
                      onChange={(e) =>
                        setEditForm((prev) => ({
                          ...prev,
                          minimumStock: e.target.value,
                        }))
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setSelectedStock(null);
                    }}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A91829]"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* =====================================================
            DELETE MODAL
        ===================================================== */}

        {showDeleteModal && selectedStock && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="p-6">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <Trash2 size={22} />
                </div>

                <h2 className="mt-4 text-center text-lg font-bold text-gray-900">
                  Delete Stock Item?
                </h2>

                <p className="mt-2 text-center text-sm leading-6 text-gray-500">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-gray-800">
                    {selectedStock.itemName} ({selectedStock.size})
                  </span>
                  ? This action cannot be undone.
                </p>

                {Number(selectedStock.issuedQuantity || 0) >
                  0 && (
                  <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <p className="text-xs font-medium text-amber-800">
                      This item currently has{" "}
                      {selectedStock.issuedQuantity} item(s)
                      issued and cannot be deleted.
                    </p>
                  </div>
                )}

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowDeleteModal(false);
                      setSelectedStock(null);
                    }}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleDelete}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StockManagement;