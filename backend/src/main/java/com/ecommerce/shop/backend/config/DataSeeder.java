package com.ecommerce.shop.backend.config;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.ecommerce.shop.backend.constants.AddressLabel;
import com.ecommerce.shop.backend.constants.RoleName;
import com.ecommerce.shop.backend.entity.Address;
import com.ecommerce.shop.backend.entity.Category;
import com.ecommerce.shop.backend.entity.Product;
import com.ecommerce.shop.backend.entity.Shop;
import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.Address.AddressRepository;
import com.ecommerce.shop.backend.repository.Category.CategoryRepository;
import com.ecommerce.shop.backend.repository.Product.ProductRepository;
import com.ecommerce.shop.backend.repository.Shop.ShopRepository;
import com.ecommerce.shop.backend.repository.User.UserRepository;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor // DI với tât ca final
public class DataSeeder implements CommandLineRunner{
    //commandlinerunner la interface cua springboot, no se chay ngay khi spring boot start va chi chay 1 lan duy nhat

    private final UserRepository userRepository;
    private final ShopRepository shopRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;
    private final AddressRepository addressRepository;

    @Override
    public void run (String... args) throws Exception{
        //Chi insert neu db dang trong
        if(productRepository.count()==0){
            //tao user va shop
            User user1= User.builder()
            .fullname("John Doe")
            .email("john.doe@example.com")
            .passwordHash(passwordEncoder.encode("12345"))
            .phone("123-456-7890")
            .avatar("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop")
            .role(RoleName.ADMIN)
            .createAt(LocalDateTime.now())
            .updateAt(LocalDateTime.now())
            .build();
            userRepository.save(user1);
            
            User user2= User.builder()
            .fullname("Jane Smith")
            .email("jane.smith@example.com")
            .passwordHash(passwordEncoder.encode("12345"))
            .phone("098-765-4321")
            .avatar("https://example.com/avatar2.jpg")
            .role(RoleName.CUSTOMER)
            .provider("Local")
            .createAt(LocalDateTime.now())
            .updateAt(LocalDateTime.now())
            .build();
            userRepository.save(user2);

            // Tạo address
                Address addr1 = Address.builder()
                .user(user1)
                .fullname("John Doe")
                .phone("123-456-7890")
                .street("123 Main St")
                .city("New York")
                .state("NY")
                .postalCode("10001")
                .addressLabel(AddressLabel.HOME)
                .isDefault(true)
                .build();
            addressRepository.save(addr1);

            Shop shop1=Shop.builder()
            .name("John's Tech Store")
            .description("Your one-stop shop for all things tech!")
            .owner(user1)
            .build();
            shopRepository.save(shop1);


            //tao category
            Category category1=Category.builder()
            .categoryName("Technology")
            .build();
            categoryRepository.save(category1);

            Category category2=Category.builder()
            .categoryName("Fashion")
            .build();
            categoryRepository.save(category2);

            Category category3=Category.builder()
            .categoryName("Home & Garden")
            .build();
            categoryRepository.save(category3);

            Category category4=Category.builder()
            .categoryName("Sports & Outdoors") 
            .build();
            categoryRepository.save(category4);

            Category category5=Category.builder()
            .categoryName("Health & Beauty")
            .build();
            categoryRepository.save(category5);


            // Tao product
            Product product1=Product.builder()
            .name("Wireless Beats Studio Pro")
            .description("Premium wireless headphones with noise cancellation and 40-hour battery life")
            .price(BigDecimal.valueOf(199.99))
            .discount(15)
            .category(category1)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1512499617640-c2f999fe8c93?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop"))
            .build();
            productRepository.save(product1);

            Product product2=Product.builder()
            .name("Nike Air Zoom Pegasus")
            .description("Lightweight running shoes with responsive cushioning")
            .price(BigDecimal.valueOf(129.99))
            .discount(25)
            .category(category2)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop"))
            .build();
            productRepository.save(product2);

            Product product3=Product.builder()
            .name("Smart Watch Series 7")
            .description("Feature-rich smartwatch with health monitoring and fitness tracking")
            .price(BigDecimal.valueOf(299.99))
            .discount(20)
            .category(category1)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop"))
            .build();
            productRepository.save(product3);

            Product product4=Product.builder()
            .name("Vintage Denim Jacket")
            .description("Classic blue denim jacket perfect for casual wear")
            .price(BigDecimal.valueOf(89.99))
            .discount(30)
            .category(category2)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?q=80&w=669&auto=format&fit=crop"))
            .build();
            productRepository.save(product4);

            Product product5=Product.builder()
            .name("Prime Lens 50mm f/1.8")
            .description("Professional camera lens with sharp imaging and low light performance")
            .price(BigDecimal.valueOf(249.99))
            .discount(15)
            .category(category1)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1516480289331-9f5d56f9cb4a?q=80&w=1070&auto=format&fit=crop"))
            .build();
            productRepository.save(product5);

            Product product6=Product.builder()
            .name("Mechanical Gaming Keyboard")
            .description("RGB mechanical keyboard with Cherry MX switches")
            .price(BigDecimal.valueOf(159.99))
            .discount(22)
            .category(category1)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1595044426077-d36d9236d54a?q=80&w=1170&auto=format&fit=crop"))
            .build();
            productRepository.save(product6);

            Product product7=Product.builder()
            .name("Premium Sunglasses")
            .description("UV protection sunglasses with polarized lenses")
            .price(BigDecimal.valueOf(179.99))
            .discount(35)
            .category(category2)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop"))
            .build();
            productRepository.save(product7);

            Product product8=Product.builder()
            .name("Portable SSD 1TB")
            .description("Fast external solid state drive with USB-C connection")
            .price(BigDecimal.valueOf(119.99))
            .discount(18)
            .category(category1)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop"))
            .build();
            productRepository.save(product8);

            Product product9=Product.builder()
            .name("Essential Black T-Shirt")
            .description("100% cotton premium quality t-shirt")
            .price(BigDecimal.valueOf(24.99))
            .discount(40)
            .category(category2)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop"))
            .build();
            productRepository.save(product9);

            Product product10=Product.builder()
            .name("Wireless Charging Pad")
            .description("Fast 15W wireless charging pad for all Qi-enabled devices")
            .price(BigDecimal.valueOf(49.99))
            .discount(28)
            .category(category1)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1591290619618-904f6dd935e3?q=80&w=1170&auto=format&fit=crop"))
            .build();
            productRepository.save(product10);

            Product product11=Product.builder()
            .name("Classic Leather Wallet")
            .description("Genuine leather wallet with multiple card slots and coin pocket")
            .price(BigDecimal.valueOf(39.99))
            .discount(33)
            .category(category3)
            .shop(shop1)
            .image(List.of("https://images.unsplash.com/photo-1503602642458-232111445657?w=500&h=500&fit=crop"))
            .build();
            productRepository.save(product11);

        }
    }
    
}
