
export function addNotification(notification) {
  const notifications = JSON.parse(
    localStorage.getItem("notifications") || "[]"
  );

  const newNotification = {
    id: Date.now(),
    title: notification.title,
    message: notification.message,
    customerEmail: notification.customerEmail || "",
    bookingId: notification.bookingId || null,
    type: notification.type || "general",
    isRead: false,
    date: new Date().toLocaleString(),
  };

  notifications.unshift(newNotification);

  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );
}

export function getNotifications() {
  return JSON.parse(localStorage.getItem("notifications") || "[]");
}
