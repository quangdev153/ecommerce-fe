package com.ecommerce.shop.backend.service.User;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.dto.request.AddressRequest;
import com.ecommerce.shop.backend.dto.response.AddressResponse;
import com.ecommerce.shop.backend.dto.response.UserResponse;
import com.ecommerce.shop.backend.entity.Address;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.Address.AddressRepository;
import com.ecommerce.shop.backend.repository.User.UserRepository;

@Service
public class AddressService {
    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private UserRepository userRepository;

    public AddressResponse createAddress(UUID userId, AddressRequest request) {
        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User khong ton tai"));

        // default thì cập nhật tat ca true -> false
        if (request.getIsDefault() != null && request.getIsDefault()) {
            addressRepository.findByUserIdAndIsDefaultTrue(userId)
                    .ifPresent(addr -> {
                        addr.setIsDefault(false);
                        addressRepository.save(addr);
                    });
        }
        Address address = Address.builder()
                .user(user)
                .fullname(request.getFullname())
                .phone(request.getPhone())
                .street(request.getStreet())
                .city(request.getCity())
                .district(request.getDistrict())
                .postalCode(request.getPostalCode())
                .addressLabel(request.getAddressLabel())
                .isDefault(request.getIsDefault() != null ? request.getIsDefault() : false)
                .build();

        Address savedAddress = addressRepository.save(address);
        return mapToResponse(savedAddress);
    }

    // Lay tat ca dia chi cua user
    public List<AddressResponse> getAllAddresses(UUID userId) {
        return addressRepository.findByUserId(userId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // update dia chi
    public AddressResponse updateAddress(UUID addressId, UUID userId, AddressRequest request) {
        Address address = addressRepository.findByIdAndUserId(addressId, userId)
                .orElseThrow(() -> new RuntimeException("Address khong tim thay"));

        // neu thay doi default
        if (request.getIsDefault() != null && request.getIsDefault() && !address.getIsDefault()) {
            addressRepository.findByUserIdAndIsDefaultTrue(userId)
                    .ifPresent(addr -> {
                        addr.setIsDefault(false);
                        addressRepository.save(addr);
                    });
        }
        // cap nhat
        address.setFullname(request.getFullname());
        address.setStreet(request.getStreet());
        address.setCity(request.getCity());
        address.setDistrict(request.getDistrict());
        address.setPostalCode(request.getPostalCode());
        address.setAddressLabel(request.getAddressLabel());
        address.setIsDefault(request.getIsDefault() != null ? request.getIsDefault() : address.getIsDefault());

        Address updatedAddress = addressRepository.save(address);
        return mapToResponse(updatedAddress);
    }

    // xoa dia chi
    public void deleteAddress(UUID addressId, UUID userId) {
        Address address = addressRepository.findByIdAndUserId(addressId, userId)
                .orElseThrow(() -> new RuntimeException("Address khong tim thay"));
        addressRepository.delete(address);
    }

    private AddressResponse mapToResponse(Address address) {
        return AddressResponse.builder()
                .id(address.getId())
                .fullname(address.getFullname())
                .phone(address.getPhone())
                .street(address.getStreet())
                .city(address.getCity())
                .district(address.getDistrict())
                .postalCode(address.getPostalCode())
                .addressLabel(address.getAddressLabel())
                .isDefault(address.getIsDefault())
                .createAt(address.getCreatedAt())
                .updateAt(address.getUpdatedAt())
                .build();
    }

    // lay 1 dia chi default
    public AddressResponse getDefaultAddress(UUID userId) {
        Address address = addressRepository.findByUserIdAndIsDefaultTrue(userId)
                .orElseThrow(() -> new RuntimeException("Khong tim thay dia chi default"));
        return mapToResponse(address);
    }

    // cap nhat dia chi default
    public AddressResponse updateDefaultAddress(UUID userId, AddressRequest request) {
        Optional<Address> addressOptional = addressRepository.findByUserIdAndIsDefaultTrue(userId);
        if (addressOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        Address address = addressOptional.get();

        // Update fields
        if (request.getCity() != null && !request.getCity().isBlank()) {
            address.setCity(request.getCity());
        }
        if (request.getDistrict() != null && !request.getDistrict().isBlank()) {
            address.setDistrict(request.getDistrict());
        }
        if (request.getStreet() != null && !request.getStreet().isBlank()) {
            address.setStreet(request.getStreet());
        }
        if (request.getIsDefault() != null) {
            address.setIsDefault(request.getIsDefault());
        }

        Address updatedAddress = addressRepository.save(address);
        return AddressResponse.builder()
                .street(updatedAddress.getStreet())
                .city(updatedAddress.getCity())
                .district(updatedAddress.getDistrict())
                .isDefault(updatedAddress.getIsDefault())
                .build();
    }
}