package com.gaming.tournament.service;

import com.gaming.tournament.entity.User;

public interface AuthService {

    User registerUser(String username, String email, String password, String firstName, String lastName, User.Role role);

    String authenticateUser(String username, String password);

    User getCurrentUser(String username);

    boolean isUsernameAvailable(String username);

    boolean isEmailAvailable(String email);
}
