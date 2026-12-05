package com.netcomp.back_main.users.session.api.request;
import jakarta.validation.constraints.*;
public record LoginRequest(@NotBlank @Email @Size(max=100) String email, @NotBlank @Size(max=72) String password) {}
