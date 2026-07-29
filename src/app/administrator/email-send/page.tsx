"use client";

import { useState, useEffect } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  full_name: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const UserMessagingPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(false);
  const [filterRole, setFilterRole] = useState("all");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [manualEmail, setManualEmail] = useState("");
  const [manualName, setManualName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{
    success?: boolean;
    message?: string;
  }>({});
  console.log("user data",users);

  // Fetch users with pagination and filtering
  const fetchUsers = async (page = 1, role = filterRole) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "10",
      });
      if (role && role !== "all") {
        params.append("role", role);
      }

      const response = await fetch(`/api/user?${params.toString()}`);
      const result = await response.json();

      if (result.success) {
        setUsers(result.data);
        setPagination(result.pagination);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle selecting a user from the table
  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    setManualEmail(""); // Clear manual email when user is selected
    setManualName("");
  };

  // Handle manual email input
  const handleManualEmailChange = (email: string) => {
    setManualEmail(email);
    setSelectedUser(null); // Clear selected user when manually entering email
  };

  // Handle manual name input
  const handleManualNameChange = (name: string) => {
    setManualName(name);
  };

  // Handle sending email
  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get recipient details
    const recipientEmail = selectedUser?.email || manualEmail;
    const recipientName = selectedUser?.name || manualName || "User";

    // Validation
    if (!recipientEmail) {
      setEmailStatus({
        success: false,
        message: "Please select a user or enter an email address",
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recipientEmail)) {
      setEmailStatus({
        success: false,
        message: "Please enter a valid email address",
      });
      return;
    }

    if (!subject.trim() || !message.trim()) {
      setEmailStatus({
        success: false,
        message: "Please fill in both subject and message",
      });
      return;
    }

    setSending(true);
    setEmailStatus({});

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: recipientName,
          email: recipientEmail,
          subject: subject,
          message: message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setEmailStatus({
          success: true,
          message: `Email sent successfully to ${recipientEmail}`,
        });
        // Clear form after successful send
        setSubject("");
        setMessage("");
        setSelectedUser(null);
        setManualEmail("");
        setManualName("");
      } else {
        setEmailStatus({
          success: false,
          message: result.message || "Failed to send email",
        });
      }
    } catch (error) {
      setEmailStatus({
        success: false,
        message: "An error occurred while sending the email",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <h1 className="text-2xl font-bold mb-6">User Messaging</h1>

      {/* Filter Controls */}
      <div className="mb-4 flex gap-4 items-center">
        <label className="font-medium">Filter by Role:</label>
        <select
          value={filterRole}
          onChange={(e) => {
            setFilterRole(e.target.value);
            fetchUsers(1, e.target.value);
          }}
          className="px-3 py-2 border rounded-lg"
        >
          <option value="all">All</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="editor">Editor</option>
        </select>
        <span className="text-sm text-gray-500 ml-4">
          {selectedUser ? "✅ User selected from table" : "Select a user below or enter email manually"}
        </span>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto shadow-md rounded-lg mb-6">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Select
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                Role
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan={4} className="text-center py-4">
                  Loading...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-4">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr
                  key={user.id}
                  className={`cursor-pointer hover:bg-gray-50 ${
                    selectedUser?.id === user.id ? "bg-blue-50" : ""
                  }`}
                  onClick={() => handleSelectUser(user)}
                >
                  <td className="px-6 py-4">
                    <input
                      type="radio"
                      name="selectedUser"
                      checked={selectedUser?.id === user.id}
                      onChange={() => handleSelectUser(user)}
                      className="w-4 h-4 text-blue-600"
                    />
                  </td>
                  <td className="px-6 py-4">{user.full_name}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-200">
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-between items-center mt-4 mb-6">
          <span className="text-sm text-gray-600">
            Showing {users.length} of {pagination.total} users
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => fetchUsers(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-3 py-1">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            <button
              onClick={() => fetchUsers(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Selected/Manual Recipient Display */}
      {(selectedUser || manualEmail) && (
        <div className={`p-4 rounded-lg mb-6 ${selectedUser ? 'bg-blue-50' : 'bg-green-50'}`}>
          <p className="font-medium">
            {selectedUser ? 'Selected User:' : 'Manual Email Recipient:'}
          </p>
          <p>
            {selectedUser 
              ? `${selectedUser.full_name} - ${selectedUser.email}`
              : manualEmail
            }
          </p>
          {selectedUser && (
           <button
  type="button"
  onClick={() => setSelectedUser(null)}
  className="mt-2 inline-flex items-center rounded-lg border border-red-600 px-4 py-2 text-sm font-medium text-red-600 transition-colors duration-200 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 cursor-pointer"
>
  Clear Selection
</button>
          )}
        </div>
      )}

      {/* Email Form */}
      <form onSubmit={handleSendEmail} className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Send Message</h2>

        {/* Manual Email Input */}
        <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Manual Email Address <span className="text-gray-400 text-xs">(optional)</span>
            </label>
            <input
              type="email"
              value={manualEmail}
              onChange={(e) => handleManualEmailChange(e.target.value)}
              placeholder="Enter email manually..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={!!selectedUser || sending}
            />
            {manualEmail && !selectedUser && (
              <p className="text-xs text-green-600 mt-1">
                ⚡ Manual email mode active
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Recipient Name <span className="text-gray-400 text-xs">(optional)</span>
            </label>
            <input
              type="text"
              value={manualName}
              onChange={(e) => handleManualNameChange(e.target.value)}
              placeholder="Enter recipient name..."
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={!!selectedUser || sending}
            />
          </div>
        </div>

        <div className="border-t border-gray-200 my-4"></div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Enter email subject"
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={sending}
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message here..."
            rows={5}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={sending}
          />
        </div>

        <button
          type="submit"
          disabled={sending || !subject.trim() || !message.trim() || (!selectedUser && !manualEmail)}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {sending ? "Sending..." : "Send Email"}
        </button>

        {/* Status Message */}
        {emailStatus.message && (
          <div
            className={`mt-4 p-3 rounded-lg ${
              emailStatus.success
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {emailStatus.message}
          </div>
        )}
      </form>
    </div>
  );
};

export default UserMessagingPage;