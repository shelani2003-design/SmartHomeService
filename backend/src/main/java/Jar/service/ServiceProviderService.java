

package Jar.service;

import Jar.model.ServiceProvider;
import Jar.repository.ServiceProviderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceProviderService {

    private final ServiceProviderRepository providerRepository;

    public ServiceProviderService(ServiceProviderRepository providerRepository) {
        this.providerRepository = providerRepository;
    }

    public List<ServiceProvider> getAllProviders() {
        return providerRepository.findAll();
    }

    public ServiceProvider getProviderById(Long id) {
        return providerRepository.findById(id).orElse(null);
    }

    public ServiceProvider addProvider(ServiceProvider provider) {
        provider.setId(null);
        provider.setVerified(false);
        return providerRepository.save(provider);
    }

    public boolean verifyProvider(Long id) {
        ServiceProvider provider = getProviderById(id);

        if (provider == null) {
            return false;
        }

        provider.setVerified(true);
        providerRepository.save(provider);
        return true;
    }

    public boolean deleteProvider(Long id) {
        if (!providerRepository.existsById(id)) {
            return false;
        }

        providerRepository.deleteById(id);
        return true;
    }
}
