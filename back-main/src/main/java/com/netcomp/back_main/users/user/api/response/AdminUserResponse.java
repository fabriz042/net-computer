package com.netcomp.back_main.users.user.api.response;

import com.netcomp.back_main.users.user.domain.User;
import java.time.Instant;
import java.util.UUID;

public record AdminUserResponse(UUID id, String name, String email, String roleCode, String roleName, boolean active, Instant createdAt) {
    public static AdminUserResponse from(User user) {
        return new AdminUserResponse(user.getId(), user.getName(), user.getEmail(), user.getRole().getCode(), user.getRole().getName(), user.getActive(), user.getCreatedAt());
    }
}
