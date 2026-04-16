package com.ecommerce.shop.backend.config;

import org.hibernate.annotations.IdGeneratorType;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

// Dòng này báo cho Hibernate biết: Hễ gọi @SnowflakeId thì hãy dùng class SnowflakeIdGenerator để sinh ID
@IdGeneratorType(SnowFlakeGenerator.class)
@Retention(RetentionPolicy.RUNTIME)
@Target({ ElementType.FIELD, ElementType.METHOD })
public @interface SnowFlakeId {
}