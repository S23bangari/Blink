"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Trash2, Eye, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { fetchQueries, updateQueryStatus, deleteQuery } from "@/lib/api";

export default function QueriesPage() {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, new, contacted, resolved
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Load all queries
  const loadQueries = async () => {
    setLoading(true);
    const result = await fetchQueries(token);
    if (result.ok) {
      setQueries(result.data);
    } else {
      toast.error("Failed to load queries");
    }
    setLoading(false);
  };

  useEffect(() => {
    loadQueries();
  }, []);

  // Filter queries based on status
  const filteredQueries = queries.filter((q) => {
    if (filter === "all") return true;
    return q.status === filter;
  });

  // Handle status update
  const handleStatusUpdate = async (id, newStatus) => {
    const result = await updateQueryStatus(id, newStatus, token);
    if (result.ok) {
      toast.success("Query status updated");
      loadQueries();
      setShowDetails(false);
    } else {
      toast.error("Failed to update query status");
    }
  };

  // Handle delete query
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this query?")) return;

    const result = await deleteQuery(id, token);
    if (result.ok) {
      toast.success("Query deleted");
      loadQueries();
    } else {
      toast.error("Failed to delete query");
    }
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "contacted":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "resolved":
        return "bg-green-100 text-green-700 border-green-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "new":
        return <AlertCircle size={16} />;
      case "contacted":
        return <Clock size={16} />;
      case "resolved":
        return <CheckCircle2 size={16} />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold mb-2">Customer Queries</h1>
        <Link
          href="/admin/dashboard"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Go to Dashboard
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded-lg shadow border-l-4 border-blue-500">
          <p className="text-gray-600 text-sm">Total Queries</p>
          <p className="text-2xl font-bold text-gray-900">{queries.length}</p>
        </div>
      </div>

      {/* Queries Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        {loading ? (
          <p className="p-6 text-center text-gray-500">Loading queries...</p>
        ) : filteredQueries.length === 0 ? (
          <p className="p-6 text-center text-gray-500">No queries found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Trip
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredQueries.map((query) => (
                  <tr
                    key={query._id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{query.name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{query.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{query.trip || "-"}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                          query.status || "new"
                        )}`}
                      >
                        {getStatusIcon(query.status || "new")}
                        {(query.status || "new").charAt(0).toUpperCase() +
                          (query.status || "new").slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">
                        {new Date(query.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setSelectedQuery(query);
                            setShowDetails(true);
                          }}
                          className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded transition"
                          title="View Details"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(query._id)}
                          className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded transition"
                          title="Delete"
                        >
                          <Trash2 size={18} />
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

      {/* Query Details Modal */}
      {showDetails && selectedQuery && (
        <div className="fixed inset-0 bg-white/80 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Query Details
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-semibold text-gray-900">
                  {selectedQuery.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-gray-900">
                  {selectedQuery.email}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-semibold text-gray-900">
                  {selectedQuery.phone || "-"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Trip</p>
                <p className="font-semibold text-gray-900">
                  {selectedQuery.trip || "-"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Message</p>
                <p className="font-semibold text-gray-900 break-words">
                  {selectedQuery.message}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date(selectedQuery.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowDetails(false)}
              className="mt-6 w-full bg-gray-300 hover:bg-gray-400 text-gray-900 font-semibold py-2 rounded transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}