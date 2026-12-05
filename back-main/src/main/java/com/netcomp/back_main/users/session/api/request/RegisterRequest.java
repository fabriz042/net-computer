package com.netcomp.back_main.users.session.api.request;
import jakarta.validation.constraints.*;
public record RegisterRequest(
 @NotBlank(message="El nombre es obligatorio") @Size(max=100) String name,
 @NotBlank(message="El correo es obligatorio") @Email(message="El correo no es válido") @Size(max=100) String email,
 @NotBlank(message="La contraseña es obligatoria") @Size(min=8,max=72,message="La contraseña debe tener entre 8 y 72 caracteres") String password) {}
