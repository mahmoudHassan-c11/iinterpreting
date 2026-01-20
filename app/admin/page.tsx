"use client";

import { CheckCheck, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

// Define the DayStatus type
interface DayStatus {
  date: string;
  day: string;
  availability: "full" | "partial";
}

export default function Page() {
  // State to store all available days - initialized as empty array
  const [days, setDays] = useState<DayStatus[]>([]);
  // State to track loading status while fetching data
  const [loading, setLoading] = useState(true);
  // State to track any errors
  const [error, setError] = useState<string>("");
  // State to handle form input data for adding/updating a day
  const [formData, setFormData] = useState<DayStatus>({
    date: "",
    day: "",
    availability: "full",
  });

  // Fetch availability data from the server when the component mounts
  useEffect(() => {
    async function fetchAvailability() {
      try {
        const res = await fetch("/api/availability");

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();

        // Check if data is an array
        if (Array.isArray(data)) {
          setDays(data);
        } else if (data && typeof data === "object") {
          // Check if data has a 'days' property that is an array
          if (Array.isArray(data.days)) {
            setDays(data.days);
          } else if (Array.isArray(data.data)) {
            setDays(data.data);
          } else {
            // If it's an object but not an array, wrap it
            setDays([data]);
          }
        } else {
          setDays([]);
        }
      } catch (err) {
        console.error("Failed to fetch availability data:", err);
        setError("Failed to load data");
        setDays([]); // Ensure days is always an array
      } finally {
        setLoading(false);
      }
    }
    fetchAvailability();
  }, []);

  // Handle form submission to add or update a day
  const handleSubmit = async () => {
    // Validate form data
    if (!formData.date || !formData.day) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const res = await fetch("/api/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      console.log("Response after POST:", data); // للتأكد من الاستجابة

      // Update days based on response
      if (Array.isArray(data)) {
        setDays(data);
      } else if (data && typeof data === "object") {
        if (Array.isArray(data.days)) {
          setDays(data.days);
        } else if (Array.isArray(data.data)) {
          setDays(data.data);
        } else {
          // If API returns the single item, add it to existing days
          setDays([...days, formData]);
        }
      }

      // Reset the form
      setFormData({
        date: "",
        day: "",
        availability: "full",
      });

      toast(
        <div className="flex items-center gap-2">
          <p>Day added successfully!</p>
          <CheckCheck className="text-green-500" />
        </div>,
        { duration: 4000 }
      );
    } catch (err) {
      console.error("Failed to add availability data:", err);
      toast("Failed to add day");
    }
  };

  // Handle deleting all availability data
  const handleDeleteAll = async () => {
    const confirmed = confirm(
      "Are you sure you want to delete all availability data?"
    );
    if (confirmed) {
      try {
        const res = await fetch("/api/availability", { method: "DELETE" });
        if (res.ok) {
          setDays([]);
          toast(
            <div className="flex items-center gap-2">
              <p>All data deleted successfully!</p>
              <Trash2 className="text-green-500" />
            </div>,
            { duration: 4000 }
          );
        } else {
          toast("Error occurred while deleting data");
        }
      } catch (err) {
        console.error("Failed to delete data:", err);
        toast("Error occurred while deleting data");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className=" py-10 px-4 bg-green-600">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Admin Dashboard - Availability Management
      </h1>

      {/* Form to add or update a day */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8 max-w-4xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4">Add New Day</h2>
        <div className="space-y-4">
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Date:
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Day Name:
            </label>
            <input
              type="text"
              value={formData.day}
              onChange={(e) =>
                setFormData({ ...formData, day: e.target.value })
              }
              className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="e.g., Wednesday 1 January"
            />
          </div>
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Availability:
            </label>
            <select
              value={formData.availability}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  availability: e.target.value as "full" | "partial",
                })
              }
              className="border border-gray-300 px-4 py-2 rounded-lg w-full focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="full">Full Day</option>
              <option value="partial">Partial Day</option>
            </select>
          </div>
          <button
            onClick={handleSubmit}
            className="cursor-pointer w-full bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            Add Day
          </button>
        </div>
      </div>

      {/* Table to display all availability days */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden mb-8 max-w-4xl mx-auto p-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Day
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                  Availability
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {Array.isArray(days) && days.length > 0 ? (
                days.map((day, index) => (
                  <tr
                    key={index}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {day.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {day.day}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          day.availability === "full"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {day.availability === "full"
                          ? "Full Day"
                          : "Partial Day"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={3}
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    No data available yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-8 max-w-4xl mx-auto p-6">
        <h3 className="text-lg font-semibold mb-3">Statistics</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{days.length}</p>
            <p className="text-sm text-gray-600">Total Days</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {days.filter((d) => d.availability === "full").length}
            </p>
            <p className="text-sm text-gray-600">Full Days</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {days.filter((d) => d.availability === "partial").length}
            </p>
            <p className="text-sm text-gray-600">Partial Days</p>
          </div>
        </div>
      </div>

      {/* Button to delete all days */}
      <div className="flex justify-center">
        <button
          onClick={handleDeleteAll}
          className="cursor-pointer bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          disabled={days.length === 0}
        >
          Delete All Data
        </button>
      </div>
    </div>
  );
}
