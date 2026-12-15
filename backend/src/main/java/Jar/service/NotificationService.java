

package Jar.service;

import Jar.model.Notification;
import Jar.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification getNotificationById(Long id) {
        return notificationRepository.findById(id).orElse(null);
    }

    public Notification addNotification(Notification notification) {
        notification.setId(null);
        notification.setRead(false);
        return notificationRepository.save(notification);
    }

    public boolean markAsRead(Long id) {
        Notification notification = getNotificationById(id);

        if (notification == null) {
            return false;
        }

        notification.setRead(true);
        notificationRepository.save(notification);
        return true;
    }

    public void markAllAsRead() {
        List<Notification> notifications =
                notificationRepository.findAll();

        notifications.forEach(notification ->
                notification.setRead(true)
        );

        notificationRepository.saveAll(notifications);
    }

    public boolean deleteNotification(Long id) {
        if (!notificationRepository.existsById(id)) {
            return false;
        }

        notificationRepository.deleteById(id);
        return true;
    }

    public void deleteAllNotifications() {
        notificationRepository.deleteAll();
    }
}
