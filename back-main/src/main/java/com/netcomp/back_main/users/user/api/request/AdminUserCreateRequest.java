package com.netcomp.back_main.users.user.api.request;

import jakarta.validation.constraints.*;

public record AdminUserCreateRequest(
        @NotBlank(message = "El nombre es obligatorio") @Size(max = 100, message = "El nombre no puede superar 100 caracteres") String name,
        @NotBlank(message = "El correo es obligatorio") @Email(message = "El correo no es válido") @Size(max = 100, message = "El correo no puede superar 100 caracteres") String email,
        @NotBlank(message = "La contraseña es obligatoria")
        @Size(min = 8, max = 72, message = "La contraseña debe tener entre 8 y 72 caracteres") String password,
        @NotBlank(message = "El rol es obligatorio") String roleCode
) {}
