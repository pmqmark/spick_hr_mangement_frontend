import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Search,
  Plus,
  X,
  Eye,
  Trash2,
  Calendar,
  User,
  Package,
  IndianRupee,
  AlertTriangle,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";

import {
  getReturns,
  getRecoveries,
  saveRecoveries,
  getItemById,
} from "../../data/uniformData";

function UniformRecovery() {
  const [returnRecords] =
    useState(getReturns);

  const [recoveryRecords, setRecoveryRecords] =
    useState(getRecoveries);

  const [showModal, setShowModal] =
    useState(false);

  const [viewRecord, setViewRecord] =
    useState(null);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [formData, setFormData] =
    useState({
      returnId: "",
      recoveryDate:
        new Date()
          .toISOString()
          .split("T")[0],
      notes: "",
      components: [],
    });

  useEffect(() => {
    saveRecoveries(recoveryRecords);
  }, [recoveryRecords]);

  const availableReturns =
    useMemo(() => {
      return returnRecords.filter(
        (returnRecord) => {
          const recoveryAlreadyExists =
            recoveryRecords.some(
              (recovery) =>
                recovery.returnId ===
                returnRecord.id
            );

          return !recoveryAlreadyExists;
        }
      );
    }, [
      returnRecords,
      recoveryRecords,
    ]);

  const selectedReturn =
    returnRecords.find(
      (record) =>
        record.id ===
        Number(formData.returnId)
    );

  const buildRecoveryComponents = (
    returnRecord
  ) => {
    if (!returnRecord) return [];

    return returnRecord.components
      .filter(
        (component) =>
          component.condition ===
            "Damaged" ||
          Number(
            component.returnedQuantity
          ) <
            Number(
              component.issuedQuantity
            )
      )
      .map((component) => {
        const item = getItemById(
          component.itemId
        );

        const missingQuantity =
          Math.max(
            0,
            Number(
              component.issuedQuantity
            ) -
              Number(
                component.returnedQuantity
              )
          );

        const damagedQuantity =
          component.condition ===
          "Damaged"
            ? Number(
                component.returnedQuantity
              )
            : 0;

        const quantity =
          missingQuantity +
          damagedQuantity;

        const unitPrice =
          Number(
            item?.recoveryPrice || 0
          );

        return {
          itemId:
            component.itemId,
          itemName:
            component.itemName,
          size: component.size,
          quantity,
          condition:
            missingQuantity > 0
              ? "Missing"
              : "Damaged",
          unitPrice,
          amount:
            quantity * unitPrice,
        };
      });
  };

  const handleReturnChange = (
    value
  ) => {
    const selected =
      returnRecords.find(
        (record) =>
          record.id === Number(value)
      );

    setFormData((prev) => ({
      ...prev,
      returnId: value,
      components:
        buildRecoveryComponents(
          selected
        ),
    }));
  };

  const totalAmount =
    formData.components.reduce(
      (sum, component) =>
        sum +
        Number(component.amount),
      0
    );

  const resetForm = () => {
    setFormData({
      returnId: "",
      recoveryDate:
        new Date()
          .toISOString()
          .split("T")[0],
      notes: "",
      components: [],
    });
  };

  const handleAdd = () => {
    resetForm();
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedReturn) {
      alert(
        "Please select a return record."
      );
      return;
    }

    if (!formData.components.length) {
      alert(
        "There are no missing or damaged items requiring recovery."
      );
      return;
    }

    const newRecord = {
      id: Date.now(),
      returnId: selectedReturn.id,
      issueId: selectedReturn.issueId,
      employeeId:
        selectedReturn.employeeId,
      employeeCode:
        selectedReturn.employeeCode,
      employeeName:
        selectedReturn.employeeName,
      setName:
        selectedReturn.setName,
      recoveryDate:
        formData.recoveryDate,
      components:
        formData.components,
      totalAmount,
      status: "Recovered",
      notes: formData.notes,
    };

    setRecoveryRecords((prev) => [
      newRecord,
      ...prev,
    ]);

    setShowModal(false);
    resetForm();

    alert(
      `Recovery of ₹${totalAmount.toLocaleString(
        "en-IN"
      )} recorded successfully.`
    );
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this recovery record?"
    );

    if (!confirmed) return;

    setRecoveryRecords((prev) =>
      prev.filter(
        (record) => record.id !== id
      )
    );
  };

  const filteredRecords =
    recoveryRecords.filter(
      (record) => {
        const search =
          searchTerm.toLowerCase();

        return (
          record.employeeName
            .toLowerCase()
            .includes(search) ||
          record.employeeCode
            .toLowerCase()
            .includes(search) ||
          record.setName
            .toLowerCase()
            .includes(search)
        );
      }
    );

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
                Uniform Recovery
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Uniform Recovery
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Recover charges for missing or damaged
              uniform components.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#C51F32] px-5 py-3 text-sm font-semibold text-white"
          >
            <Plus size={18} />
            Record Recovery
          </button>
        </div>

        {/* SUMMARY */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Summary
            label="Recovery Records"
            value={recoveryRecords.length}
            icon={
              <IndianRupee size={22} />
            }
          />

          <Summary
            label="Total Recovery"
            value={`₹${recoveryRecords
              .reduce(
                (sum, record) =>
                  sum +
                  Number(
                    record.totalAmount
                  ),
                0
              )
              .toLocaleString("en-IN")}`}
            icon={
              <IndianRupee size={22} />
            }
          />

          <Summary
            label="Employees"
            value={
              new Set(
                recoveryRecords.map(
                  (record) =>
                    record.employeeCode
                )
              ).size
            }
            icon={<User size={22} />}
          />
        </div>

        {/* TABLE */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold">
                Recovery Records
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Charges generated from missing or
                damaged components.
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
            <table className="w-full min-w-[1050px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Employee
                  </th>

                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Set
                  </th>

                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Recovery Items
                  </th>

                  <th className="px-5 py-4 text-right text-xs uppercase text-gray-500">
                    Amount
                  </th>

                  <th className="px-5 py-4 text-left text-xs uppercase text-gray-500">
                    Date
                  </th>

                  <th className="px-5 py-4 text-right text-xs uppercase text-gray-500">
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
                        <p className="text-sm font-medium">
                          {
                            record.employeeName
                          }
                        </p>

                        <p className="text-xs text-gray-500">
                          {
                            record.employeeCode
                          }
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm">
                        {record.setName}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {record.components.map(
                            (component) => (
                              <span
                                key={`${component.itemId}-${component.size}`}
                                className="rounded-full bg-orange-50 px-2 py-1 text-xs text-orange-700"
                              >
                                {
                                  component.itemName
                                }{" "}
                                ×{" "}
                                {
                                  component.quantity
                                }
                              </span>
                            )
                          )}
                        </div>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <span className="font-semibold text-[#C51F32]">
                          ₹
                          {Number(
                            record.totalAmount
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar size={15} />
                          {
                            record.recoveryDate
                          }
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() =>
                              setViewRecord(
                                record
                              )
                            }
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-[#C51F32]"
                          >
                            <Eye size={17} />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(
                                record.id
                              )
                            }
                            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-red-600"
                          >
                            <Trash2
                              size={17}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* RECOVERY MODAL */}
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white shadow-xl">
              <div className="flex items-center justify-between border-b px-6 py-5">
                <div>
                  <h2 className="text-lg font-semibold">
                    Record Uniform Recovery
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Recovery is calculated automatically
                    from missing or damaged items.
                  </p>
                </div>

                <button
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
                <div className="grid gap-5 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium">
                      Return Record *
                    </label>

                    <select
                      value={formData.returnId}
                      onChange={(e) =>
                        handleReturnChange(
                          e.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                      required
                    >
                      <option value="">
                        Select return record
                      </option>

                      {availableReturns.map(
                        (record) => (
                          <option
                            key={record.id}
                            value={record.id}
                          >
                            {record.employeeName} —{" "}
                            {record.setName} —{" "}
                            {record.returnDate}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  {selectedReturn && (
                    <div className="md:col-span-2 rounded-lg bg-gray-50 p-4">
                      <div className="grid gap-4 md:grid-cols-3">
                        <Info
                          label="Employee"
                          value={
                            selectedReturn.employeeName
                          }
                        />

                        <Info
                          label="Uniform Set"
                          value={
                            selectedReturn.setName
                          }
                        />

                        <Info
                          label="Return Date"
                          value={
                            selectedReturn.returnDate
                          }
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Recovery Date *
                    </label>

                    <input
                      type="date"
                      value={
                        formData.recoveryDate
                      }
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          recoveryDate:
                            e.target.value,
                        }))
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Notes
                    </label>

                    <input
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          notes:
                            e.target.value,
                        }))
                      }
                      placeholder="Optional notes"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>

                {formData.components.length >
                  0 ? (
                  <>
                    <div className="flex items-center justify-between rounded-lg border border-orange-200 bg-orange-50 p-4">
                      <div className="flex items-center gap-3">
                        <AlertTriangle
                          size={20}
                          className="text-orange-600"
                        />

                        <div>
                          <p className="text-sm font-semibold text-orange-800">
                            Recovery Required
                          </p>

                          <p className="text-xs text-orange-700">
                            Missing/damaged
                            components detected.
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-gray-500">
                          Total Recovery
                        </p>

                        <p className="text-xl font-bold text-[#C51F32]">
                          ₹
                          {totalAmount.toLocaleString(
                            "en-IN"
                          )}
                        </p>
                      </div>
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
                              Qty
                            </th>

                            <th className="px-4 py-3 text-left text-xs uppercase text-gray-500">
                              Reason
                            </th>

                            <th className="px-4 py-3 text-right text-xs uppercase text-gray-500">
                              Unit Price
                            </th>

                            <th className="px-4 py-3 text-right text-xs uppercase text-gray-500">
                              Amount
                            </th>
                          </tr>
                        </thead>

                        <tbody className="divide-y">
                          {formData.components.map(
                            (component) => (
                              <tr
                                key={`${component.itemId}-${component.size}`}
                              >
                                <td className="px-4 py-3 text-sm font-medium">
                                  {
                                    component.itemName
                                  }
                                </td>

                                <td className="px-4 py-3 text-sm">
                                  {
                                    component.size
                                  }
                                </td>

                                <td className="px-4 py-3 text-center text-sm">
                                  {
                                    component.quantity
                                  }
                                </td>

                                <td className="px-4 py-3">
                                  <span className="rounded-full bg-orange-50 px-2 py-1 text-xs text-orange-700">
                                    {
                                      component.condition
                                    }
                                  </span>
                                </td>

                                <td className="px-4 py-3 text-right text-sm">
                                  ₹
                                  {component.unitPrice.toLocaleString(
                                    "en-IN"
                                  )}
                                </td>

                                <td className="px-4 py-3 text-right text-sm font-semibold">
                                  ₹
                                  {component.amount.toLocaleString(
                                    "en-IN"
                                  )}
                                </td>
                              </tr>
                            )
                          )}
                        </tbody>

                        <tfoot>
                          <tr>
                            <td
                              colSpan="5"
                              className="px-4 py-4 text-right font-semibold"
                            >
                              Total Recovery
                            </td>

                            <td className="px-4 py-4 text-right text-lg font-bold text-[#C51F32]">
                              ₹
                              {totalAmount.toLocaleString(
                                "en-IN"
                              )}
                            </td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  </>
                ) : (
                  selectedReturn && (
                    <div className="rounded-lg border border-green-200 bg-green-50 p-5 text-center">
                      <p className="font-medium text-green-700">
                        No recovery required.
                      </p>

                      <p className="mt-1 text-xs text-green-600">
                        All returned components are
                        in good condition and nothing
                        is missing.
                      </p>
                    </div>
                  )
                )}

                <div className="flex justify-end gap-3 border-t pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setShowModal(false)
                    }
                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={
                      !formData.components
                        .length
                    }
                    className="flex items-center gap-2 rounded-lg bg-[#C51F32] px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <IndianRupee size={17} />
                    Record ₹
                    {totalAmount.toLocaleString(
                      "en-IN"
                    )}{" "}
                    Recovery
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
                <h2 className="font-semibold">
                  Recovery Details
                </h2>

                <button
                  onClick={() =>
                    setViewRecord(null)
                  }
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
                    label="Set"
                    value={
                      viewRecord.setName
                    }
                  />

                  <Info
                    label="Recovery Date"
                    value={
                      viewRecord.recoveryDate
                    }
                  />

                  <Info
                    label="Total"
                    value={`₹${Number(
                      viewRecord.totalAmount
                    ).toLocaleString(
                      "en-IN"
                    )}`}
                  />
                </div>

                <div className="overflow-hidden rounded-lg border">
                  {viewRecord.components.map(
                    (component) => (
                      <div
                        key={`${component.itemId}-${component.size}`}
                        className="flex items-center justify-between border-b p-4 last:border-b-0"
                      >
                        <div>
                          <p className="text-sm font-medium">
                            {
                              component.itemName
                            }
                          </p>

                          <p className="text-xs text-gray-500">
                            {component.condition}{" "}
                            ×{" "}
                            {
                              component.quantity
                            }
                          </p>
                        </div>

                        <p className="font-semibold text-[#C51F32]">
                          ₹
                          {Number(
                            component.amount
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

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

          <p className="mt-2 text-2xl font-bold">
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

function Info({ label, value }) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">
      <p className="text-xs text-gray-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium">
        {value}
      </p>
    </div>
  );
}

export default UniformRecovery;