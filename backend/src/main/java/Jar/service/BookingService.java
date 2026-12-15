

package Jar.service;

import Jar.model.Booking;
import Jar.repository.BookingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;

    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id).orElse(null);
    }

    public Booking addBooking(Booking booking) {
        booking.setId(null);
        booking.setStatus("Pending");
        return bookingRepository.save(booking);
    }

    public boolean updateBookingStatus(Long id, String status) {
        Booking booking = getBookingById(id);

        if (booking == null) {
            return false;
        }

        booking.setStatus(status);
        bookingRepository.save(booking);
        return true;
    }

    public boolean deleteBooking(Long id) {
        if (!bookingRepository.existsById(id)) {
            return false;
        }

        bookingRepository.deleteById(id);
        return true;
    }
}
