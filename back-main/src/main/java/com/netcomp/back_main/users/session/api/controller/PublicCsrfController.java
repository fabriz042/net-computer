package com.netcomp.back_main.users.session.api.controller;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;
@RestController
public class PublicCsrfController {
 @GetMapping("/auth/csrf")
 public CsrfToken csrf(CsrfToken token) { return token; }
}
