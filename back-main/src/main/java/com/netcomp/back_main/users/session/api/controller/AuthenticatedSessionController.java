package com.netcomp.back_main.users.session.api.controller;
import com.netcomp.back_main.users.session.api.response.SessionResponse;
import com.netcomp.back_main.users.user.domain.User;
import com.netcomp.back_main.users.user.repository.UserRepository;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import java.util.UUID;
@RestController
@RequestMapping("/auth")
public class AuthenticatedSessionController {
 private final UserRepository users;
 public AuthenticatedSessionController(UserRepository users) { this.users=users; }
 @GetMapping("/me")
 public SessionResponse me(@AuthenticationPrincipal UUID id) { User user=users.findById(id).orElseThrow(); return SessionResponse.from(user); }
}
