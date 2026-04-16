package com.ecommerce.shop.backend.config;

import com.ecommerce.shop.backend.utils.*;

import org.hibernate.engine.spi.SharedSessionContractImplementor;
import org.hibernate.id.IdentifierGenerator;

public class SnowFlakeGenerator implements IdentifierGenerator {

    private final SnowFlake snowFlake = new SnowFlake();

    @Override
    public Object generate(SharedSessionContractImplementor session, Object object) {
        return snowFlake.nextId();
    }

}
