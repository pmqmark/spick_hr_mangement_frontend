import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  PackagePlus,
  Search,
  Plus,
  X,
  Eye,
  Trash2,
  Calendar,
  User,
  Package,
  Hash,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  employees,
  uniformSets,
  shirtSizes,
  pantSizes,

  getInitialStock,
  getIssues,
  getReturns,

  saveIssues,
  saveStock,

  getAvailableStock,
  findStockItem,

  updateStockForIssue,
  reverseStockForIssue,

  addEmployeeUniformBalance,
  removeEmployeeUniformBalance,
} from "../../data/uniformData";

function UniformIssue() {
  const [issuedRecords, setIssuedRecords] = useState(
    () => getIssues()
  );

  const [returnRecords] = useState(
    () => getReturns()
  );

  const [stock, setStock] = useState(
    () => getInitialStock()
  );

  const [showModal, setShowModal] = useState(false);

  const [viewRecord, setViewRecord] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    employee: "",
    setId: "",
    shirtSize: "",
    pantSize: "",
    setQuantity: 1,
    issueDate: new Date()
      .toISOString()
      .split("T")[0],
    notes: "",
  });

  /*
  |--------------------------------------------------------------------------
  | SAVE
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    saveIssues(issuedRecords);
  }, [issuedRecords]);

  useEffect(() => {
    saveStock(stock);
  }, [stock]);

  /*
  |--------------------------------------------------------------------------
  | SELECTED EMPLOYEE
  |--------------------------------------------------------------------------
  */

  const selectedEmployee = useMemo(() => {
    return employees.find(
      (employee) =>
        employee.id === Number(formData.employee)
    );
  }, [formData.employee]);

  /*
  |--------------------------------------------------------------------------
  | AUTOMATIC UNIFORM SET
  |--------------------------------------------------------------------------
  | The uniform set is determined by the employee's
  | uniformCategory.
  |
  | Security employee -> SECURITY
  | Cleaning employee -> CLEANING
  |--------------------------------------------------------------------------
  */

  const selectedSet = useMemo(() => {
    if (!selectedEmployee) {
      return null;
    }

    return uniformSets.find(
      (set) =>
        set.category ===
        selectedEmployee.uniformCategory
    );
  }, [selectedEmployee]);

  /*
  |--------------------------------------------------------------------------
  | COMPONENT SIZES
  |--------------------------------------------------------------------------
  */

  const componentSizes = {
    SEC_SHIRT: formData.shirtSize,
    SEC_PANT: formData.pantSize,
    SEC_CAP: "Free Size",
    SEC_BELT: "Free Size",

    CLN_SHIRT: formData.shirtSize,
    CLN_PANT: formData.pantSize,
    CLN_CAP: "Free Size",
    CLN_BELT: "Free Size",
  };

  /*
  |--------------------------------------------------------------------------
  | COMPONENT PREVIEW
  |--------------------------------------------------------------------------
  */

  const componentPreview = useMemo(() => {
    if (!selectedSet) {
      return [];
    }

    return selectedSet.components.map(
      (component) => {
        const size = component.sizeRequired
          ? componentSizes[component.itemId]
          : component.fixedSize;

        const stockItem = findStockItem(
          stock,
          component.itemId,
          size
        );

        const available = stockItem
          ? getAvailableStock(stockItem)
          : 0;

        const quantity =
          Number(formData.setQuantity) || 0;

        return {
          ...component,
          size,
          available,
          issueQuantity: quantity,
          enough:
            quantity > 0 &&
            available >= quantity,
        };
      }
    );
  }, [
    selectedSet,
    stock,
    formData.shirtSize,
    formData.pantSize,
    formData.setQuantity,
  ]);

  /*
  |--------------------------------------------------------------------------
  | MAX COMPLETE SETS
  |--------------------------------------------------------------------------
  */

  const maxSets = useMemo(() => {
    if (!selectedSet) {
      return 0;
    }

    const missingSize =
      selectedSet.components.some(
        (component) => {
          if (!component.sizeRequired) {
            return false;
          }

          return !componentSizes[
            component.itemId
          ];
        }
      );

    if (missingSize) {
      return 0;
    }

    const values = componentPreview.map(
      (component) =>
        component.available
    );

    if (!values.length) {
      return 0;
    }

    return Math.min(...values);
  }, [
    selectedSet,
    componentPreview,
    formData.shirtSize,
    formData.pantSize,
  ]);

  /*
  |--------------------------------------------------------------------------
  | FILTER RECORDS
  |--------------------------------------------------------------------------
  */

  const filteredRecords = useMemo(() => {
    const search =
      searchTerm
        .toLowerCase()
        .trim();

    if (!search) {
      return issuedRecords;
    }

    return issuedRecords.filter(
      (record) =>
        record.employeeName
          ?.toLowerCase()
          .includes(search) ||
        record.employeeCode
          ?.toLowerCase()
          .includes(search) ||
        record.setName
          ?.toLowerCase()
          .includes(search) ||
        record.status
          ?.toLowerCase()
          .includes(search)
    );
  }, [
    issuedRecords,
    searchTerm,
  ]);

  /*
  |--------------------------------------------------------------------------
  | RESET FORM
  |--------------------------------------------------------------------------
  */

  const resetForm = () => {
    setFormData({
      employee: "",
      setId: "",
      shirtSize: "",
      pantSize: "",
      setQuantity: 1,
      issueDate: new Date()
        .toISOString()
        .split("T")[0],
      notes: "",
    });
  };

  /*
  |--------------------------------------------------------------------------
  | OPEN MODAL
  |--------------------------------------------------------------------------
  */

  const handleAdd = () => {
    resetForm();
    setShowModal(true);
  };

  /*
  |--------------------------------------------------------------------------
  | EMPLOYEE CHANGE
  |--------------------------------------------------------------------------
  */

  const handleEmployeeChange = (value) => {
    const employee =
      employees.find(
        (item) =>
          item.id === Number(value)
      );

    /*
     * Automatically determine the
     * uniform set from employee category.
     */

    let automaticSetId = "";

    if (employee) {
      const matchingSet =
        uniformSets.find(
          (set) =>
            set.category ===
            employee.uniformCategory
        );

      automaticSetId =
        matchingSet?.id || "";
    }

    setFormData((previous) => ({
      ...previous,

      employee: value,

      setId: automaticSetId,

      shirtSize:
        employee?.shirtSize || "",

      pantSize:
        employee?.pantSize || "",
    }));
  };

  /*
  |--------------------------------------------------------------------------
  | SUBMIT ISSUE
  |--------------------------------------------------------------------------
  */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedEmployee) {
      alert(
        "Please select an employee."
      );
      return;
    }

    if (!selectedSet) {
      alert(
        "No uniform set is configured for this employee category."
      );
      return;
    }

    if (!formData.shirtSize) {
      alert(
        "Please select shirt size."
      );
      return;
    }

    if (!formData.pantSize) {
      alert(
        "Please select pant size."
      );
      return;
    }

    const quantity =
      Number(formData.setQuantity);

    if (!quantity || quantity <= 0) {
      alert(
        "Number of sets must be greater than 0."
      );
      return;
    }

    if (quantity > maxSets) {
      alert(
        `Only ${maxSets} complete set(s) are available.`
      );
      return;
    }

    /*
    |--------------------------------------------------------------------------
    | CREATE COMPONENTS
    |--------------------------------------------------------------------------
    */

    const components =
      componentPreview.map(
        (component) => ({
          itemId:
            component.itemId,

          itemName:
            component.itemName,

          category:
            component.category,

          size:
            component.size,

          quantity,
        })
      );

    /*
    |--------------------------------------------------------------------------
    | CREATE ISSUE RECORD
    |--------------------------------------------------------------------------
    */

    const newRecord = {
      id: Date.now(),

      employeeId:
        selectedEmployee.id,

      employeeCode:
        selectedEmployee.code,

      employeeName:
        selectedEmployee.name,

      designation:
        selectedEmployee.designation,

      uniformCategory:
        selectedEmployee.uniformCategory,

      setId:
        selectedSet.id,

      setName:
        selectedSet.name,

      setQuantity:
        quantity,

      issueDate:
        formData.issueDate,

      status:
        "Issued",

      notes:
        formData.notes,

      components,
    };

    /*
    |--------------------------------------------------------------------------
    | UPDATE STOCK
    |--------------------------------------------------------------------------
    */

    const updatedStock =
      updateStockForIssue(
        stock,
        components
      );

    /*
    |--------------------------------------------------------------------------
    | UPDATE EMPLOYEE UNIFORM BALANCE
    |--------------------------------------------------------------------------
    */

    addEmployeeUniformBalance(
      selectedEmployee.id,
      components
    );

    /*
    |--------------------------------------------------------------------------
    | UPDATE UI
    |--------------------------------------------------------------------------
    */

    setStock(updatedStock);

    setIssuedRecords(
      (previous) => [
        newRecord,
        ...previous,
      ]
    );

    /*
    |--------------------------------------------------------------------------
    | SAVE / NOTIFY OTHER MODULES
    |--------------------------------------------------------------------------
    */

    saveStock(updatedStock);

    window.dispatchEvent(
      new Event("uniformDataChanged")
    );

    setShowModal(false);

    resetForm();

    alert(
      `${quantity} ${selectedSet.name}(s) issued successfully.`
    );
  };

  /*
  |--------------------------------------------------------------------------
  | DELETE ISSUE
  |--------------------------------------------------------------------------
  */

  const handleDelete = (record) => {
    const hasReturns =
      returnRecords.some(
        (item) =>
          item.issueId ===
          record.id
      );

    if (hasReturns) {
      alert(
        "This issue cannot be deleted because a return has already been recorded against it."
      );
      return;
    }

    const confirmed =
      window.confirm(
        "Delete this issue record? Stock and employee uniform balance will be restored."
      );

    if (!confirmed) {
      return;
    }

    /*
    |--------------------------------------------------------------------------
    | REVERSE STOCK
    |--------------------------------------------------------------------------
    */

    const updatedStock =
      reverseStockForIssue(
        stock,
        record.components
      );

    /*
    |--------------------------------------------------------------------------
    | REVERSE EMPLOYEE BALANCE
    |--------------------------------------------------------------------------
    */

    removeEmployeeUniformBalance(
      record.employeeId,
      record.components
    );

    /*
    |--------------------------------------------------------------------------
    | UPDATE STATE
    |--------------------------------------------------------------------------
    */

    setStock(updatedStock);

    setIssuedRecords(
      (previous) =>
        previous.filter(
          (item) =>
            item.id !==
            record.id
        )
    );

    saveStock(updatedStock);

    window.dispatchEvent(
      new Event("uniformDataChanged")
    );
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">

        {/* HEADER */}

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

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Uniform Issue
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Issue complete uniform sets to employees.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829]"
          >
            <Plus size={18} />
            Issue Uniform
          </button>

        </div>

        {/* SUMMARY */}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <Summary
            label="Issue Records"
            value={
              issuedRecords.length
            }
            icon={
              <PackagePlus size={22} />
            }
          />

          <Summary
            label="Sets Issued"
            value={
              issuedRecords.reduce(
                (sum, record) =>
                  sum +
                  Number(
                    record.setQuantity ||
                      0
                  ),
                0
              )
            }
            icon={
              <Hash size={22} />
            }
          />

          <Summary
            label="Employees Served"
            value={
              new Set(
                issuedRecords.map(
                  (record) =>
                    record.employeeCode
                )
              ).size
            }
            icon={
              <User size={22} />
            }
          />

        </div>

        {/* TABLE */}

        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="font-semibold text-gray-900">
                Issued Uniform Sets
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Each record represents a complete uniform set.
              </p>
            </div>

            <div className="relative w-full sm:w-80">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(
                    e.target.value
                  )
                }
                placeholder="Search employee or set..."
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#C51F32]"
              />

            </div>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px]">

              <thead className="bg-gray-50">

                <tr>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                    Employee
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                    Uniform Set
                  </th>

                  <th className="px-5 py-4 text-center text-xs font-semibold uppercase text-gray-500">
                    Sets
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                    Components
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                    Issue Date
                  </th>

                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase text-gray-500">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right text-xs font-semibold uppercase text-gray-500">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y">

                {filteredRecords.map(
                  (record) => (
                    <tr
                      key={record.id}
                      className="hover:bg-gray-50"
                    >

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDF1F3] text-[#C51F32]">
                            <User size={17} />
                          </div>

                          <div>

                            <p className="text-sm font-medium text-gray-900">
                              {
                                record.employeeName
                              }
                            </p>

                            <p className="text-xs text-gray-500">
                              {
                                record.employeeCode
                              }
                            </p>

                          </div>

                        </div>

                      </td>

                      <td className="px-5 py-4">

                        <p className="text-sm font-medium text-gray-900">
                          {
                            record.setName
                          }
                        </p>

                        <p className="text-xs text-gray-500">
                          {
                            record.uniformCategory
                          }
                        </p>

                      </td>

                      <td className="px-5 py-4 text-center">

                        <span className="rounded-md bg-gray-100 px-3 py-1 text-sm font-semibold">
                          {
                            record.setQuantity
                          }
                        </span>

                      </td>

                      <td className="px-5 py-4">

                        <div className="flex flex-wrap gap-1">

                          {record.components.map(
                            (component) => (
                              <span
                                key={`${component.itemId}-${component.size}`}
                                className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600"
                              >
                                {
                                  component.itemName
                                }{" "}
                                ×{" "}
                                {
                                  component.quantity
                                }
                                {" "}
                                ({component.size})
                              </span>
                            )
                          )}

                        </div>

                      </td>

                      <td className="px-5 py-4 text-sm text-gray-600">

                        <div className="flex items-center gap-2">

                          <Calendar
                            size={15}
                          />

                          {
                            record.issueDate
                          }

                        </div>

                      </td>

                      <td className="px-5 py-4">

                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                          {
                            record.status
                          }
                        </span>

                      </td>

                      <td className="px-5 py-4">

                        <div className="flex justify-end gap-1">

                          <button
                            type="button"
                            onClick={() =>
                              setViewRecord(
                                record
                              )
                            }
                            title="View"
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-[#C51F32]"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(
                                record
                              )
                            }
                            title="Delete"
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-red-600"
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )}

                {!filteredRecords.length && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-gray-500"
                    >
                      No issue records found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* ISSUE MODAL */}

        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

            <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-xl bg-white shadow-2xl">

              {/* MODAL HEADER */}

              <div className="flex items-center justify-between border-b px-6 py-5">

                <div>

                  <h2 className="text-lg font-semibold text-gray-900">
                    Issue Uniform Set
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Select an employee and issue complete sets.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-6 p-6"
              >

                {/* BASIC DETAILS */}

                <div className="grid gap-5 md:grid-cols-2">

                  {/* EMPLOYEE */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Employee *
                    </label>

                    <select
                      value={
                        formData.employee
                      }
                      onChange={(e) =>
                        handleEmployeeChange(
                          e.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                      required
                    >

                      <option value="">
                        Select employee
                      </option>

                      {employees.map(
                        (employee) => (
                          <option
                            key={
                              employee.id
                            }
                            value={
                              employee.id
                            }
                          >
                            {
                              employee.name
                            }{" "}
                            —{" "}
                            {
                              employee.code
                            }
                          </option>
                        )
                      )}

                    </select>

                  </div>

                  {/* UNIFORM SET */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Uniform Set *
                    </label>

                    <input
                      type="text"
                      value={
                        selectedSet
                          ?.name || ""
                      }
                      placeholder={
                        selectedEmployee
                          ? "Uniform set not configured"
                          : "Select employee first"
                      }
                      readOnly
                      disabled={
                        !selectedEmployee
                      }
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-700 outline-none disabled:cursor-not-allowed disabled:text-gray-400"
                    />

                    {selectedEmployee &&
                      selectedSet && (
                        <p className="mt-1.5 text-xs text-gray-500">
                          Automatically selected based on employee category:{" "}
                          <span className="font-semibold">
                            {
                              selectedEmployee.uniformCategory
                            }
                          </span>
                        </p>
                      )}

                  </div>

                  {/* SHIRT SIZE */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Shirt Size *
                    </label>

                    <select
                      value={
                        formData.shirtSize
                      }
                      onChange={(e) =>
                        setFormData(
                          (previous) => ({
                            ...previous,
                            shirtSize:
                              e.target.value,
                          })
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                      required
                    >

                      <option value="">
                        Select shirt size
                      </option>

                      {shirtSizes.map(
                        (size) => (
                          <option
                            key={size}
                            value={size}
                          >
                            {size}
                          </option>
                        )
                      )}

                    </select>

                  </div>

                  {/* PANT SIZE */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Pant Size *
                    </label>

                    <select
                      value={
                        formData.pantSize
                      }
                      onChange={(e) =>
                        setFormData(
                          (previous) => ({
                            ...previous,
                            pantSize:
                              e.target.value,
                          })
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                      required
                    >

                      <option value="">
                        Select pant size
                      </option>

                      {pantSizes.map(
                        (size) => (
                          <option
                            key={size}
                            value={size}
                          >
                            {size}
                          </option>
                        )
                      )}

                    </select>

                  </div>

                  {/* NUMBER OF SETS */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Number of Sets *
                    </label>

                    <input
                      type="number"
                      min="1"
                      max={
                        maxSets || undefined
                      }
                      value={
                        formData.setQuantity
                      }
                      onChange={(e) =>
                        setFormData(
                          (previous) => ({
                            ...previous,
                            setQuantity:
                              e.target.value,
                          })
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                      required
                    />

                    {selectedSet && (
                      <p className="mt-1 text-xs text-gray-500">
                        Maximum complete sets available:{" "}
                        <strong>
                          {maxSets}
                        </strong>
                      </p>
                    )}

                  </div>

                  {/* ISSUE DATE */}

                  <div>

                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Issue Date *
                    </label>

                    <input
                      type="date"
                      value={
                        formData.issueDate
                      }
                      onChange={(e) =>
                        setFormData(
                          (previous) => ({
                            ...previous,
                            issueDate:
                              e.target.value,
                          })
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                      required
                    />

                  </div>

                </div>

                {/* COMPONENT PREVIEW */}

                {selectedSet && (
                  <div>

                    <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                      <div>

                        <h3 className="font-semibold text-gray-900">
                          Set Components
                        </h3>

                        <p className="text-xs text-gray-500">
                          Every set requires one of each component.
                        </p>

                      </div>

                      {componentPreview.every(
                        (item) =>
                          item.enough
                      ) ? (
                        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                          <CheckCircle
                            size={14}
                          />
                          Stock Available
                        </span>
                      ) : (
                        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-700">
                          <AlertTriangle
                            size={14}
                          />
                          Insufficient Stock
                        </span>
                      )}

                    </div>

                    <div className="overflow-x-auto rounded-lg border">

                      <table className="w-full">

                        <thead className="bg-gray-50">

                          <tr>

                            <th className="px-4 py-3 text-left text-xs uppercase text-gray-500">
                              Item
                            </th>

                            <th className="px-4 py-3 text-left text-xs uppercase text-gray-500">
                              Size
                            </th>

                            <th className="px-4 py-3 text-center text-xs uppercase text-gray-500">
                              Available Stock
                            </th>

                            <th className="px-4 py-3 text-center text-xs uppercase text-gray-500">
                              Issue Qty
                            </th>

                            <th className="px-4 py-3 text-center text-xs uppercase text-gray-500">
                              Check
                            </th>

                          </tr>

                        </thead>

                        <tbody className="divide-y">

                          {componentPreview.map(
                            (component) => (
                              <tr
                                key={`${component.itemId}-${component.size}`}
                              >

                                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                  {
                                    component.itemName
                                  }
                                </td>

                                <td className="px-4 py-3 text-sm text-gray-600">
                                  {
                                    component.size
                                  }
                                </td>

                                <td className="px-4 py-3 text-center text-sm font-medium">
                                  {
                                    component.available
                                  }
                                </td>

                                <td className="px-4 py-3 text-center">

                                  <span className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                                    {
                                      component.issueQuantity
                                    }
                                  </span>

                                </td>

                                <td className="px-4 py-3 text-center">

                                  {component.enough ? (
                                    <CheckCircle
                                      size={18}
                                      className="mx-auto text-green-600"
                                    />
                                  ) : (
                                    <AlertTriangle
                                      size={18}
                                      className="mx-auto text-red-600"
                                    />
                                  )}

                                </td>

                              </tr>
                            )
                          )}

                        </tbody>

                      </table>

                    </div>

                  </div>
                )}

                {/* NOTES */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Notes
                  </label>

                  <textarea
                    rows="3"
                    value={
                      formData.notes
                    }
                    onChange={(e) =>
                      setFormData(
                        (previous) => ({
                          ...previous,
                          notes:
                            e.target.value,
                        })
                      )
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#C51F32] focus:ring-2 focus:ring-[#C51F32]/10"
                    placeholder="Optional notes..."
                  />

                </div>

                {/* FOOTER */}

                <div className="flex justify-end gap-3 border-t pt-5">

                  <button
                    type="button"
                    onClick={() =>
                      setShowModal(false)
                    }
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={
                      !selectedEmployee ||
                      !selectedSet ||
                      maxSets <= 0 ||
                      componentPreview.some(
                        (item) =>
                          !item.enough
                      )
                    }
                    className="rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#A91829] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Issue{" "}
                    {
                      formData.setQuantity ||
                      0
                    }{" "}
                    Set(s)
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

        {/* VIEW MODAL */}

        {viewRecord && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl">

              <div className="flex items-center justify-between border-b px-6 py-5">

                <h2 className="font-semibold text-gray-900">
                  Issue Details
                </h2>

                <button
                  type="button"
                  onClick={() =>
                    setViewRecord(null)
                  }
                  className="rounded-lg p-2 hover:bg-gray-100"
                >
                  <X size={20} />
                </button>

              </div>

              <div className="space-y-5 p-6">

                <div className="grid gap-4 md:grid-cols-2">

                  <Info
                    label="Employee"
                    value={
                      viewRecord.employeeName
                    }
                  />

                  <Info
                    label="Employee Code"
                    value={
                      viewRecord.employeeCode
                    }
                  />

                  <Info
                    label="Designation"
                    value={
                      viewRecord.designation
                    }
                  />

                  <Info
                    label="Uniform Category"
                    value={
                      viewRecord.uniformCategory
                    }
                  />

                  <Info
                    label="Uniform Set"
                    value={
                      viewRecord.setName
                    }
                  />

                  <Info
                    label="Number of Sets"
                    value={
                      viewRecord.setQuantity
                    }
                  />

                  <Info
                    label="Issue Date"
                    value={
                      viewRecord.issueDate
                    }
                  />

                  <Info
                    label="Status"
                    value={
                      viewRecord.status
                    }
                  />

                </div>

                <div>

                  <h3 className="mb-3 font-semibold text-gray-900">
                    Components
                  </h3>

                  <div className="overflow-hidden rounded-lg border">

                    {viewRecord.components.map(
                      (component) => (
                        <div
                          key={`${component.itemId}-${component.size}`}
                          className="flex items-center justify-between border-b p-4 last:border-b-0"
                        >

                          <div>

                            <p className="text-sm font-medium text-gray-900">
                              {
                                component.itemName
                              }
                            </p>

                            <p className="text-xs text-gray-500">
                              Size:{" "}
                              {
                                component.size
                              }
                            </p>

                          </div>

                          <span className="rounded-md bg-gray-100 px-3 py-1 text-sm font-medium">
                            ×{" "}
                            {
                              component.quantity
                            }
                          </span>

                        </div>
                      )
                    )}

                  </div>

                </div>

                {viewRecord.notes && (
                  <div className="rounded-lg bg-gray-50 p-4">

                    <p className="text-xs text-gray-500">
                      Notes
                    </p>

                    <p className="mt-1 text-sm text-gray-700">
                      {
                        viewRecord.notes
                      }
                    </p>

                  </div>
                )}

              </div>

            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}

/*
|--------------------------------------------------------------------------
| SUMMARY
|--------------------------------------------------------------------------
*/

function Summary({
  label,
  value,
  icon,
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {label}
          </p>

          <p className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </p>

        </div>

        <div className="rounded-lg bg-[#FDF1F3] p-3 text-[#C51F32]">
          {icon}
        </div>

      </div>

    </div>
  );
}

/*
|--------------------------------------------------------------------------
| INFO
|--------------------------------------------------------------------------
*/

function Info({
  label,
  value,
}) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">

      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-gray-900">
        {value}
      </p>

    </div>
  );
}

export default UniformIssue;

