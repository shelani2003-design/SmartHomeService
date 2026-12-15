
package Jar.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "notifications")
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Notification title is required")
    private String title;

    @NotBlank(message = "Notification message is required")
    private String message;

    @NotBlank(message = "Customer email is required")
    @Email(message = "Please enter a valid email address")
    @Column(name = "customer_email", nullable = false)
    private String customerEmail;

    @Column(name = "booking_id")
    private Long bookingId;

    @NotBlank(message = "Notification type is required")
    private String type;

    @Column(name = "is_read")
    private boolean isRead;

    @NotBlank(message = "Notification date is required")
    @Column(name = "date")
    private String date;

    public Notification() {}

    public Notification(Long id, String title, String message,
                        String customerEmail, Long bookingId,
                        String type, boolean isRead, String date) {
        this.id = id;
        this.title = title;
        this.message = message;
        this.customerEmail = customerEmail;
        this.bookingId = bookingId;
        this.type = type;
        this.isRead = isRead;
        this.date = date;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public boolean isRead() {
        return isRead;
    }

    public void setRead(boolean read) {
        isRead = read;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }
}
