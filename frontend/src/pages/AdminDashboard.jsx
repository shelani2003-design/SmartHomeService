
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const defaultCategories = [
  "Electrical",
  "Plumbing",
  "AC Repair",
  "Cleaning",
  "Appliance Repair",
  "Painting",
];

function getData(key, fallback = []) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : fallback;
  } catch {
    return fallback;
  }
}

function AdminDashboard() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("Overview");

  const [customers, setCustomers] = useState(() =>
    getData("adminCustomers")
  );

  const [providers, setProviders] = useState(() =>
    getData("adminProviders")
  );

  const [bookings, setBookings] = useState(() =>
    getData("myBookings")
  );

  const [categories, setCategories] = useState(() =>
    getData("serviceCategories", defaultCategories)
  );

  const [reviews] = useState(() => getData("reviews"));

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const [providerName, setProviderName] = useState("");
  const [providerEmail, setProviderEmail] = useState("");
  const [providerService, setProviderService] = useState("Electrical");

  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    localStorage.setItem("adminCustomers", JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem("adminProviders", JSON.stringify(providers));
  }, [providers]);

  useEffect(() => {
    localStorage.setItem("myBookings", JSON.stringify(bookings));
  }, [bookings]);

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
    { icon: "👥", title: "Manage Customers", description: "View and manage customer records.", section: "Customers" },
    { icon: "🛠️", title: "Manage Providers", description: "View and manage service providers.", section: "Providers" },
    { icon: "✅", title: "Provider Verification", description: "Verify or reject provider accounts.", section: "Verification" },
    { icon: "📂", title: "Service Categories", description: "Add or remove service categories.", section: "Categories" },
    { icon: "📅", title: "Manage Bookings", description: "Monitor customer bookings.", section: "Bookings" },
    { icon: "⭐", title: "Reviews & Ratings", description: "View customer feedback.", section: "Reviews" },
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

  const saveCustomer = (e) => {
    e.preventDefault();

    if (!customerName.trim() || !customerEmail.trim()) {
      alert("Please enter customer name and email.");
      return;
    }

    setCustomers((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: customerName.trim(),
        email: customerEmail.trim(),
      },
    ]);

    setCustomerName("");
    setCustomerEmail("");
    alert("Customer added successfully!");
  };

  const saveProvider = (e) => {
    e.preventDefault();

    if (!providerName.trim() || !providerEmail.trim()) {
      alert("Please enter provider name and email.");
      return;
    }

    setProviders((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: providerName.trim(),
        email: providerEmail.trim(),
        service: providerService,
        status: "Pending",
      },
    ]);

    setProviderName("");
    setProviderEmail("");
    alert("Provider added successfully!");
  };

  const updateProviderStatus = (id, status) => {
    setProviders((previous) =>
      previous.map((provider) =>
        provider.id === id ? { ...provider, status } : provider
      )
    );
  };

  const updateBookingStatus = (id, status) => {
    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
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

  const deleteCustomer = (id) => {
    if (window.confirm("Delete this customer?")) {
      setCustomers((previous) =>
        previous.filter((customer) => customer.id !== id)
      );
    }
  };

  const deleteProvider = (id) => {
    if (window.confirm("Delete this provider?")) {
      setProviders((previous) =>
        previous.filter((provider) => provider.id !== id)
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
          <span className="font-semibold text-slate-600">Administrator</span>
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
        <section className="rounded-3xl bg-slate-900 p-8 text-white md:p-12">
          <p className="text-blue-300">Administration Panel</p>
          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome, Admin! 👋
          </h1>
          <p className="mt-3 text-slate-300">
            Manage and monitor the SmartHomeService platform.
          </p>
        </section>

        <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="text-3xl">{item.icon}</div>
              <p className="mt-4 text-sm text-slate-500">{item.title}</p>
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
              <div>
                <form onSubmit={saveCustomer} className="mb-8 grid gap-3 md:grid-cols-3">
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Customer name"
                    className="rounded-lg border p-3 outline-blue-500"
                    required
                  />
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="Customer email"
                    className="rounded-lg border p-3 outline-blue-500"
                    required
                  />
                  <button type="submit" className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700">
                    + Add Customer
                  </button>
                </form>

                {customers.length === 0 ? (
                  <p className="text-slate-500">No customer records available yet.</p>
                ) : (
                  <div className="space-y-3">
                    {customers.map((customer) => (
                      <div key={customer.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4">
                        <div>
                          <p className="font-bold">{customer.name}</p>
                          <p className="text-sm text-slate-500">{customer.email}</p>
                        </div>
                        <button type="button" onClick={() => deleteCustomer(customer.id)} className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSection === "Providers" && (
              <div>
                <form onSubmit={saveProvider} className="mb-8 grid gap-3 md:grid-cols-2">
                  <input
                    value={providerName}
                    onChange={(e) => setProviderName(e.target.value)}
                    placeholder="Provider name"
                    className="rounded-lg border p-3 outline-blue-500"
                    required
                  />
                  <input
                    type="email"
                    value={providerEmail}
                    onChange={(e) => setProviderEmail(e.target.value)}
                    placeholder="Provider email"
                    className="rounded-lg border p-3 outline-blue-500"
                    required
                  />
                  <select
                    value={providerService}
                    onChange={(e) => setProviderService(e.target.value)}
                    className="rounded-lg border p-3 outline-blue-500"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <button type="submit" className="rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700">
                    + Add Provider
                  </button>
                </form>

                {providers.length === 0 ? (
                  <p className="text-slate-500">No provider records available yet.</p>
                ) : (
                  <div className="space-y-3">
                    {providers.map((provider) => (
                      <div key={provider.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4">
                        <div>
                          <p className="font-bold">{provider.name}</p>
                          <p className="text-sm text-slate-500">{provider.email}</p>
                          <p className="text-sm text-slate-500">{provider.service}</p>
                          <p className="mt-1 text-sm font-semibold">Status: {provider.status}</p>
                        </div>
                        <button type="button" onClick={() => deleteProvider(provider.id)} className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                          Delete
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSection === "Verification" && (
              <div className="space-y-3">
                {providers.length === 0 ? (
                  <p className="text-slate-500">No providers available for verification.</p>
                ) : (
                  providers.map((provider) => (
                    <div key={provider.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4">
                      <div>
                        <p className="font-bold">{provider.name}</p>
                        <p className="text-sm text-slate-500">{provider.email}</p>
                        <p className="text-sm text-slate-500">{provider.service}</p>
                        <p className="mt-1 text-sm font-semibold">Status: {provider.status}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => updateProviderStatus(provider.id, "Verified")} className="rounded-lg bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                          Verify
                        </button>
                        <button type="button" onClick={() => updateProviderStatus(provider.id, "Rejected")} className="rounded-lg bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeSection === "Categories" && (
              <div>
                <form onSubmit={addCategory} className="mb-6 flex flex-wrap gap-3">
                  <input
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Enter new category"
                    className="min-w-0 flex-1 rounded-lg border p-3 outline-blue-500"
                    required
                  />
                  <button type="submit" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
                    + Add Category
                  </button>
                </form>

                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center justify-between rounded-xl border p-4">
                      <p className="font-semibold">{category}</p>
                      <button type="button" onClick={() => deleteCategory(category)} className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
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
                  <p className="text-slate-500">No bookings available yet.</p>
                ) : (
                  bookings.map((booking) => (
                    <div key={booking.id} className="rounded-xl border p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-bold text-slate-900">{booking.service}</h3>
                          <p className="text-sm text-slate-500">{booking.category}</p>
                          <p className="mt-2 text-sm">Provider: {booking.providerName}</p>
                          <p className="text-sm">Date: {booking.bookingDate} | Time: {booking.bookingTime}</p>
                          <p className="text-sm">Address: {booking.address}</p>
                          <p className="text-sm">Phone: {booking.phone}</p>
                        </div>
                        <div>
                          <p className="mb-2 text-sm font-semibold">Current: {booking.status}</p>
                          <select
                            value={booking.status}
                            onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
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
              <div>
                {reviews.length === 0 ? (
                  <p className="text-slate-500">
                    No reviews available yet. Reviews will appear here after the review feature is connected.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {reviews.map((review, index) => (
                      <div key={review.id || index} className="rounded-xl border p-4">
                        <p className="font-bold">{review.customerName || "Customer"}</p>
                        <p className="mt-1 text-yellow-500">
                          {"⭐".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)))}
                        </p>
                        <p className="mt-2 text-sm text-slate-600">
                          {review.comment || review.message || "No comment provided."}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
