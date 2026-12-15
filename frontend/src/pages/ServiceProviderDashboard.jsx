
import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";
import BackButton from "../components/BackButton";

function ServiceProviderDashboard() {
  const [bookings, setBookings] = useState([]);

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("providerProfile") ||
          JSON.stringify({
            name: "Service Provider",
            email: "",
            phone: "",
            category: "Electrical",
            experience: "",
            address: "",
            profileImage: "",
          })
      );
    } catch {
      return {
        name: "Service Provider",
        email: "",
        phone: "",
        category: "Electrical",
        experience: "",
        address: "",
        profileImage: "",
      };
    }
  });

  const [showProfile, setShowProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, [profile.name]);

  const loadBookings = async () => {
    try {
      setLoading(true);

      const allBookings = await apiRequest("/bookings");

      const providerBookings = allBookings
        .filter(
          (booking) =>
            booking.providerName?.trim().toLowerCase() ===
            profile.name?.trim().toLowerCase()
        )
        .map((booking) => {
          const description = booking.description || "";

          const phoneMatch = description.match(
            /Contact Number:\s*(\d+)/
          );

          const notesMatch = description.match(
            /Additional Notes:\s*(.*)/
          );

          return {
            ...booking,
            category: booking.serviceCategory,
            service: booking.serviceName,
            phone: phoneMatch ? phoneMatch[1] : "",
            notes:
              notesMatch && notesMatch[1] !== "None"
                ? notesMatch[1]
                : "",
          };
        });

      setBookings(providerBookings);
    } catch (error) {
      alert(error.message || "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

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

  const removeProfileImage = () => {
    setProfile((previous) => ({
      ...previous,
      profileImage: "",
    }));
  };

  const saveProfile = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem("providerProfile", JSON.stringify(profile));
      setProfileMessage("Profile updated successfully!");
      setShowProfile(false);
    } catch {
      alert("Unable to save profile. Please try a smaller image.");
    }
  };

  // Update booking status and send notification to backend
  const updateStatus = async (bookingId, newStatus) => {
    const booking = bookings.find(
      (item) => String(item.id) === String(bookingId)
    );

    if (!booking) return;

    try {
      await apiRequest(`/bookings/${bookingId}/status`, {
        method: "PUT",
        body: JSON.stringify({ status: newStatus }),
      });

      const notificationMessages = {
        Accepted: {
          title: "Booking Accepted!",
          message: `Your ${booking.service} booking has been accepted by ${booking.providerName}.`,
        },
        Rejected: {
          title: "Booking Rejected",
          message: `Your ${booking.service} booking has been rejected by ${booking.providerName}.`,
        },
        Completed: {
          title: "Service Completed!",
          message: `Your ${booking.service} service has been marked as completed.`,
        },
      };

      const notification = notificationMessages[newStatus];

      if (notification) {
        await apiRequest("/notifications", {
          method: "POST",
          body: JSON.stringify({
            ...notification,
            customerEmail: booking.customerEmail,
            bookingId: booking.id,
            type: "booking",
            isRead: false,
            date: new Date().toISOString(),
          }),
        });
      }

      setBookings((previous) =>
        previous.map((item) =>
          String(item.id) === String(bookingId)
            ? { ...item, status: newStatus }
            : item
        )
      );

      alert("Booking status and notification updated successfully!");
    } catch (error) {
      alert(error.message || "Unable to update booking status.");
    }
  };

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "Pending"
  );

  const acceptedBookings = bookings.filter(
    (booking) => booking.status === "Accepted"
  );

  const completedBookings = bookings.filter(
    (booking) => booking.status === "Completed"
  );

  const rejectedBookings = bookings.filter(
    (booking) => booking.status === "Rejected"
  );

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <BackButton />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Service Provider Dashboard
            </h1>
            <p className="mt-2 text-slate-600">
              Manage your service bookings and requests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setShowProfile(!showProfile);
                setProfileMessage("");
              }}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              👤 My Profile
            </button>

            <div className="flex items-center gap-3 rounded-lg bg-white px-5 py-3 shadow-sm">
              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt="Provider"
                  className="h-12 w-12 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl">
                  👤
                </div>
              )}

              <div>
                <p className="text-sm text-slate-500">Provider Account</p>
                <p className="font-bold text-slate-800">
                  {profile.name || "Service Provider"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {showProfile && (
          <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800">
              My Profile
            </h2>

            <form onSubmit={saveProfile} className="mt-6">
              <div className="mb-8 flex flex-col items-center">
                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-blue-100 bg-slate-100">
                  {profile.profileImage ? (
                    <img
                      src={profile.profileImage}
                      alt="Profile"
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

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleProfileChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Service Category
                  </label>
                  <select
                    name="category"
                    value={profile.category}
                    onChange={handleProfileChange}
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  >
                    <option value="Electrical">Electrical</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="AC Repair">AC Repair</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Appliance Repair">Appliance Repair</option>
                    <option value="Painting">Painting</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Experience
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={profile.experience}
                    onChange={handleProfileChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                    placeholder="Example: 5 Years"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={profile.address}
                    onChange={handleProfileChange}
                    className="w-full rounded-lg border border-slate-300 px-4 py-3"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
                >
                  Save Profile
                </button>

                <button
                  type="button"
                  onClick={() => setShowProfile(false)}
                  className="rounded-lg bg-slate-200 px-6 py-3 font-semibold text-slate-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {profileMessage && (
          <div className="mt-4 rounded-lg bg-green-100 p-4 font-semibold text-green-700">
            {profileMessage}
          </div>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Pending Requests</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {pendingBookings.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Accepted Bookings</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {acceptedBookings.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Completed Bookings</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {completedBookings.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Rejected Bookings</p>
            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {rejectedBookings.length}
            </h2>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-slate-800">
            Booking Requests
          </h2>

          {loading ? (
            <div className="mt-5 rounded-xl bg-white p-10 text-center shadow-sm">
              Loading bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div className="mt-5 rounded-xl bg-white p-10 text-center shadow-sm">
              <h3 className="text-xl font-bold text-slate-700">
                No Booking Requests Yet
              </h3>
              <p className="mt-2 text-slate-500">
                No bookings found for this provider.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-5">
              {[...bookings].reverse().map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-blue-600">
                        {booking.category}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-slate-800">
                        {booking.service}
                      </h3>
                      <p className="mt-2 text-slate-600">
                        Customer: {booking.customerName}
                      </p>
                      <p className="text-slate-600">
                        Customer Email: {booking.customerEmail}
                      </p>
                    </div>

                    <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                      {booking.status}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 text-sm text-slate-600 md:grid-cols-2">
                    <p>📅 Date: {booking.bookingDate}</p>
                    <p>🕒 Time: {booking.bookingTime}</p>
                    <p>📞 Customer Phone: {booking.phone}</p>
                    <p>📍 Address: {booking.address}</p>
                    {booking.notes && (
                      <p>Additional Notes: {booking.notes}</p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {booking.status === "Pending" && (
                      <>
                        <button
                          onClick={() => updateStatus(booking.id, "Accepted")}
                          className="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700"
                        >
                          Accept Booking
                        </button>

                        <button
                          onClick={() => updateStatus(booking.id, "Rejected")}
                          className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700"
                        >
                          Reject Booking
                        </button>
                      </>
                    )}

                    {booking.status === "Accepted" && (
                      <button
                        onClick={() => updateStatus(booking.id, "Completed")}
                        className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
                      >
                        Mark as Completed
                      </button>
                    )}

                    {booking.status === "Completed" && (
                      <p className="font-semibold text-green-600">
                        ✓ Service Completed
                      </p>
                    )}

                    {booking.status === "Rejected" && (
                      <p className="font-semibold text-red-600">
                        Booking Rejected
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ServiceProviderDashboard;
