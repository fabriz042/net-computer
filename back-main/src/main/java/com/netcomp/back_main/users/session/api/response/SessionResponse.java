package com.netcomp.back_main.users.session.api.response;
import com.netcomp.back_main.users.user.domain.User;
import java.util.UUID;
public record SessionResponse(UUID id, String name, String email, String roleCode) {
 public static SessionResponse from(User user) { return new SessionResponse(user.getId(), user.getName(), user.getEmail(), user.getRole().getCode()); }
}
