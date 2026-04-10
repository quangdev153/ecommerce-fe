package com.ecommerce.shop.backend.controller.Address;

import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ecommerce.shop.backend.dto.request.AddressRequest;
import com.ecommerce.shop.backend.dto.response.AddressResponse;
import com.ecommerce.shop.backend.service.User.AddressService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/address")
@CrossOrigin(origins = "http://localhost:5173")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;

    // lay default dia chi (phai dang truoc pattern /{userId})
    @GetMapping("/default/{userId}")
    public ResponseEntity<AddressResponse> getDefaultAddress(@PathVariable("userId") UUID userId) {
        AddressResponse response = addressService.getDefaultAddress(userId);
        return ResponseEntity.ok(response);
    }

    // lay tat ca dia chi
    @GetMapping("/{userId}")
    public ResponseEntity<List<AddressResponse>> getAddress(@PathVariable("userId") UUID userId) {
        List<AddressResponse> response = addressService.getAllAddresses(userId);
        return ResponseEntity.ok(response);
    }

    // tao address moi
    @PostMapping("/{userId}")
    public ResponseEntity<?> addAddress(@PathVariable("userId") UUID userId,
            @Valid @RequestBody AddressRequest request) {
        try {
            AddressResponse response = addressService.createAddress(userId, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(500).body("Error creating address");
        }
    }

    // cap nhat dia chi
    @PutMapping("/{addressId}")
    public ResponseEntity<AddressResponse> updateAddress(@PathVariable("addressId") UUID addressId,
            @RequestParam("userId") UUID userId, @Valid @RequestBody AddressRequest request) {
        AddressResponse response = addressService.updateAddress(addressId, userId, request);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/default/{userId}")
    public ResponseEntity<AddressResponse> updateDefaultAddress(@PathVariable("userId") UUID userId,
            @Valid @RequestBody AddressRequest request) {
        AddressResponse response = addressService.updateDefaultAddress(userId, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{addressId}")
    public ResponseEntity<?> deleteAddress(@PathVariable("addressId") UUID addressId,
            @RequestParam("userId") UUID userId) {
        addressService.deleteAddress(addressId, userId);
        return ResponseEntity.ok().build();
    }

}
