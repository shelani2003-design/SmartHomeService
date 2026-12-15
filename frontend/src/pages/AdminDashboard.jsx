
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api";
import BackButton from "../components/BackButton";

const defaultCategories = [
  "Electrical",
  "Plumbing",
  "AC Repair",
  "Cleaning",
  "Appliance Repair",
  "Painting",
];

function getCategories() {
  try {
    const data = JSON.parse(localStorage.getItem("serviceCategories"));
    return Array.isArray(data) ? data : defaultCategories;
  } catch {
    return defaultCategories;
  }
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("Overview");

  const [customers, setCustomers] = useState([]);
  const [providers, setProviders] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [categories, setCategories] = useState(getCategories);

  const [newCategory, setNewCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const [customerData, providerData, bookingData, reviewData] =
        await Promise.all([
          apiRequest("/admin/customers"),
          apiRequest("/admin/providers"),
          apiRequest("/admin/bookings"),
          apiRequest("/reviews"),
        ]);

      setCustomers(customerData);
      setProviders(providerData);
      setBookings(bookingData);
      setReviews(reviewData);
    } catch (err) {
      setError(err.message || "Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    localStorage.setItem("serviceCategories", JSON.stringify(categories));
  }, [categories]);

  const stats = [
    { icon: "👥", title: "Total Customers", count: customers.length },
    { icon: "🛠️", title: "Service Providers", count: providers.length },
    { icon: "📅", title: "Total Bookings", count: bookings.length },
    { icon: "⭐", title: "Reviews", count: reviews.length },
  ];

  const management = [
    {
      icon: "👥",
      title: "Manage Customers",
      description: "View registered customers.",
      section: "Customers",
    },
    {
      icon: "🛠️",
      title: "Manage Providers",
      description: "View registered service providers.",
      section: "Providers",
    },
    {
      icon: "✅",
      title: "Provider Verification",
      description: "Verify or reject provider accounts.",
      section: "Verification",
    },
    {
      icon: "📂",
      title: "Service Categories",
      description: "Add or remove service categories.",
      section: "Categories",
    },
    {
      icon: "📅",
      title: "Manage Bookings",
      description: "Monitor customer bookings.",
      section: "Bookings",
    },
    {
      icon: "⭐",
      title: "Reviews & Ratings",
      description: "View customer feedback.",
      section: "Reviews",
    },
  ];

  const goToSection = (section) => {
    setActiveSection(section);

    setTimeout(() => {
      document.getElementById("admin-management")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const goToOverview = () => {
    setActiveSection("Overview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const verifyProvider = async (id) => {
    try {
      setActionLoading(id);

      await apiRequest(`/admin/providers/${id}/verify`, {
        method: "PUT",
      });

      await loadDashboardData();
      alert("Provider verified successfully!");
    } catch (err) {
      alert(err.message || "Unable to verify provider.");
    } finally {
      setActionLoading(null);
    }
  };

  const rejectProvider = async (id) => {
    if (!window.confirm("Reject and remove this provider?")) return;

    try {
      setActionLoading(id);

      await apiRequest(`/providers/${id}`, {
        method: "DELETE",
      });

      await loadDashboardData();
      alert("Provider removed successfully.");
    } catch (err) {
      alert(err.message || "Unable to remove provider.");
    } finally {
      setActionLoading(null);
    }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      setActionLoading(id);

      await apiRequest(`/admin/bookings/${id}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });

      await loadDashboardData();
      alert("Booking status updated successfully!");
    } catch (err) {
      alert(err.message || "Unable to update booking.");
    } finally {
      setActionLoading(null);
    }
  };

  const addCategory = (e) => {
    e.preventDefault();

    const category = newCategory.trim();

    if (!category) return;

    if (
      categories.some(
        (item) => item.toLowerCase() === category.toLowerCase()
      )
    ) {
      alert("This category already exists.");
      return;
    }

    setCategories((previous) => [...previous, category]);
    setNewCategory("");
    alert("Category added successfully!");
  };

  const deleteCategory = (category) => {
    if (window.confirm(`Delete ${category} category?`)) {
      setCategories((previous) =>
        previous.filter((item) => item !== category)
      );
    }
  };

  const titles = {
    Overview: "Dashboard Overview",
    Customers: "Manage Customers",
    Providers: "Manage Service Providers",
    Verification: "Provider Verification",
    Categories: "Service Categories",
    Bookings: "Manage Bookings",
    Reviews: "Reviews & Ratings",
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-8">
        <Link to="/" className="text-2xl font-extrabold text-blue-700">
          Smart<span className="text-slate-800">Home.</span>
        </Link>

        <div className="flex items-center gap-4">
          <span className="font-semibold text-slate-600">
            Administrator
          </span>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-5 py-8 md:px-6">
        <BackButton />

        <section className="rounded-3xl bg-slate-900 p-8 text-white md:p-12">
          <p className="text-blue-300">Administration Panel</p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome, Admin! 👋
          </h1>

          <p className="mt-3 text-slate-300">
            Manage and monitor the SmartHomeService platform.
          </p>
        </section>

        {loading ? (
          <p className="mt-8 text-center text-slate-600">
            Loading dashboard data...
          </p>
        ) : error ? (
          <div className="mt-8 rounded-xl bg-red-50 p-5 text-red-700">
            <p>{error}</p>

            <button
              onClick={loadDashboardData}
              className="mt-3 font-semibold underline"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="text-3xl">{item.icon}</div>

                  <p className="mt-4 text-sm text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="mt-1 text-3xl font-bold text-slate-900">
                    {item.count}
                  </h2>
                </div>
              ))}
            </section>

            <section className="mt-10">
              <h2 className="text-2xl font-bold text-slate-900">
                System Management
              </h2>

              <p className="mt-1 text-slate-500">
                Select an area to manage your platform.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {management.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="text-4xl">{item.icon}</div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {item.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => goToSection(item.section)}
                      className="mt-5 font-semibold text-blue-600 hover:text-blue-800"
                    >
                      Manage →
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="admin-management"
              className="mt-10 scroll-mt-6 rounded-2xl bg-white p-6 shadow-sm md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-blue-600">
                    ADMIN MANAGEMENT
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-slate-900">
                    {titles[activeSection]}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={goToOverview}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100"
                >
                  ← Back to Overview
                </button>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-6">
                {activeSection === "Overview" && (
                  <div>
                    <p className="text-slate-500">
                      Choose a management section above to get started.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      {management.map((item) => (
                        <button
                          key={item.section}
                          type="button"
                          onClick={() => goToSection(item.section)}
                          className="rounded-lg bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeSection === "Customers" && (
                  <div className="space-y-3">
                    {customers.length === 0 ? (
                      <p className="text-slate-500">
                        No registered customers yet.
                      </p>
                    ) : (
                      customers.map((customer) => (
                        <div
                          key={customer.id}
                          className="rounded-xl border p-4"
                        >
                          <p className="font-bold">
                            {customer.fullName}
                          </p>

                          <p className="text-sm text-slate-500">
                            {customer.email}
                          </p>

                          <p className="text-sm text-slate-500">
                            Phone: {customer.phone}
                          </p>

                          <p className="text-sm text-slate-500">
                            Address: {customer.address}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeSection === "Providers" && (
                  <div className="space-y-3">
                    {providers.length === 0 ? (
                      <p className="text-slate-500">
                        No registered providers yet.
                      </p>
                    ) : (
                      providers.map((provider) => (
                        <div
                          key={provider.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
                        >
                          <div>
                            <p className="font-bold">
                              {provider.fullName}
                            </p>

                            <p className="text-sm text-slate-500">
                              {provider.email}
                            </p>

                            <p className="text-sm text-slate-500">
                              {provider.serviceCategory}
                            </p>

                            <p className="text-sm text-slate-500">
                              Phone: {provider.phone}
                            </p>

                            <p className="text-sm text-slate-500">
                              Experience: {provider.experience} years
                            </p>

                            <p className="text-sm text-slate-500">
                              Address: {provider.address}
                            </p>

                            <p className="mt-1 text-sm font-semibold">
                              Status: {provider.verified ? "Verified" : "Pending"}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeSection === "Verification" && (
                  <div className="space-y-3">
                    {providers.length === 0 ? (
                      <p className="text-slate-500">
                        No providers available for verification.
                      </p>
                    ) : (
                      providers.map((provider) => (
                        <div
                          key={provider.id}
                          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
                        >
                          <div>
                            <p className="font-bold">
                              {provider.fullName}
                            </p>

                            <p className="text-sm text-slate-500">
                              {provider.email}
                            </p>

                            <p className="text-sm text-slate-500">
                              {provider.serviceCategory}
                            </p>

                            <p className="text-sm text-slate-500">
                              {provider.experience} years experience
                            </p>

                            <p className="mt-1 text-sm font-semibold">
                              Status: {provider.verified ? "Verified" : "Pending"}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {!provider.verified && (
                              <button
                                type="button"
                                disabled={actionLoading === provider.id}
                                onClick={() => verifyProvider(provider.id)}
                                className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 disabled:opacity-50"
                              >
                                {actionLoading === provider.id
                                  ? "Please wait..."
                                  : "Verify"}
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={actionLoading === provider.id}
                              onClick={() => rejectProvider(provider.id)}
                              className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700 disabled:opacity-50"
                            >
                              Reject & Remove
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeSection === "Categories" && (
                  <div>
                    <form
                      onSubmit={addCategory}
                      className="mb-6 flex flex-wrap gap-3"
                    >
                      <input
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        placeholder="Enter new category"
                        className="min-w-0 flex-1 rounded-lg border p-3 outline-blue-500"
                        required
                      />

                      <button
                        type="submit"
                        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                      >
                        + Add Category
                      </button>
                    </form>

                    <div className="space-y-3">
                      {categories.map((category) => (
                        <div
                          key={category}
                          className="flex items-center justify-between rounded-xl border p-4"
                        >
                          <p className="font-semibold">{category}</p>

                          <button
                            type="button"
                            onClick={() => deleteCategory(category)}
                            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeSection === "Bookings" && (
                  <div className="space-y-4">
                    {bookings.length === 0 ? (
                      <p className="text-slate-500">
                        No bookings available yet.
                      </p>
                    ) : (
                      bookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="rounded-xl border p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <h3 className="font-bold text-slate-900">
                                {booking.serviceName}
                              </h3>

                              <p className="text-sm text-slate-500">
                                {booking.serviceCategory}
                              </p>

                              <p className="mt-2 text-sm">
                                Customer: {booking.customerName}
                              </p>

                              <p className="text-sm">
                                Provider: {booking.providerName}
                              </p>

                              <p className="text-sm">
                                Date: {booking.bookingDate} | Time: {booking.bookingTime}
                              </p>

                              <p className="text-sm">
                                Address: {booking.address}
                              </p>

                              <p className="text-sm">
                                Description: {booking.description}
                              </p>
                            </div>

                            <div>
                              <p className="mb-2 text-sm font-semibold">
                                Current: {booking.status}
                              </p>

                              <select
                                value={booking.status}
                                disabled={actionLoading === booking.id}
                                onChange={(e) =>
                                  updateBookingStatus(
                                    booking.id,
                                    e.target.value
                                  )
                                }
                                className="rounded-lg border p-2"
                              >
                                <option>Pending</option>
                                <option>Accepted</option>
                                <option>Rejected</option>
                                <option>Completed</option>
                                <option>Cancelled</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeSection === "Reviews" && (
                  <div className="space-y-3">
                    {reviews.length === 0 ? (
                      <p className="text-slate-500">
                        No reviews available yet.
                      </p>
                    ) : (
                      reviews.map((review) => (
                        <div
                          key={review.id}
                          className="rounded-xl border p-4"
                        >
                          <p className="font-bold">
                            {review.customerName || "Customer"}
                          </p>

                          <p className="mt-1 text-yellow-500">
                            {"⭐".repeat(
                              Math.max(
                                0,
                                Math.min(5, Number(review.rating) || 0)
                              )
                            )}
                          </p>

                          <p className="mt-2 text-sm text-slate-600">
                            {review.comment || "No comment provided."}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            Provider: {review.providerName}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
