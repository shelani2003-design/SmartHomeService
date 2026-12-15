
import { useLocation, useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { apiRequest } from "../utils/api";
import BackButton from "../components/BackButton";
import serviceBackground from "../assets/service-bg.png";

function Booking() {
  const { categoryName, serviceName } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const category = decodeURIComponent(categoryName);
  const service = decodeURIComponent(serviceName);
  const provider = location.state?.provider;

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(phone)) {
      alert("Phone number must contain exactly 10 digits.");
      return;
    }

    try {
      setLoading(true);

      const description = `Contact Number: ${phone}. Additional Notes: ${notes || "None"}`;

      const bookingData = {
        customerName,
        customerEmail,
        providerName: provider.name,
        serviceCategory: category,
        serviceName: service,
        bookingDate,
        bookingTime,
        address,
        description,
      };

      const savedBooking = await apiRequest("/bookings", {
        method: "POST",
        body: JSON.stringify(bookingData),
      });

      const newBooking = {
        id: savedBooking.id,
        customerName,
        customerEmail,
        category,
        service,
        providerName: provider.name,
        providerPrice: provider.price,
        bookingDate,
        bookingTime,
        address,
        phone,
        notes,
        status: savedBooking.status || "Pending",
      };

      const existingBookings = JSON.parse(
        localStorage.getItem("myBookings") || "[]"
      );

      existingBookings.push(newBooking);

      localStorage.setItem(
        "myBookings",
        JSON.stringify(existingBookings)
      );

      try {
        await apiRequest("/notifications", {
          method: "POST",
          body: JSON.stringify({
            title: "Booking Successful!",
            message: `Your ${service} booking with ${provider.name} has been submitted successfully.`,
            customerEmail: customerEmail,
            bookingId: savedBooking.id,
            type: "booking",
            date: new Date().toLocaleString(),
          }),
        });
      } catch (notificationError) {
        console.error(
          "Notification could not be saved:",
          notificationError
        );
        alert(
          "Booking saved successfully, but notification could not be saved."
        );
      }

      alert("Your booking has been saved successfully!");

      navigate("/my-bookings");
    } catch (error) {
      alert(error.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!provider) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Provider details not found
        </h1>

        <Link
          to="/"
          className="mt-4 rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <div className="mb-6">
          <BackButton />
        </div>

        {/* Booking Banner */}
        <section className="relative mb-10 grid min-h-[260px] overflow-hidden rounded-3xl bg-blue-950 shadow-lg md:grid-cols-2">

          <div className="relative z-10 flex flex-col justify-center px-7 py-10 text-white sm:px-12">

            <p className="mb-3 font-semibold uppercase tracking-widest text-blue-200">
              SmartHome Services
            </p>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Book Your Service
            </h1>

            <p className="mt-4 max-w-lg leading-7 text-blue-100">
              Complete your booking details and arrange a convenient
              service appointment with your selected professional.
            </p>

            <div className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm">
              ✓ Simple & Convenient Booking
            </div>

          </div>

          <div className="relative min-h-[200px] md:min-h-full">
            <img
              src={serviceBackground}
              alt="Home service booking"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 to-transparent md:from-blue-950/10" />
          </div>

        </section>

        {/* Booking Page Content */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Booking Details */}
          <aside className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm lg:sticky lg:top-6">

            <p className="font-semibold text-blue-600">
              Your Selection
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-800">
              Booking Details
            </h2>

            <div className="mt-6 space-y-5">

              <div>
                <p className="text-sm text-slate-500">Category</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {category}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Selected Service</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {service}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Service Provider</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {provider.name}
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-5">
                <p className="text-sm text-slate-600">
                  Provider Price
                </p>

                <p className="mt-1 text-2xl font-bold text-blue-700">
                  {provider.price || "To be discussed"}
                </p>
              </div>

            </div>

            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
              Please check your selected service and provider before
              confirming your booking.
            </div>

          </aside>

          {/* Booking Form */}
          <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">

            <div className="mb-7">
              <p className="font-semibold text-blue-600">
                Booking Information
              </p>

              <h2 className="mt-2 text-2xl font-bold text-slate-800">
                Complete Your Details
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Fill in the information below to submit your service request.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Booking Date
                  </label>

                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-semibold text-slate-700">
                    Preferred Time
                  </label>

                  <input
                    type="time"
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

              </div>

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Service Address
                </label>

                <textarea
                  required
                  rows="3"
                  placeholder="Enter your full address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Contact Number
                </label>

                <input
                  type="tel"
                  required
                  maxLength="10"
                  placeholder="Enter your 10-digit phone number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, ""))
                  }
                  className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Enter exactly 10 digits.
                </p>
              </div>

              <div>
                <label className="mb-2 block font-semibold text-slate-700">
                  Additional Notes (Optional)
                </label>

                <textarea
                  rows="3"
                  placeholder="Any special requirements?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Confirm Booking →"}
              </button>

            </form>
          </section>

        </div>

      </div>
    </div>
  );
}

export default Booking;
