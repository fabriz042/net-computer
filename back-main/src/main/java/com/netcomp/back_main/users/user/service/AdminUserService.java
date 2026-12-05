package com.netcomp.back_main.users.user.service;

import com.netcomp.back_main.users.user.api.request.AdminUserCreateRequest;
import com.netcomp.back_main.users.user.api.request.AdminUserUpdateRequest;
import com.netcomp.back_main.users.user.api.response.AdminUserResponse;
import com.netcomp.back_main.users.user.domain.Role;
import com.netcomp.back_main.users.user.domain.User;
import com.netcomp.back_main.users.user.repository.RoleRepository;
import com.netcomp.back_main.users.user.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class AdminUserService {
    // --- Constants ---
    private static final int MAX_PASSWORD_BYTES = 72;

    // --- Dependencies ---
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    // --- Constructor ---
    public AdminUserService(UserRepository userRepository, RoleRepository roleRepository) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
    }

    // --- Public operations ---
    public List<AdminUserResponse> getUsers() {
        return userRepository.findAllByOrderByNameAsc().stream().map(AdminUserResponse::from).toList();
    }

    @Transactional
    public AdminUserResponse createUser(AdminUserCreateRequest request) {
        String email = normalizeEmail(request.email());
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un usuario con ese correo.");
        }
        if (request.password().getBytes(StandardCharsets.UTF_8).length > MAX_PASSWORD_BYTES) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "La contraseña no puede superar 72 bytes.");
        }
        User user = new User(findRole(request.roleCode()), request.name().trim(), email, passwordEncoder.encode(request.password()), true);
        return AdminUserResponse.from(userRepository.save(user));
    }

    @Transactional
    public AdminUserResponse updateUser(UUID id, AdminUserUpdateRequest request) {
        User user = findUser(id);
        String email = normalizeEmail(request.email());
        if (userRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe un usuario con ese correo.");
        }
        user.setName(request.name().trim());
        user.setEmail(email);
        user.setRole(findRole(request.roleCode()));
        return AdminUserResponse.from(userRepository.save(user));
    }

    @Transactional
    public void deactivateUser(UUID id) {
        User user = findUser(id);
        user.setActive(false);
        userRepository.save(user);
    }

    // --- Private helpers ---
    private User findUser(UUID id) {
        return userRepository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "El usuario no existe."));
    }

    private Role findRole(String code) {
        return roleRepository.findById(code).orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "El rol no existe."));
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}
