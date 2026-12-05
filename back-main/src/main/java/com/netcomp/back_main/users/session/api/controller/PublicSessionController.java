package com.netcomp.back_main.users.session.api.controller;

import com.netcomp.back_main.users.session.api.request.*;
import com.netcomp.back_main.users.session.api.response.SessionResponse;
import com.netcomp.back_main.users.session.service.*;
import com.netcomp.back_main.users.user.domain.User;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class PublicSessionController {
    private final AuthService auth;
    private final JwtService jwt;
    private final boolean secureCookie;
    public PublicSessionController(AuthService auth, JwtService jwt, @Value("${AUTH_COOKIE_SECURE}") boolean secureCookie) { this.auth=auth; this.jwt=jwt; this.secureCookie=secureCookie; }
    @PostMapping("/register")
    public ResponseEntity<SessionResponse> register(@Valid @RequestBody RegisterRequest request) { return response(auth.register(request), HttpStatus.CREATED); }
    @PostMapping("/login")
    public ResponseEntity<SessionResponse> login(@Valid @RequestBody LoginRequest request) { return response(auth.login(request.email(), request.password()), HttpStatus.OK); }
    @PostMapping("/logout")
    public ResponseEntity<Void> logout() { return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, cookie("", 0).toString()).build(); }
    private ResponseEntity<SessionResponse> response(User user, HttpStatus status) { return ResponseEntity.status(status).header(HttpHeaders.SET_COOKIE, cookie(jwt.issue(user.getId()), 86400).toString()).body(SessionResponse.from(user)); }
    private ResponseCookie cookie(String value, long maxAge) { return ResponseCookie.from("netcomp_session", value).httpOnly(true).secure(secureCookie).sameSite("Lax").path("/").maxAge(maxAge).build(); }
}
