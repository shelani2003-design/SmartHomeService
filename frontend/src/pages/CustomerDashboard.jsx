
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";

function CustomerDashboard() {
  const navigate = useNavigate();

  const categories = [
    { icon: "⚡", name: "Electrical", description: "Electrical repairs & installations" },
    { icon: "🚰", name: "Plumbing", description: "Water and pipe repairs" },
    { icon: "❄️", name: "AC Repair", description: "AC servicing and repairs" },
    { icon: "🧹", name: "Cleaning", description: "Home and office cleaning" },
    { icon: "🔧", name: "Appliance Repair", description: "Repair home appliances" },
    { icon: "🎨", name: "Painting", description: "Interior and exterior painting" },
  ];

  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  // Load customer profile
  const [profile, setProfile] = useState(() => {
    const savedProfile = JSON.parse(
      localStorage.getItem("customerProfile") || "{}"
    );

    return {
      name: "",
      email: "",
      phone: "",
      address: "",
      profileImage: "",
      ...savedProfile,
    };
  });

  const [bookings] = useState(() => {
    return JSON.parse(localStorage.getItem("myBookings") || "[]");
  });

  const [notifications] = useState(() => {
    return JSON.parse(localStorage.getItem("notifications") || "[]");
  });

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  // Search categories
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();

    if (filteredCategories.length === 1) {
      navigate(
        `/services/${encodeURIComponent(filteredCategories[0].name)}`
      );
    } else if (filteredCategories.length === 0) {
      alert("No matching service category found.");
    }
  };

  // Update profile details
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Upload profile picture
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Please select an image smaller than 1MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfile((previous) => ({
        ...previous,
        profileImage: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  // Remove profile picture
  const removeProfileImage = () => {
    setProfile((previous) => ({
      ...previous,
      profileImage: "",
    }));
  };

  // Save profile
  const handleProfileSave = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem(
        "customerProfile",
        JSON.stringify(profile)
      );

      alert("Profile details saved successfully!");
      setShowProfile(false);
    } catch (error) {
      alert("Unable to save profile. Please try a smaller image.");
    }
  };

  // Logout
  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navigation */}
      <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 shadow-sm md:px-8">

        <Link to="/" className="text-2xl font-extrabold text-blue-700">
          Smart<span className="text-slate-800">Home.</span>
        </Link>

        <div className="flex flex-wrap items-center gap-4">

          <Link
            to="/my-bookings"
            className="font-semibold text-slate-600 hover:text-blue-600"
          >
            My Bookings
          </Link>

          {/* Notifications */}
          <Link
            to="/notifications"
            className="relative rounded-lg bg-blue-50 px-4 py-2 font-semibold text-blue-700 hover:bg-blue-100"
          >
            🔔 Notifications

            {unreadCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
                {unreadCount}
              </span>
            )}
          </Link>

          <span className="flex items-center gap-2 text-slate-600">
            {profile.profileImage && (
              <img
                src={profile.profileImage}
                alt="Customer"
                className="h-8 w-8 rounded-full object-cover"
              />
            )}
            Customer
          </span>

          <button
            onClick={handleLogout}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100"
          >
            Logout
          </button>

        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">

        <BackButton />

        {/* Welcome Section */}
        <section className="rounded-3xl bg-blue-700 p-8 text-white md:p-12">

          <p className="text-blue-100">Customer Dashboard</p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Welcome Back! 👋
          </h1>

          <p className="mt-3 text-blue-100">
            What service do you need today?
          </p>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mt-7 flex max-w-2xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for a service..."
              className="flex-1 rounded-xl px-5 py-4 text-slate-800 outline-none"
            />

            <button
              type="submit"
              className="rounded-xl bg-white px-8 py-4 font-bold text-blue-700 hover:bg-blue-50"
            >
              Search
            </button>
          </form>

        </section>

        {/* Service Categories */}
        <section className="mt-10">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Service Categories
            </h2>

            <p className="mt-1 text-slate-500">
              Choose a service for your home
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {filteredCategories.length > 0 ? (
              filteredCategories.map((category) => (
                <div
                  key={category.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="text-4xl">
                    {category.icon}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {category.description}
                  </p>

                  <Link
                    to={`/services/${encodeURIComponent(category.name)}`}
                    className="mt-5 inline-block font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Explore Services →
                  </Link>

                </div>
              ))
            ) : (
              <p className="col-span-full rounded-xl bg-white p-8 text-center text-slate-500">
                No matching categories found. Try another search.
              </p>
            )}

          </div>
        </section>

        {/* My Bookings and My Profile */}
        <section className="mt-10 grid gap-6 md:grid-cols-2">

          {/* My Bookings */}
          <div className="rounded-2xl bg-white p-7 shadow-sm">

            <h2 className="text-xl font-bold text-slate-900">
              My Bookings
            </h2>

            <p className="mt-2 text-slate-500">
              You have {bookings.length} booking(s).
            </p>

            <div className="mt-4 space-y-3">

              {bookings.length === 0 ? (
                <p className="text-sm text-slate-500">
                  You have no bookings yet.
                </p>
              ) : (
                bookings.slice(-3).reverse().map((booking) => (
                  <div
                    key={booking.id}
                    className="rounded-lg bg-slate-50 p-3"
                  >

                    <p className="font-semibold text-slate-800">
                      {booking.service}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Provider: {booking.providerName}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-blue-600">
                      Status: {booking.status}
                    </p>

                  </div>
                ))
              )}

            </div>

            <Link
              to="/my-bookings"
              className="mt-5 inline-block font-semibold text-blue-600 hover:text-blue-800"
            >
              View All Bookings →
            </Link>

          </div>

          {/* My Profile */}
          <div className="rounded-2xl bg-white p-7 shadow-sm">

            <h2 className="text-xl font-bold text-slate-900">
              My Profile
            </h2>

            <p className="mt-2 text-slate-500">
              Manage your personal information.
            </p>

            {/* Profile Preview */}
            <div className="mt-5 flex items-center gap-4">

              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt="Customer Profile"
                  className="h-16 w-16 rounded-full border-2 border-blue-100 object-cover"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                  👤
                </div>
              )}

              <div>
                <p className="font-bold text-slate-800">
                  {profile.name || "Customer"}
                </p>

                <p className="text-sm text-slate-500">
                  {profile.email || "Add your email address"}
                </p>
              </div>

            </div>

            <button
              onClick={() => setShowProfile(!showProfile)}
              className="mt-5 font-semibold text-blue-600 hover:text-blue-800"
            >
              {showProfile ? "Close Profile ↑" : "View Profile →"}
            </button>

            {/* Profile Form */}
            {showProfile && (
              <form
                onSubmit={handleProfileSave}
                className="mt-6 space-y-5"
              >

                {/* Profile Picture Upload */}
                <div className="flex flex-col items-center rounded-xl bg-slate-50 p-5">

                  <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-blue-100 bg-white">

                    {profile.profileImage ? (
                      <img
                        src={profile.profileImage}
                        alt="Customer Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-5xl">👤</span>
                    )}

                  </div>

                  <h3 className="mt-3 font-bold text-slate-800">
                    Profile Picture
                  </h3>

                  <label className="mt-3 cursor-pointer rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700">

                    Upload Photo

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />

                  </label>

                  {profile.profileImage && (
                    <button
                      type="button"
                      onClick={removeProfileImage}
                      className="mt-3 text-sm font-semibold text-red-600 hover:underline"
                    >
                      Remove Photo
                    </button>
                  )}

                  <p className="mt-2 text-xs text-slate-500">
                    Maximum image size: 1MB
                  </p>

                </div>

                {/* Full Name */}
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    required
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    required
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="mb-1 block text-sm font-semibold text-slate-700">
                    Address
                  </label>

                  <textarea
                    name="address"
                    value={profile.address}
                    onChange={handleProfileChange}
                    placeholder="Enter your home address"
                    rows="3"
                    className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-500"
                  />
                </div>

                {/* Save Profile */}
                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
                >
                  Save Profile
                </button>

                <button
                  type="button"
                  onClick={() => setShowProfile(false)}
                  className="w-full rounded-lg bg-slate-200 py-3 font-semibold text-slate-700 hover:bg-slate-300"
                >
                  Cancel
                </button>

              </form>
            )}

          </div>

        </section>

      </main>
    </div>
  );
}

export default CustomerDashboard;
