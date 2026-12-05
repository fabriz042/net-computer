package com.netcomp.back_main.users.user.api.request;

import jakarta.validation.constraints.*;

public record AdminUserUpdateRequest(
        @NotBlank(message = "El nombre es obligatorio") @Size(max = 100, message = "El nombre no puede superar 100 caracteres") String name,
        @NotBlank(message = "El correo es obligatorio") @Email(message = "El correo no es válido") @Size(max = 100, message = "El correo no puede superar 100 caracteres") String email,
        
        @NotBlank(message = "El rol es obligatorio") String roleCode
) {}
