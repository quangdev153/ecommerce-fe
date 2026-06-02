package com.ecommerce.shop.backend.config;

import java.util.List;

import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;

@Configuration
public class OpenApiConfig {

        @Bean
        public OpenAPI openAPI(@Value("${open.api.title}") String title,
                        @Value("${open.api.version}") String version,
                        @Value("${open.api.description}") String description,
                        @Value("${open.api.server.url}") String serverUrl,
                        @Value("${open.api.server.description}") String serverDescription) {
                return new OpenAPI().info(new Info().title(title)
                                .version(version)
                                .description(description)
                                .license(new License().name("API License").url("http://qshop.vn")))
                                .servers(List.of(new Server().url(serverUrl).description(serverDescription)))
                                .components(
                                                new Components()
                                                                .addSecuritySchemes("bearerAuth",
                                                                                new SecurityScheme()
                                                                                                .type(SecurityScheme.Type.HTTP)
                                                                                                .scheme("bearer")
                                                                                                .bearerFormat("JWT")))
                                .security(List.of(new SecurityRequirement().addList("bearerAuth")));
        }

        @Bean
        public GroupedOpenApi authApi() {
                return GroupedOpenApi.builder()
                                .group("auth-api")
                                .packagesToScan("com.example.demo.controller.Auth")
                                .build();
        }

        @Bean
        public GroupedOpenApi userApi() {
                return GroupedOpenApi.builder()
                                .group("user-api")
                                .packagesToScan("com.example.demo.controller.User")
                                .build();
        }

        @Bean
        public GroupedOpenApi productApi() {
                return GroupedOpenApi.builder()
                                .group("product-api")
                                .packagesToScan("com.example.demo.controller.Product")
                                .build();
        }

        @Bean
        public GroupedOpenApi favoriteApi() {
                return GroupedOpenApi.builder()
                                .group("favorite-api")
                                .packagesToScan("com.example.demo.controller.Favorite")
                                .build();
        }

        @Bean
        public GroupedOpenApi cartApi() {
                return GroupedOpenApi.builder()
                                .group("cart-api")
                                .packagesToScan("com.example.demo.controller.Cart")
                                .build();
        }

        @Bean
        public GroupedOpenApi rentalApi() {
                return GroupedOpenApi.builder()
                                .group("rental-api")
                                .packagesToScan("com.example.demo.controller.Rental")
                                .build();
        }

        @Bean
        public GroupedOpenApi reviewApi() {
                return GroupedOpenApi.builder()
                                .group("review-api")
                                .packagesToScan("com.example.demo.controller.Review")
                                .build();
        }

        @Bean
        public GroupedOpenApi paymentApi() {
                return GroupedOpenApi.builder()
                                .group("payment-api")
                                .packagesToScan("com.example.demo.controller.Payment")
                                .build();
        }

        @Bean
        public GroupedOpenApi checkoutApi() {
                return GroupedOpenApi.builder()
                                .group("checkout-api")
                                .packagesToScan("com.example.demo.controller.Checkout")
                                .build();
        }

        @Bean
        public GroupedOpenApi bookingApi() {
                return GroupedOpenApi.builder()
                                .group("booking-api")
                                .packagesToScan("com.example.demo.controller.Booking")
                                .build();
        }

        @Bean
        public GroupedOpenApi dashboardApi() {
                return GroupedOpenApi.builder()
                                .group("dashboard-api")
                                .packagesToScan("com.example.demo.controller.Dashboard")
                                .build();
        }

        @Bean
        public GroupedOpenApi categoryApi() {
                return GroupedOpenApi.builder()
                                .group("category-api")
                                .packagesToScan("com.example.demo.controller.Category")
                                .build();
        }
}
