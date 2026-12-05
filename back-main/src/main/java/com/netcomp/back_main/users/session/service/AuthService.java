package com.netcomp.back_main.users.session.service;

import com.netcomp.back_main.users.user.domain.User;
import com.netcomp.back_main.users.user.repository.RoleRepository;
import com.netcomp.back_main.users.user.repository.UserRepository;
import com.netcomp.back_main.users.session.api.request.RegisterRequest;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Service
public class AuthService {
    private final UserRepository users;
    private final RoleRepository roles;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
    public AuthService(UserRepository users, RoleRepository roles) { this.users = users; this.roles = roles; }
    @Transactional
    public User register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        if (users.existsByEmailIgnoreCase(email)) throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un usuario con ese correo.");
        if (request.password().getBytes(StandardCharsets.UTF_8).length > 72) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La contraseña no puede superar 72 bytes.");
        var role = roles.findById("ROLE_CUSTOMER").orElseThrow(() -> new IllegalStateException("Customer role is missing"));
        return users.save(new User(role, request.name().trim(), email, encoder.encode(request.password()), true));
    }
    @Transactional(readOnly = true)
    public User login(String email, String password) {
        User user = users.findByEmailIgnoreCase(email.trim()).orElse(null);
        if (user == null || !Boolean.TRUE.equals(user.getActive()) || password.getBytes(StandardCharsets.UTF_8).length > 72 || !encoder.matches(password, user.getPasswordHash()))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos, o cuenta desactivada.");
        user.getRole().getCode();
        return user;
    }
}
