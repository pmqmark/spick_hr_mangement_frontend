import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  PackagePlus,
  Save,
  X,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

function AddStock() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    uniformType: "",
    category: "",
    size: "",
    quantity: "",
    minimumStock: "",
    supplier: "",
    purchaseDate: "",
    remarks: "",
  });

  const [errors, setErrors] = useState({});

  // =====================================================
  // HANDLE INPUT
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

    if (!formData.uniformType.trim()) {
      newErrors.uniformType = "Uniform type is required.";
    }

    if (!formData.category) {
      newErrors.category = "Category is required.";
    }

    if (!formData.size) {
      newErrors.size = "Size is required.";
    }

    if (!formData.quantity) {
      newErrors.quantity = "Quantity is required.";
    } else if (Number(formData.quantity) <= 0) {
      newErrors.quantity = "Quantity must be greater than 0.";
    }

    if (!formData.minimumStock) {
      newErrors.minimumStock = "Minimum stock level is required.";
    } else if (Number(formData.minimumStock) < 0) {
      newErrors.minimumStock =
        "Minimum stock cannot be negative.";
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

    // Currently frontend-only.
    // Backend/database integration can be added later.

    console.log("New stock:", {
      ...formData,
      quantity: Number(formData.quantity),
      minimumStock: Number(formData.minimumStock),
    });

    alert("Stock added successfully.");

    navigate("/uniform-stock");
  };

  // =====================================================
  // INPUT CLASS
  // =====================================================

  const inputClass = (field) =>
    `w-full rounded-lg border px-3 py-2.5 text-sm text-[#333333] outline-none transition ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
        : "border-[#DDDDDD] focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
    }`;

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <DashboardLayout>

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="mb-6">

        <button
          type="button"
          onClick={() => navigate("/uniform-stock")}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#777777] transition hover:text-[#C51F32]"
        >
          <ArrowLeft size={17} />
          Back to Stock
        </button>


        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FDF1F3] text-[#C51F32]">
            <PackagePlus size={21} />
          </div>

          <div>

            <h1 className="text-2xl font-bold text-[#111111]">
              Add Uniform Stock
            </h1>

            <p className="mt-1 text-sm text-[#777777]">
              Add a new uniform item to your inventory.
            </p>

          </div>

        </div>

      </div>


      {/* =================================================
          FORM
      ================================================= */}

      <form onSubmit={handleSubmit}>

        <div className="rounded-xl border border-[#E5E5E5] bg-white shadow-sm">

          {/* =================================================
              BASIC INFORMATION
          ================================================= */}

          <div className="border-b border-[#EEEEEE] p-5">

            <h2 className="text-base font-semibold text-[#111111]">
              Uniform Information
            </h2>

            <p className="mt-1 text-xs text-[#777777]">
              Enter the basic details of the uniform.
            </p>

          </div>


          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">

            {/* Uniform Type */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Uniform Type <span className="text-[#C51F32]">*</span>
              </label>

              <input
                type="text"
                name="uniformType"
                value={formData.uniformType}
                onChange={handleChange}
                placeholder="e.g. Security Shirt"
                className={inputClass("uniformType")}
              />

              {errors.uniformType && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.uniformType}
                </p>
              )}

            </div>


            {/* Category */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Category <span className="text-[#C51F32]">*</span>
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass("category")}
              >

                <option value="">
                  Select category
                </option>

                <option value="Shirt">
                  Shirt
                </option>

                <option value="Pant">
                  Pant
                </option>

                <option value="Cap">
                  Cap
                </option>

                <option value="Shoes">
                  Shoes
                </option>

                <option value="Jacket">
                  Jacket
                </option>

                <option value="Rain Coat">
                  Rain Coat
                </option>

                <option value="Other">
                  Other
                </option>

              </select>

              {errors.category && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.category}
                </p>
              )}

            </div>


            {/* Size */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Size <span className="text-[#C51F32]">*</span>
              </label>

              <select
                name="size"
                value={formData.size}
                onChange={handleChange}
                className={inputClass("size")}
              >

                <option value="">
                  Select size
                </option>

                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
                <option value="11">11</option>
                <option value="Free Size">Free Size</option>

              </select>

              {errors.size && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.size}
                </p>
              )}

            </div>


            {/* Quantity */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Quantity <span className="text-[#C51F32]">*</span>
              </label>

              <input
                type="number"
                min="1"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Enter quantity"
                className={inputClass("quantity")}
              />

              {errors.quantity && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.quantity}
                </p>
              )}

            </div>


            {/* Minimum Stock */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Minimum Stock Level{" "}
                <span className="text-[#C51F32]">*</span>
              </label>

              <input
                type="number"
                min="0"
                name="minimumStock"
                value={formData.minimumStock}
                onChange={handleChange}
                placeholder="e.g. 20"
                className={inputClass("minimumStock")}
              />

              {errors.minimumStock && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.minimumStock}
                </p>
              )}

              <p className="mt-1 text-xs text-[#999999]">
                A low-stock warning will be shown when available stock
                reaches this level.
              </p>

            </div>


            {/* Supplier */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Supplier
              </label>

              <input
                type="text"
                name="supplier"
                value={formData.supplier}
                onChange={handleChange}
                placeholder="Enter supplier name"
                className={inputClass("supplier")}
              />

            </div>


            {/* Purchase Date */}

            <div>

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Purchase Date
              </label>

              <input
                type="date"
                name="purchaseDate"
                value={formData.purchaseDate}
                onChange={handleChange}
                className={inputClass("purchaseDate")}
              />

            </div>


            {/* Remarks */}

            <div className="md:col-span-2">

              <label className="mb-1.5 block text-sm font-medium text-[#444444]">
                Remarks
              </label>

              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                rows="4"
                placeholder="Enter any additional information..."
                className={inputClass("remarks")}
              />

            </div>

          </div>


          {/* =================================================
              FORM ACTIONS
          ================================================= */}

          <div className="flex flex-col-reverse gap-3 border-t border-[#EEEEEE] p-5 sm:flex-row sm:justify-end">

            <button
              type="button"
              onClick={() => navigate("/uniform-stock")}
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
            >
              <X size={17} />
              Cancel
            </button>


            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A91829]"
            >
              <Save size={17} />
              Add Stock
            </button>

          </div>

        </div>

      </form>

    </DashboardLayout>
  );
}

export default AddStock;