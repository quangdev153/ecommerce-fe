package com.ecommerce.shop.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import com.ecommerce.shop.backend.entity.User;
import com.ecommerce.shop.backend.repository.User.UserRepository;

@Service
public class Oauth2UserService extends DefaultOAuth2UserService {
    @Autowired
    private UserRepository userRepository;
    
    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);

        String email = oAuth2User.getAttribute("email");
        String name = oAuth2User.getAttribute("name");
        String avatar = oAuth2User.getAttribute("avatar");
        String phone = oAuth2User.getAttribute("phone");
        String address = oAuth2User.getAttribute("address");
        userRepository.findByEmail(email)
            .orElseGet(() -> {
                User  newUser = new User();
                newUser.setEmail(email);
                newUser.setFullname(name);
                newUser.setPhone(phone);
                newUser.setAvatar(avatar);
                newUser.setProvider("google");
        return userRepository.save(newUser);
            });
        return oAuth2User;
    }
}
