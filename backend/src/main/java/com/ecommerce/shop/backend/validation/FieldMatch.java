package com.ecommerce.shop.backend.validation;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

@Target(ElementType.TYPE) // ap dung len toan bo project
@Retention(RetentionPolicy.RUNTIME) // luu lai thong tin annotation trong runtime
@Constraint(validatedBy = FieldMatchValidator.class) //de filematch xu lý
public @interface FieldMatch {
    String message() default "Fields do not match";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
    String first();
    String second();
}
