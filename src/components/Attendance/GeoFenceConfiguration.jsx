import React, { useState } from "react";
import {
  MapPin,
  Navigation,
  Save,
  Pencil,
  Trash2,
  ShieldCheck,
} from "lucide-react";

const initialLocations = [
  {
    id: 1,
    location: "Kochi Client Venue",
    branch: "Kochi",
    latitude: "9.9312",
    longitude: "76.2673",
    radius: 100,
    validation: true,
    status: "Active",
  },
  {
    id: 2,
    location: "Trivandrum Client Venue",
    branch: "Trivandrum",
    latitude: "8.5241",
    longitude: "76.9366",
    radius: 150,
    validation: true,
    status: "Active",
  },
  {
    id: 3,
    location: "Calicut Client Venue",
    branch: "Calicut",
    latitude: "11.2588",
    longitude: "75.7804",
    radius: 100,
    validation: true,
    status: "Inactive",
  },
];

const emptyForm = {
  location: "",
  branch: "",
  latitude: "",
  longitude: "",
  radius: "100",
  validation: true,
};

function GeoFenceConfiguration() {
  const [locations, setLocations] = useState(initialLocations);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const configuration = {
      ...formData,
      radius: Number(formData.radius),
    };

    if (editingId !== null) {
      setLocations((prev) =>
        prev.map((location) =>
          location.id === editingId
            ? {
                ...location,
                ...configuration,
              }
            : location
        )
      );
    } else {
      setLocations((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...configuration,
          status: "Active",
        },
      ]);
    }

    resetForm();
  };

  const handleEdit = (location) => {
    setEditingId(location.id);

    setFormData({
      location: location.location,
      branch: location.branch,
      latitude: location.latitude,
      longitude: location.longitude,
      radius: String(location.radius),
      validation: location.validation,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    setLocations((prev) =>
      prev.filter((location) => location.id !== id)
    );

    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <div className="space-y-6">
      {/* ============================= */}
      {/* Configuration Form */}
      {/* ============================= */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Header */}
        <div className="border-b border-gray-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDF1F3]">
              <MapPin
                size={20}
                className="text-[#C51F32]"
              />
            </div>

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Geo-Fencing Configuration
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Configure work locations and attendance validation radius
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-5"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Location */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Location / Venue
              </label>

              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">
                  Select location
                </option>

                <option value="Kochi Client Venue">
                  Kochi Client Venue
                </option>

                <option value="Trivandrum Client Venue">
                  Trivandrum Client Venue
                </option>

                <option value="Calicut Client Venue">
                  Calicut Client Venue
                </option>
              </select>
            </div>

            {/* Branch */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Branch
              </label>

              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
              >
                <option value="">
                  Select branch
                </option>

                <option value="Kochi">
                  Kochi
                </option>

                <option value="Trivandrum">
                  Trivandrum
                </option>

                <option value="Calicut">
                  Calicut
                </option>
              </select>
            </div>

            {/* Latitude */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Latitude
              </label>

              <div className="relative">
                <Navigation
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="number"
                  step="any"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  placeholder="e.g. 9.9312"
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />
              </div>
            </div>

            {/* Longitude */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Longitude
              </label>

              <div className="relative">
                <Navigation
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="number"
                  step="any"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  placeholder="e.g. 76.2673"
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />
              </div>
            </div>

            {/* Radius */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Allowed Radius
              </label>

              <div className="flex">
                <input
                  type="number"
                  name="radius"
                  min="1"
                  value={formData.radius}
                  onChange={handleChange}
                  placeholder="100"
                  required
                  className="w-full rounded-l-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#C51F32] focus:ring-1 focus:ring-[#C51F32]"
                />

                <span className="flex items-center rounded-r-lg border border-l-0 border-gray-300 bg-gray-50 px-4 text-sm text-gray-500">
                  meters
                </span>
              </div>
            </div>

            {/* Validation */}
            <div className="flex items-end">
              <label className="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
                <input
                  type="checkbox"
                  name="validation"
                  checked={formData.validation}
                  onChange={handleChange}
                  className="h-4 w-4 accent-[#C51F32]"
                />

                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Enable Distance Validation
                  </p>

                  <p className="text-xs text-gray-500">
                    Allow attendance only within the configured radius
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex justify-end gap-3 border-t border-gray-200 pt-5">
            {editingId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#C51F32] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#A91829]"
            >
              <Save size={17} />

              {editingId !== null
                ? "Update Configuration"
                : "Save Configuration"}
            </button>
          </div>
        </form>
      </div>

      {/* ============================= */}
      {/* Configured Locations */}
      {/* ============================= */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck
              size={19}
              className="text-[#C51F32]"
            />

            <div>
              <h2 className="text-base font-semibold text-[#111111]">
                Configured Locations
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Work locations available for GPS attendance
              </p>
            </div>
          </div>

          <span className="text-sm text-gray-500">
            {locations.length} Locations
          </span>
        </div>

        {/* Empty State */}
        {locations.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <MapPin
              size={32}
              className="mx-auto text-gray-300"
            />

            <p className="mt-3 text-sm font-medium text-gray-600">
              No locations configured
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Add a work location using the form above.
            </p>
          </div>
        ) : (
          /* Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Location
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Branch
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Coordinates
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Radius
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Validation
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {locations.map((location) => (
                  <tr
                    key={location.id}
                    className="transition hover:bg-gray-50"
                  >
                    {/* Location */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin
                          size={16}
                          className="text-[#C51F32]"
                        />

                        <span className="text-sm font-medium text-[#111111]">
                          {location.location}
                        </span>
                      </div>
                    </td>

                    {/* Branch */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {location.branch}
                    </td>

                    {/* Coordinates */}
                    <td className="px-5 py-4">
                      <p className="text-xs text-gray-600">
                        {location.latitude}
                      </p>

                      <p className="text-xs text-gray-400">
                        {location.longitude}
                      </p>
                    </td>

                    {/* Radius */}
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {location.radius} m
                    </td>

                    {/* Validation */}
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          location.validation
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {location.validation
                          ? "Enabled"
                          : "Disabled"}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          location.status === "Active"
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {location.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(location)}
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-[#C51F32] hover:bg-[#FDF1F3] hover:text-[#C51F32]"
                          title="Edit"
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(location.id)
                          }
                          className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default GeoFenceConfiguration;