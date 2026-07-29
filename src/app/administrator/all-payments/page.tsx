"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Search,
} from "lucide-react";

interface PaymentRequest {
  id: string;
  user_id: string | null;
  user_name: string;
  user_email: string;
  user_phone: string;
  plan_name: string;
  amount: number;
  payment_method: string | null;
  transaction_id: string | null;
  screenshot_url: string | null;
  payment_status: "pending" | "approved" | "rejected";
  remarks: string | null;
  approved_by: string | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
}

export default function PaymentRequestsPage() {
  const [payments, setPayments] = useState<PaymentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPayment, setSelectedPayment] = useState<PaymentRequest | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchPayments();
  }, []);

  async function fetchPayments() {
    try {
      setLoading(true);
      const response = await fetch("/api/payment-request");
      const result = await response.json();

      if (result.data) {
        setPayments(result.data);
      }
    } catch (error) {
      console.error("Error fetching payments:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(
    id: string,
    status: "approved" | "rejected",
    remarks?: string
  ) {
    if (!confirm(`Are you sure you want to ${status} this payment request?`)) {
      return;
    }

    try {
      setActionLoading(true);
      const response = await fetch("/api/payment-request", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          status,
          remarks: remarks || "Approved by admin",
          approved_by: "admin-user-id", // Replace with actual admin user ID
        }),
      });

      const result = await response.json();

      if (result.data) {
        // Update local state
        setPayments((prev) =>
          prev.map((payment) =>
            payment.id === id
              ? { ...payment, payment_status: status, ...result.data }
              : payment
          )
        );
        alert(`Payment request ${status} successfully!`);
      }
    } catch (error) {
      console.error("Error updating payment:", error);
      alert("Failed to update payment status.");
    } finally {
      setActionLoading(false);
      setIsModalOpen(false);
      setSelectedPayment(null);
    }
  }

  const filteredPayments = payments.filter((payment) => {
    const matchesFilter = filter === "all" || payment.payment_status === filter;
    const matchesSearch =
      payment.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.user_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transaction_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.plan_name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    const config = {
      pending: {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        icon: Clock,
        label: "Pending",
      },
      approved: {
        bg: "bg-green-100",
        text: "text-green-700",
        icon: CheckCircle,
        label: "Approved",
      },
      rejected: {
        bg: "bg-red-100",
        text: "text-red-700",
        icon: XCircle,
        label: "Rejected",
      },
    };
    return config[status as keyof typeof config] || config.pending;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600">Loading payment requests...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-950">
            Payment Requests
          </h1>
          <p className="text-sm text-gray-500">
            Total Requests: <span className="font-semibold">{payments.length}</span>
            {" • "}
            Pending:{" "}
            <span className="font-semibold text-yellow-600">
              {payments.filter((p) => p.payment_status === "pending").length}
            </span>
            {" • "}
            Approved:{" "}
            <span className="font-semibold text-green-600">
              {payments.filter((p) => p.payment_status === "approved").length}
            </span>
          </p>
        </div>
        <button
          onClick={fetchPayments}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {["all", "pending", "approved", "rejected"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${
                filter === status
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or transaction..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-200 pl-10 pr-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                User Details
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Plan & Amount
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Transaction
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Screenshot
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Created
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {filteredPayments.map((payment) => {
              const StatusBadge = getStatusBadge(payment.payment_status);
              const StatusIcon = StatusBadge.icon;

              return (
                <tr
                  key={payment.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-950">
                      {payment.user_name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {payment.user_email}
                    </div>
                    <div className="text-xs text-gray-400">
                      {payment.user_phone}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-950">
                      {payment.plan_name}
                    </div>
                    <div className="text-sm font-semibold text-blue-600">
                      ₹{Number(payment.amount).toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-400">
                      {payment.payment_method || "N/A"}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-mono text-xs">
                      {payment.transaction_id || "-"}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {payment.screenshot_url ? (
                      <a
                        href={payment.screenshot_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"
                      >
                        <Eye size={16} />
                        View
                      </a>
                    ) : (
                      <span className="text-sm text-gray-400">No file</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${StatusBadge.bg} ${StatusBadge.text}`}
                    >
                      <StatusIcon size={14} />
                      {StatusBadge.label}
                    </span>
                    {payment.remarks && (
                      <div className="mt-1 text-xs text-gray-400">
                        Note: {payment.remarks}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    <div>{formatDate(payment.created_at)}</div>
                    {payment.approved_at && (
                      <div className="text-xs text-gray-400">
                        Approved: {formatDate(payment.approved_at)}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {payment.payment_status === "pending" && (
                      <div className="flex flex-col gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedPayment(payment);
                            setIsModalOpen(true);
                          }}
                          className="rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-blue-500 border border-blue-600 cursor-pointer hover:bg-green-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            if (
                              confirm(
                                "Are you sure you want to reject this payment?"
                              )
                            ) {
                              handleStatusUpdate(payment.id, "rejected");
                            }
                          }}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                    {payment.payment_status !== "pending" && (
                      <span className="text-xs text-gray-400">Processed</span>
                    )}
                  </td>
                </tr>
              );
            })}

            {filteredPayments.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-gray-500">
                  <div className="flex flex-col items-center gap-2">
                    <Clock size={40} className="text-gray-300" />
                    <p>No payment requests found</p>
                    <p className="text-sm text-gray-400">
                      Try adjusting your filters or search term
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Approve Modal */}
      {isModalOpen && selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-slate-950">
              Approve Payment Request
            </h3>
            <div className="mt-4 space-y-3">
              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-sm text-gray-600">User</p>
                <p className="font-medium">{selectedPayment.user_name}</p>
                <p className="text-sm text-gray-500">{selectedPayment.user_email}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-sm text-gray-600">Plan & Amount</p>
                <p className="font-medium">{selectedPayment.plan_name}</p>
                <p className="text-sm font-semibold text-blue-600">
                  ₹{Number(selectedPayment.amount).toFixed(2)}
                </p>
              </div>
              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-sm text-gray-600">Transaction ID</p>
                <p className="font-mono text-sm">{selectedPayment.transaction_id}</p>
              </div>
              {selectedPayment.screenshot_url && (
                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-sm text-gray-600">Screenshot</p>
                  <a
                    href={selectedPayment.screenshot_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View Screenshot
                  </a>
                </div>
              )}
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  handleStatusUpdate(selectedPayment.id, "approved");
                }}
                disabled={actionLoading}
                className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-blue-500 border border-blue-600 cursor-pointer hover:bg-green-700 disabled:opacity-70"
              >
                {actionLoading ? "Processing..." : "Approve"}
              </button>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setSelectedPayment(null);
                }}
                className="flex-1 rounded-lg bg-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}