
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../utils/api";
import BackButton from "../components/BackButton";
import serviceBackground from "../assets/service-bg.png";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState({});
  const [reviewComments, setReviewComments] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const localBookings = JSON.parse(
        localStorage.getItem("myBookings") || "[]"
      );

      const localBookingIds = new Set(
        localBookings.map((booking) => String(booking.id))
      );

      const [allBookings, allReviews] = await Promise.all([
        apiRequest("/bookings"),
        apiRequest("/reviews"),
      ]);

      const customerBookings = allBookings
        .filter((booking) =>
          localBookingIds.has(String(booking.id))
        )
        .map((booking) => {
          const localBooking = localBookings.find(
            (item) => String(item.id) === String(booking.id)
          );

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
            phone: phoneMatch ? phoneMatch[1] : localBooking?.phone || "",
            notes:
              notesMatch && notesMatch[1] !== "None"
                ? notesMatch[1]
                : "",
            providerPrice: localBooking?.providerPrice || "",
          };
        });

      setBookings(customerBookings);
      setReviews(allReviews);
    } catch (err) {
      setError(err.message || "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  const submitReview = async (booking) => {
    const rating = selectedRatings[booking.id];
    const comment = reviewComments[booking.id]?.trim() || "";

    if (!rating) {
      alert("Please select a star rating.");
      return;
    }

    if (!comment) {
      alert("Please write a review.");
      return;
    }

    const alreadyReviewed = reviews.some(
      (review) => String(review.bookingId) === String(booking.id)
    );

    if (alreadyReviewed) {
      alert("You have already reviewed this booking.");
      return;
    }

    try {
      const reviewData = {
        bookingId: booking.id,
        customerEmail: booking.customerEmail,
        customerName: booking.customerName,
        providerName: booking.providerName,
        comment,
        rating: Number(rating),
        reviewDate: new Date().toLocaleDateString(),
      };

      const savedReview = await apiRequest("/reviews", {
        method: "POST",
        body: JSON.stringify(reviewData),
      });

      setReviews((previous) => [...previous, savedReview]);

      alert("Thank you! Your review has been submitted.");

      setSelectedRatings((previous) => ({
        ...previous,
        [booking.id]: "",
      }));

      setReviewComments((previous) => ({
        ...previous,
        [booking.id]: "",
      }));
    } catch (err) {
      alert(err.message || "Unable to submit review.");
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Accepted":
        return "bg-blue-100 text-blue-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-slate-600">
          Loading your bookings...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Back Button */}
      <div className="mx-auto max-w-6xl px-6 pt-8">
        <BackButton />
      </div>

      {/* Page Banner */}
      <section className="mx-auto mt-6 max-w-6xl px-6">
        <div
          className="relative overflow-hidden rounded-3xl bg-cover bg-center shadow-lg"
          style={{
            backgroundImage: `url(${serviceBackground})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-blue-900/80 to-blue-800/30" />

          <div className="relative z-10 px-8 py-14 md:px-14 md:py-20">
            <p className="mb-3 font-semibold uppercase tracking-widest text-blue-200">
              SmartHomeService
            </p>

            <h1 className="text-3xl font-extrabold text-white md:text-5xl">
              My Bookings
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-blue-100 md:text-lg">
              View your service requests, track booking statuses,
              and share your experience with our service providers.
            </p>

            <div className="mt-6 inline-flex items-center rounded-full bg-white/15 px-5 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              {bookings.length} Booking{bookings.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Details */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {!error && bookings.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-slate-100 bg-white p-10 text-center shadow-sm">
            <div className="mb-4 text-5xl">📋</div>

            <h2 className="text-xl font-bold text-slate-800">
              No Bookings Yet
            </h2>

            <p className="mt-2 text-slate-600">
              You haven't made any service bookings yet.
            </p>

            <Link
              to="/"
              className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Find a Service
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {[...bookings].reverse().map((booking) => {
              const existingReview = reviews.find(
                (review) =>
                  String(review.bookingId) === String(booking.id)
              );

              return (
                <div
                  key={booking.id}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="border-b border-slate-100 p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                          {booking.category}
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-slate-800 md:text-2xl">
                          {booking.service}
                        </h2>

                        <p className="mt-2 text-slate-600">
                          Provider:{" "}
                          <span className="font-semibold text-slate-800">
                            {booking.providerName}
                          </span>
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                          booking.status
                        )}`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid gap-4 bg-slate-50/70 p-6 text-sm text-slate-600 md:grid-cols-2">
                    <p>📅 Date: {booking.bookingDate}</p>
                    <p>🕒 Time: {booking.bookingTime}</p>
                    <p>📍 Address: {booking.address}</p>
                    <p>📞 Phone: {booking.phone || "Not available"}</p>

                    {booking.providerPrice && (
                      <p className="font-bold text-blue-700">
                        💰 Price: {booking.providerPrice}
                      </p>
                    )}

                    {booking.notes && (
                      <p className="md:col-span-2">
                        📝 Additional Notes: {booking.notes}
                      </p>
                    )}
                  </div>

                  {booking.status === "Completed" && (
                    <div className="border-t border-slate-100 p-6">
                      {existingReview ? (
                        <div className="rounded-xl border border-green-100 bg-green-50 p-5">
                          <p className="font-bold text-green-700">
                            ✓ Review Submitted
                          </p>

                          <p className="mt-2 text-lg text-yellow-500">
                            {"⭐".repeat(existingReview.rating)}
                          </p>

                          <p className="mt-2 text-slate-700">
                            {existingReview.comment}
                          </p>
                        </div>
                      ) : (
                        <div>
                          <h3 className="text-lg font-bold text-slate-800">
                            Rate This Service
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            Share your experience with this service provider.
                          </p>

                          <div className="mt-4">
                            <p className="mb-2 text-sm font-semibold text-slate-700">
                              Your Rating
                            </p>

                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  type="button"
                                  onClick={() =>
                                    setSelectedRatings((previous) => ({
                                      ...previous,
                                      [booking.id]: star,
                                    }))
                                  }
                                  className={`text-3xl transition ${
                                    star <= (selectedRatings[booking.id] || 0)
                                      ? "text-yellow-400"
                                      : "text-slate-300 hover:text-yellow-300"
                                  }`}
                                >
                                  ★
                                </button>
                              ))}
                            </div>
                          </div>

                          <textarea
                            value={reviewComments[booking.id] || ""}
                            onChange={(e) =>
                              setReviewComments((previous) => ({
                                ...previous,
                                [booking.id]: e.target.value,
                              }))
                            }
                            placeholder="Write your review here..."
                            rows="4"
                            className="mt-4 w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                          />

                          <button
                            type="button"
                            onClick={() => submitReview(booking)}
                            className="mt-4 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                          >
                            Submit Review
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default MyBookings;
