
package Jar.controller;

import Jar.model.Customer;
import Jar.model.ServiceProvider;
import Jar.model.Booking;

import Jar.service.CustomerService;
import Jar.service.ServiceProviderService;
import Jar.service.BookingService;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final CustomerService customerService;
    private final ServiceProviderService providerService;
    private final BookingService bookingService;

    public AdminController(
            CustomerService customerService,
            ServiceProviderService providerService,
            BookingService bookingService) {

        this.customerService = customerService;
        this.providerService = providerService;
        this.bookingService = bookingService;
    }

    @GetMapping("/customers")
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    @GetMapping("/providers")
    public List<ServiceProvider> getAllProviders() {
        return providerService.getAllProviders();
    }

    @GetMapping("/bookings")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @PutMapping("/providers/{id}/verify")
    public String verifyProvider(@PathVariable Long id) {

        boolean verified = providerService.verifyProvider(id);

        return verified
                ? "Provider verified successfully"
                : "Provider not found";
    }

    @PutMapping("/bookings/{id}/status")
    public String updateBookingStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {

        String status = request.get("status");

        boolean updated = bookingService.updateBookingStatus(id, status);

        return updated
                ? "Booking status updated successfully"
                : "Booking not found";
    }
}
