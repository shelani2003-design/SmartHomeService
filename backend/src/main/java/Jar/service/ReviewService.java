

package Jar.service;

import Jar.model.Review;
import Jar.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    public Review getReviewById(Long id) {
        return reviewRepository.findById(id).orElse(null);
    }

    public Review addReview(Review review) {

        if (review.getRating() < 1 || review.getRating() > 5) {
            throw new IllegalArgumentException(
                    "Rating must be between 1 and 5"
            );
        }

        if (review.getBookingId() == null) {
            throw new IllegalArgumentException(
                    "Booking ID is required"
            );
        }

        boolean alreadyReviewed =
                !reviewRepository.findByBookingId(review.getBookingId()).isEmpty();

        if (alreadyReviewed) {
            throw new IllegalArgumentException(
                    "This booking has already been reviewed"
            );
        }

        review.setId(null);
        return reviewRepository.save(review);
    }

    public boolean deleteReview(Long id) {
        if (!reviewRepository.existsById(id)) {
            return false;
        }

        reviewRepository.deleteById(id);
        return true;
    }
}

