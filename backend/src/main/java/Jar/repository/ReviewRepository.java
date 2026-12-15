package Jar.repository;

import Jar.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByCustomerEmail(String customerEmail);

    List<Review> findByProviderName(String providerName);

    List<Review> findByBookingId(Long bookingId);
}