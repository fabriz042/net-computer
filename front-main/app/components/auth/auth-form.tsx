"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import Button from "@/app/components/ui/button";
import InputField from "@/app/components/ui/input-field";
import { getApiErrorMessage } from "@/app/modules/catalog/utils/api-error-message";
import { readGuestItems, writeGuestItems } from "@/app/modules/users/cart/services/guest-cart.storage";
import { mergeCart } from "@/app/modules/users/cart/services/cart.service";
import { login, register } from "@/app/modules/users/session/services/session.service";

interface AuthFormProps {
  mode: "login" | "register";
  inDialog?: boolean;
  onSwitchMode?: () => void;
}

export default function AuthForm({ mode, inDialog = false, onSwitchMode }: AuthFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const isRegister = mode === "register";
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(""); setIsSaving(true);
    try {
      if (isRegister) await register(name, email, password);
      else await login(email, password);
      const guestItems = readGuestItems();
      if (guestItems.length) {
        try {
          await mergeCart({ items: guestItems.map((item) => ({ productId: item.productId, quantity: item.quantity })) });
          writeGuestItems([]);
        } catch {
          window.alert("La sesión se inició, pero no se pudo unir el carrito. Tus productos siguen guardados en este navegador.");
        }
      }
      window.location.assign("/");
    } catch (err) { setError(getApiErrorMessage(err, "No se pudo iniciar sesión. Revisa los datos e inténtalo de nuevo.", "Ya existe un usuario con ese correo.")); setIsSaving(false); }
  };
  return <div className={inDialog ? "mt-4" : "mx-auto w-full max-w-md px-4 py-12"}>
    {!inDialog && <h1 className="mb-6 text-2xl font-bold">{isRegister ? "Crear cuenta" : "Iniciar sesión"}</h1>}
    <form onSubmit={(event) => void submit(event)} className="space-y-4">
      {isRegister && <InputField id="auth-name" label="Nombre" value={name} onValueChange={setName} maxLength={100} required />}
      <InputField id={`${mode}-email`} label="Correo" type="email" value={email} onValueChange={setEmail} maxLength={100} required />
      <InputField id={`${mode}-password`} label="Contraseña" type="password" value={password} onValueChange={setPassword} maxLength={72} required />
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={isSaving}>{isSaving ? "Ingresando..." : isRegister ? "Crear cuenta" : "Ingresar"}</Button>
    </form>
    <p className="mt-5 text-center text-sm">{isRegister ? "¿Ya tienes una cuenta? " : "¿No tienes una cuenta? "}{onSwitchMode ? <button type="button" className="cursor-pointer font-semibold underline" onClick={onSwitchMode}>{isRegister ? "Inicia sesión" : "Regístrate"}</button> : <Link className="cursor-pointer font-semibold underline" href={`${isRegister ? "/login" : "/registro"}${typeof window !== "undefined" ? window.location.search : ""}`}>{isRegister ? "Inicia sesión" : "Regístrate"}</Link>}</p>
  </div>;
}
