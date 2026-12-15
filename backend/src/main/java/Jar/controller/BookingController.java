
package Jar.controller;

import Jar.model.Booking;
import Jar.service.BookingService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable Long id) {
        return bookingService.getBookingById(id);
    }

    @PostMapping
    public Booking addBooking(@Valid @RequestBody Booking booking) {
        return bookingService.addBooking(booking);
    }

    @PutMapping("/{id}/status")
    public String updateBookingStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        String status = request.get("status");

        boolean updated = bookingService.updateBookingStatus(id, status);

        return updated
                ? "Booking status updated successfully"
                : "Booking not found";
    }

    @DeleteMapping("/{id}")
    public String deleteBooking(@PathVariable Long id) {
        boolean deleted = bookingService.deleteBooking(id);

        return deleted
                ? "Booking deleted successfully"
                : "Booking not found";
    }
}
