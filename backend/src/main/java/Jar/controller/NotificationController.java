
package Jar.controller;

import Jar.model.Notification;
import Jar.service.NotificationService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "http://localhost:5173")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public List<Notification> getAllNotifications() {
        return notificationService.getAllNotifications();
    }

    @GetMapping("/{id}")
    public Notification getNotificationById(@PathVariable Long id) {
        return notificationService.getNotificationById(id);
    }

    @PostMapping
    public Notification addNotification(
            @Valid @RequestBody Notification notification) {
        return notificationService.addNotification(notification);
    }

    @PutMapping("/{id}/read")
    public String markAsRead(@PathVariable Long id) {
        boolean updated = notificationService.markAsRead(id);

        return updated
                ? "Notification marked as read"
                : "Notification not found";
    }

    @PutMapping("/read-all")
    public String markAllAsRead() {
        notificationService.markAllAsRead();
        return "All notifications marked as read";
    }

    @DeleteMapping("/{id}")
    public String deleteNotification(@PathVariable Long id) {
        boolean deleted = notificationService.deleteNotification(id);

        return deleted
                ? "Notification deleted successfully"
                : "Notification not found";
    }

    @DeleteMapping
    public String deleteAllNotifications() {
        notificationService.deleteAllNotifications();
        return "All notifications deleted successfully";
    }
}
