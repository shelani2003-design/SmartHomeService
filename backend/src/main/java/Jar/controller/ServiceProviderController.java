package Jar.controller;

import Jar.model.ServiceProvider;
import Jar.service.ServiceProviderService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/providers")
@CrossOrigin(origins = "http://localhost:5173")
public class ServiceProviderController {

    private final ServiceProviderService providerService;

    public ServiceProviderController(ServiceProviderService providerService) {
        this.providerService = providerService;
    }

    @GetMapping
    public List<ServiceProvider> getAllProviders() {
        return providerService.getAllProviders();
    }

    @GetMapping("/{id}")
    public ServiceProvider getProviderById(@PathVariable Long id) {
        return providerService.getProviderById(id);
    }

    @PostMapping
    public ServiceProvider addProvider(@Valid @RequestBody ServiceProvider provider) {
        return providerService.addProvider(provider);
    }

    @PutMapping("/{id}/verify")
    public String verifyProvider(@PathVariable Long id) {
        boolean verified = providerService.verifyProvider(id);

        return verified
                ? "Provider verified successfully"
                : "Provider not found";
    }

    @DeleteMapping("/{id}")
    public String deleteProvider(@PathVariable Long id) {
        boolean deleted = providerService.deleteProvider(id);

        return deleted
                ? "Provider deleted successfully"
                : "Provider not found";
    }
}