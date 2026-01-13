// src/app/waitlist/page.jsx
"use client";

import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";
import { toast, Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function AdminWaitlistPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [showLogin, setShowLogin] = useState(true);
  const [waitlistData, setWaitlistData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    subscribed: 0,
  });

  // Initialize Supabase with environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

  // Create Supabase client
  const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "");

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem("admin_authenticated");
      const authTimestamp = localStorage.getItem("admin_auth_timestamp");

      if (authStatus === "true" && authTimestamp) {
        const hoursElapsed =
          (Date.now() - parseInt(authTimestamp)) / (1000 * 60 * 60);
        if (hoursElapsed < 24) {
          setIsAuthenticated(true);
          setShowLogin(false);
          fetchWaitlistData();
        } else {
          // Session expired
          localStorage.removeItem("admin_authenticated");
          localStorage.removeItem("admin_auth_timestamp");
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  // Fetch waitlist data
  const fetchWaitlistData = async () => {
    try {
      console.log("Fetching waitlist data...");

      const { data, error } = await supabase
        .from("waitlist_emails")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase error:", error);
        throw error;
      }

      console.log("Data fetched:", data?.length || 0, "entries");
      setWaitlistData(data || []);

      // Calculate stats
      const today = new Date().toDateString();
      const todayCount =
        data?.filter(
          (user) => new Date(user.created_at).toDateString() === today
        ).length || 0;

      setStats({
        total: data?.length || 0,
        today: todayCount,
        subscribed: data?.filter((user) => user.subscribed).length || 0,
      });

      toast.success("Data refreshed!");
    } catch (error) {
      console.error("Error fetching waitlist:", error);
      toast.error("Failed to load waitlist data");
    }
  };

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();

    if (!adminPassword) {
      toast.error("Admin password not configured");
      return;
    }

    if (password === adminPassword) {
      localStorage.setItem("admin_authenticated", "true");
      localStorage.setItem("admin_auth_timestamp", Date.now().toString());
      setIsAuthenticated(true);
      setShowLogin(false);
      fetchWaitlistData();
      toast.success("Login successful!");
      setPassword("");
    } else {
      toast.error("Invalid password");
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem("admin_authenticated");
    localStorage.removeItem("admin_auth_timestamp");
    setIsAuthenticated(false);
    setShowLogin(true);
    setPassword("");
    toast.success("Logged out successfully");
  };

  // Toggle subscription
  const toggleSubscription = async (userId, currentStatus) => {
    try {
      const { error } = await supabase
        .from("waitlist_emails")
        .update({ subscribed: !currentStatus })
        .eq("id", userId);

      if (error) throw error;

      // Update local state
      setWaitlistData(
        waitlistData.map((user) =>
          user.id === userId ? { ...user, subscribed: !currentStatus } : user
        )
      );

      // Update stats
      setStats((prev) => ({
        ...prev,
        subscribed: !currentStatus ? prev.subscribed + 1 : prev.subscribed - 1,
      }));

      toast.success(`Subscription ${!currentStatus ? "enabled" : "disabled"}!`);
    } catch (error) {
      console.error("Error toggling subscription:", error);
      toast.error("Failed to update subscription");
    }
  };

  // Delete user from waitlist
  const deleteUser = async (userId, userEmail) => {
    if (!confirm(`Are you sure you want to delete ${userEmail}?`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from("waitlist_emails")
        .delete()
        .eq("id", userId);

      if (error) throw error;

      // Update local state
      setWaitlistData(waitlistData.filter((user) => user.id !== userId));

      // Update stats
      setStats((prev) => ({
        ...prev,
        total: prev.total - 1,
        subscribed: waitlistData.find((u) => u.id === userId)?.subscribed
          ? prev.subscribed - 1
          : prev.subscribed,
      }));

      toast.success("User deleted successfully!");
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Failed to delete user");
    }
  };

  // Filter users based on search
  const filteredUsers = waitlistData.filter((user) =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Login Form
  if (showLogin) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <Toaster position="top-right" />
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Admin Access
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Enter the admin password to continue
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter admin password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              Enter Admin Dashboard
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => router.push("/")}
              className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Dashboard
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Toaster position="top-right" />

      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Waitlist Admin
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={fetchWaitlistData}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                Refresh Data
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Subscribers
              </h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                {stats.total}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Today's Signups
              </h3>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-2">
                {stats.today}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Active Subscribers
              </h3>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
                {stats.subscribed}
              </p>
            </div>
          </div>

          {/* Search and Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            {/* Search Bar */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div className="w-full md:w-1/3">
                  <input
                    type="text"
                    placeholder="Search by email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {filteredUsers.length} of {waitlistData.length} subscribers
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Joined Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Source
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {user.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          onClick={() =>
                            toggleSubscription(user.id, user.subscribed)
                          }
                          className={`px-3 py-1 rounded text-xs font-medium ${
                            user.subscribed
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 hover:bg-green-200 dark:hover:bg-green-800"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 hover:bg-red-200 dark:hover:bg-red-800"
                          }`}
                        >
                          {user.subscribed ? "Subscribed" : "Unsubscribed"}
                        </button>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(user.created_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {user.user_data?.source || "website"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(user.email);
                              toast.success("Email copied to clipboard!");
                            }}
                            className="px-3 py-1 bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:hover:bg-blue-800 rounded text-xs"
                            title="Copy email"
                          >
                            Copy
                          </button>
                          <button
                            onClick={() => deleteUser(user.id, user.email)}
                            className="px-3 py-1 bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900 dark:text-red-200 dark:hover:bg-red-800 rounded text-xs"
                            title="Delete user"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  {searchTerm
                    ? "No subscribers found matching your search"
                    : "No waitlist subscribers yet"}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  Showing{" "}
                  <span className="font-medium">{filteredUsers.length}</span> of{" "}
                  <span className="font-medium">{waitlistData.length}</span>{" "}
                  subscribers
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Last updated: {new Date().toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
