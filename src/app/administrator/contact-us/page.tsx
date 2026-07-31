// app/admin/contacts/page.tsx
"use client";

import { useEffect, useState } from "react";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    fetchContacts();
  }, [statusFilter, currentPage]);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const url = `/api/contact?limit=${itemsPerPage}&offset=${(currentPage - 1) * itemsPerPage}${
        statusFilter !== "all" ? `&status=${statusFilter}` : ""
      }`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        setContacts(data.data || []);
        setTotalCount(data.pagination?.total || 0);
        setError("");
      } else {
        setError(data.message || "Failed to fetch contacts");
        setContacts([]);
        setTotalCount(0);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch contacts. Please try again.");
      setContacts([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const response = await fetch("/api/contact", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });

      const data = await response.json();

      if (data.success) {
        // Refresh the list
        await fetchContacts();
      } else {
        alert(data.message || "Failed to update status");
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update status. Please try again.");
    }
  };

  const deleteContact = async (id: string) => {
    if (!confirm("Are you sure you want to delete this contact message?")) {
      return;
    }

    try {
      const response = await fetch(`/api/contact?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (data.success) {
        await fetchContacts();
      } else {
        alert(data.message || "Failed to delete contact");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete contact. Please try again.");
    }
  };

  const filteredContacts = contacts.filter((contact) => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(search) ||
      contact.email.toLowerCase().includes(search) ||
      contact.message.toLowerCase().includes(search) ||
      contact.subject.toLowerCase().includes(search) ||
      contact.phone?.toLowerCase().includes(search)
    );
  });

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const getStatusColor = (status: string) => {
    const colors = {
      new: "bg-blue-100 text-blue-800",
      read: "bg-yellow-100 text-yellow-800",
      replied: "bg-green-100 text-green-800",
      archived: "bg-gray-100 text-gray-800",
    };
    return colors[status as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const getStatusBadge = (status: string) => {
    const labels = {
      new: "🆕 New",
      read: "📖 Read",
      replied: "✅ Replied",
      archived: "📦 Archived",
    };
    return labels[status as keyof typeof labels] || status;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <div className="mt-4 text-lg text-gray-600">Loading contacts...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">📬 Contact Messages</h1>
        <div className="text-sm text-gray-500 mt-2 sm:mt-0">
          Total: {totalCount} messages
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <input
            type="text"
            placeholder="🔍 Search by name, email, subject, or message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="all">📊 All Status</option>
            <option value="new">🆕 New</option>
            <option value="read">📖 Read</option>
            <option value="replied">✅ Replied</option>
            <option value="archived">📦 Archived</option>
          </select>
          <button
            onClick={fetchContacts}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
          ⚠️ {error}
        </div>
      )}

      {/* Contacts Grid */}
      {filteredContacts.length > 0 ? (
        <>
          <div className="grid gap-4">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h2 className="font-semibold text-lg text-gray-900">
                        {contact.name}
                      </h2>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(contact.status)}`}>
                        {getStatusBadge(contact.status)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-sm">
                      <p className="text-gray-600">
                        <span className="font-medium">📧 Email:</span> {contact.email}
                      </p>
                      {contact.phone && (
                        <p className="text-gray-600">
                          <span className="font-medium">📱 Phone:</span> {contact.phone}
                        </p>
                      )}
                      <p className="text-gray-600 col-span-full">
                        <span className="font-medium">📌 Subject:</span> {contact.subject}
                      </p>
                    </div>
                    
                    <div className="mt-3">
                      <p className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-3 rounded-lg border border-gray-100">
                        {contact.message}
                      </p>
                    </div>
                    
                    <div className="mt-2 text-xs text-gray-400">
                      🕐 Received: {new Date(contact.created_at).toLocaleString()}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 md:flex-col">
                    <select
                      value={contact.status}
                      onChange={(e) => updateStatus(contact.id, e.target.value)}
                      className="text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="new">🆕 New</option>
                      <option value="read">📖 Read</option>
                      <option value="replied">✅ Replied</option>
                      <option value="archived">📦 Archived</option>
                    </select>
                    <button
                      onClick={() => deleteContact(contact.id)}
                      className="text-sm text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
              <div className="text-sm text-gray-600">
                Showing {((currentPage - 1) * itemsPerPage) + 1} to{" "}
                {Math.min(currentPage * itemsPerPage, totalCount)} of {totalCount} messages
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  ⬅️ Previous
                </button>
                <span className="px-4 py-2">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                >
                  Next ➡️
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No messages found</h3>
          <p className="text-gray-500">
            {searchTerm 
              ? "No contacts match your search criteria." 
              : statusFilter !== "all" 
              ? `No ${statusFilter} contacts found.` 
              : "No contact messages available yet."}
          </p>
        </div>
      )}
    </div>
  );
}