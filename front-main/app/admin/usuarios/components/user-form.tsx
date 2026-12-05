"use client";

import { useState } from "react";
import Button from "@/app/components/ui/button";
import InputField from "@/app/components/ui/input-field";
import { createAdminUser, updateAdminUser } from "@/app/modules/users/user/services/admin-user.service";
import type { AdminUser } from "@/app/modules/users/user/types/admin-user.type";
import { getApiErrorMessage } from "@/app/modules/catalog/utils/api-error-message";

interface UserFormProps {
  user: AdminUser | null;
  onCancel: () => void;
  onSaved: (message: string) => void;
}

export default function UserForm({ user, onCancel, onSaved }: UserFormProps) {
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [roleCode, setRoleCode] = useState(user?.roleCode ?? "ROLE_CUSTOMER");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    if (!name.trim() || !email.trim() || (!user && password.length < 8)) {
      setError("Completa el nombre y el correo. La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    setIsSaving(true);
    setError("");
    try {
      const request = { name: name.trim(), email: email.trim(), roleCode };
      if (user) await updateAdminUser(user.id, request);
      else await createAdminUser({ ...request, password });
      onSaved(user ? "Usuario actualizado correctamente." : "Usuario creado correctamente.");
    } catch (err) {
      setError(getApiErrorMessage(err, "No se pudo guardar el usuario. Revisa los datos e inténtalo de nuevo.", "Ya existe un usuario con ese correo."));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mt-5 space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <InputField id="user-name" label="Nombre" maxLength={100} required value={name} onValueChange={setName} />
        <InputField id="user-email" label="Correo" type="email" maxLength={100} required value={email} onValueChange={setEmail} />
        {!user && <InputField id="user-password" label="Contraseña" type="password" maxLength={72} required value={password} onValueChange={setPassword} />}
        <div>
          <label htmlFor="user-role" className="mb-1 block text-sm font-medium text-gray-700">Rol</label>
          <select id="user-role" value={roleCode} onChange={(event) => setRoleCode(event.target.value)} className="w-full px-3 py-2 text-sm text-gray-900 rounded-lg border border-gray-300 bg-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200">
            <option value="ROLE_CUSTOMER">Cliente</option>
            <option value="ROLE_ADMIN">Administrador</option>
          </select>
        </div>
      </div>
      {error && <p className="m-0 text-sm text-red-700" role="alert">{error}</p>}
      <div className="flex justify-end gap-2 border-t border-[#e0e6ef] pt-4">
        <Button type="button" size="small" variant="outline" disabled={isSaving} onClick={onCancel}>Cancelar</Button>
        <Button type="button" size="small" disabled={isSaving} onClick={() => void handleSave()}>{isSaving ? "Guardando..." : "Guardar"}</Button>
      </div>
    </div>
  );
}
