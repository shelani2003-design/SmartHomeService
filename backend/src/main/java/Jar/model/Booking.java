
package Jar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Customer email is required")
    @Email(message = "Please enter a valid customer email")
    @Column(name = "customer_email", nullable = false)
    private String customerEmail;

    @NotBlank(message = "Customer name is required")
    @Column(name = "customer_name", nullable = false)
    private String customerName;

    @NotBlank(message = "Provider name is required")
    @Column(name = "provider_name", nullable = false)
    private String providerName;

    @NotBlank(message = "Service category is required")
    @Column(name = "service_category", nullable = false)
    private String serviceCategory;

    @NotBlank(message = "Service name is required")
    @Column(name = "service_name", nullable = false)
    private String serviceName;

    @NotBlank(message = "Booking date is required")
    @Column(name = "booking_date", nullable = false)
    private String bookingDate;

    @NotBlank(message = "Booking time is required")
    @Column(name = "booking_time", nullable = false)
    private String bookingTime;

    @NotBlank(message = "Address is required")
    @Column(nullable = false)
    private String address;

    @NotBlank(message = "Description is required")
    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    private String status;

    public Booking() {
    }

    public Booking(Long id, String customerEmail, String customerName,
                   String providerName, String serviceCategory,
                   String serviceName, String bookingDate,
                   String bookingTime, String address,
                   String description, String status) {
        this.id = id;
        this.customerEmail = customerEmail;
        this.customerName = customerName;
        this.providerName = providerName;
        this.serviceCategory = serviceCategory;
        this.serviceName = serviceName;
        this.bookingDate = bookingDate;
        this.bookingTime = bookingTime;
        this.address = address;
        this.description = description;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getProviderName() {
        return providerName;
    }

    public void setProviderName(String providerName) {
        this.providerName = providerName;
    }

    public String getServiceCategory() {
        return serviceCategory;
    }

    public void setServiceCategory(String serviceCategory) {
        this.serviceCategory = serviceCategory;
    }

    public String getServiceName() {
        return serviceName;
    }

    public void setServiceName(String serviceName) {
        this.serviceName = serviceName;
    }

    public String getBookingDate() {
        return bookingDate;
    }

    public void setBookingDate(String bookingDate) {
        this.bookingDate = bookingDate;
    }

    public String getBookingTime() {
        return bookingTime;
    }

    public void setBookingTime(String bookingTime) {
        this.bookingTime = bookingTime;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
