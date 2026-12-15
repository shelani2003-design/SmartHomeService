
import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";
import BackButton from "../components/BackButton";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get the logged-in customer's email
  const getCustomerEmail = () => {
    const profile = JSON.parse(
      localStorage.getItem("customerProfile") || "{}"
    );

    const bookings = JSON.parse(
      localStorage.getItem("myBookings") || "[]"
    );

    const email =
      profile.email ||
      bookings.find((booking) => booking.customerEmail?.trim())
        ?.customerEmail ||
      "";

    return email.trim().toLowerCase();
  };

  // Load notifications from backend
  const loadNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest("/notifications");
      const customerEmail = getCustomerEmail();

      const customerNotifications = (data || [])
        .filter(
          (notification) =>
            notification.customerEmail?.trim().toLowerCase() ===
            customerEmail
        )
        .map((notification) => ({
          ...notification,
          isRead: notification.isRead ?? notification.read ?? false,
        }))
        .sort((a, b) => new Date(b.date) - new Date(a.date));

      setNotifications(customerNotifications);
    } catch (err) {
      setError(err.message || "Failed to load notifications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  // Mark one notification as read
  const markAsRead = async (id) => {
    try {
      await apiRequest(`/notifications/${id}/read`, {
        method: "PUT",
      });

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === id
            ? { ...notification, isRead: true }
            : notification
        )
      );
    } catch (err) {
      alert(err.message || "Could not mark notification as read.");
    }
  };

  // Mark all customer's notifications as read
  const markAllAsRead = async () => {
    try {
      const unreadNotifications = notifications.filter(
        (notification) => !notification.isRead
      );

      await Promise.all(
        unreadNotifications.map((notification) =>
          apiRequest(`/notifications/${notification.id}/read`, {
            method: "PUT",
          })
        )
      );

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      );
    } catch (err) {
      alert(err.message || "Could not mark all notifications as read.");
      loadNotifications();
    }
  };

  // Delete one notification
  const deleteNotification = async (id) => {
    try {
      await apiRequest(`/notifications/${id}`, {
        method: "DELETE",
      });

      setNotifications((previous) =>
        previous.filter((notification) => notification.id !== id)
      );
    } catch (err) {
      alert(err.message || "Could not delete notification.");
    }
  };

  // Delete all notifications belonging to this customer
  const deleteAllNotifications = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete all your notifications?"
      )
    ) {
      return;
    }

    try {
      await Promise.all(
        notifications.map((notification) =>
          apiRequest(`/notifications/${notification.id}`, {
            method: "DELETE",
          })
        )
      );

      setNotifications([]);
    } catch (err) {
      alert(err.message || "Could not delete all notifications.");
      loadNotifications();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">

        {/* Back Navigation */}
        <BackButton />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Notifications 🔔
            </h1>

            <p className="mt-2 text-slate-600">
              You have {unreadCount} unread notifications.
            </p>
          </div>

          {notifications.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
                >
                  Mark All as Read
                </button>
              )}

              <button
                onClick={deleteAllNotifications}
                className="rounded-lg bg-red-100 px-4 py-2 font-semibold text-red-600 hover:bg-red-200"
              >
                Delete All
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 space-y-4">
          {loading ? (
            <div className="rounded-xl bg-white p-12 text-center shadow-sm">
              <p className="text-slate-600">
                Loading notifications...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-xl bg-red-50 p-8 text-center">
              <p className="text-red-600">{error}</p>

              <button
                onClick={loadNotifications}
                className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white"
              >
                Try Again
              </button>
            </div>
          ) : notifications.length === 0 ? (
            <div className="rounded-xl bg-white p-12 text-center shadow-sm">
              <div className="text-5xl">🔔</div>

              <h2 className="mt-4 text-xl font-bold text-slate-700">
                No Notifications Yet
              </h2>

              <p className="mt-2 text-slate-500">
                Your booking updates will appear here.
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`rounded-xl border p-5 shadow-sm ${
                  notification.isRead
                    ? "border-slate-200 bg-white"
                    : "border-blue-200 bg-blue-50"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="text-2xl">
                      {notification.type === "booking" ? "📅" : "🔔"}
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-800">
                          {notification.title}
                        </h3>

                        {!notification.isRead && (
                          <span className="rounded-full bg-blue-600 px-2 py-1 text-xs font-semibold text-white">
                            New
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-slate-600">
                        {notification.message}
                      </p>

                      <p className="mt-2 text-xs text-slate-400">
                        {notification.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {!notification.isRead && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-200"
                      >
                        Mark as Read
                      </button>
                    )}

                    <button
                      onClick={() =>
                        deleteNotification(notification.id)
                      }
                      className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Notifications;
