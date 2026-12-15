package Jar.repository;

import Jar.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByCustomerEmail(String customerEmail);

    List<Notification> findByBookingId(Long bookingId);
}