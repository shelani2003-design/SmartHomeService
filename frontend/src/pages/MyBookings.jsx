
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MyBookings() {
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("myBookings") || "[]");
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("reviews") || "[]");
    } catch {
      return [];
    }
  });

  const [selectedRatings, setSelectedRatings] = useState({});
  const [reviewComments, setReviewComments] = useState({});

  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  const submitReview = (booking) => {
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
      (review) => review.bookingId === booking.id
    );

    if (alreadyReviewed) {
      alert("You have already reviewed this booking.");
      return;
    }

    const newReview = {
      id: Date.now(),
      bookingId: booking.id,
      customerName: "Customer",
      providerName: booking.providerName,
      service: booking.service,
      category: booking.category,
      rating: Number(rating),
      comment,
      date: new Date().toLocaleDateString(),
    };

    setReviews((previous) => [...previous, newReview]);

    alert("Thank you! Your review has been submitted.");

    setSelectedRatings((previous) => ({
      ...previous,
      [booking.id]: "",
    }));

    setReviewComments((previous) => ({
      ...previous,
      [booking.id]: "",
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="text-blue-600 hover:underline">
          ← Back to Home
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-slate-800">
            My Bookings
          </h1>
          <p className="mt-2 text-slate-600">
            View and track your service booking requests.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-bold text-slate-800">
              No Bookings Yet
            </h2>
            <p className="mt-2 text-slate-600">
              You haven't made any service bookings yet.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Find a Service
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-5">
            {[...bookings].reverse().map((booking) => {
              const existingReview = reviews.find(
                (review) => review.bookingId === booking.id
              );

              return (
                <div
                  key={booking.id}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-blue-600">
                        {booking.category}
                      </p>

                      <h2 className="mt-1 text-xl font-bold text-slate-800">
                        {booking.service}
                      </h2>

                      <p className="mt-2 text-slate-600">
                        Provider: {booking.providerName}
                      </p>
                    </div>

                    <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-700">
                      {booking.status}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 text-sm text-slate-600 md:grid-cols-2">
                    <p>📅 Date: {booking.bookingDate}</p>
                    <p>🕒 Time: {booking.bookingTime}</p>
                    <p>📍 Address: {booking.address}</p>
                    <p>📞 Phone: {booking.phone}</p>

                    <p className="font-bold text-blue-700">
                      Price: {booking.providerPrice}
                    </p>

                    {booking.notes && (
                      <p>Additional Notes: {booking.notes}</p>
                    )}
                  </div>

                  {booking.status === "Completed" && (
                    <div className="mt-6 border-t border-slate-100 pt-5">
                      {existingReview ? (
                        <div className="rounded-xl bg-green-50 p-5">
                          <p className="font-bold text-green-700">
                            <escape>✓</escape> Review Submitted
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
                                  className={`text-3xl ${
                                    star <= (selectedRatings[booking.id] || 0)
                                      ? "text-yellow-400"
                                      : "text-slate-300"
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
                            className="mt-4 w-full rounded-xl border border-slate-300 p-4 outline-blue-500"
                          />

                          <button
                            type="button"
                            onClick={() => submitReview(booking)}
                            className="mt-4 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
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
      </div>
    </div>
  );
}

export default MyBookings;
