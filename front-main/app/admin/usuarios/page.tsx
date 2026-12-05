"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { FiEdit2, FiPlus, FiUserX } from "react-icons/fi";
import UserForm from "@/app/admin/usuarios/components/user-form";
import Button from "@/app/components/ui/button";
import DataTable, { type DataTableColumn } from "@/app/components/ui/data-table";
import Dialog from "@/app/components/ui/dialog";
import SearchInput from "@/app/components/ui/search-input";
import Snackbar, { type SnackbarType } from "@/app/components/ui/snackbar";
import { deactivateAdminUser, listAdminUsers } from "@/app/modules/users/user/services/admin-user.service";
import type { AdminUser } from "@/app/modules/users/user/types/admin-user.type";
import { getApiErrorMessage } from "@/app/modules/catalog/utils/api-error-message";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<AdminUser | null>(null);
  const [userToDeactivate, setUserToDeactivate] = useState<AdminUser | null>(null);
  const [isDeactivating, setIsDeactivating] = useState(false);
  const [deactivateError, setDeactivateError] = useState("");
  const [snackbar, setSnackbar] = useState<{ type: SnackbarType; text: string } | null>(null);

  const loadUsers = useCallback(async () => {
    setIsLoading(true);
    setHasError(false);
    try { setUsers(await listAdminUsers()); }
    catch { setHasError(true); setUsers([]); }
    finally { setIsLoading(false); }
  }, []);

  useEffect(() => {
    let cancelled = false;
    listAdminUsers()
      .then((result) => { if (!cancelled) setUsers(result); })
      .catch(() => { if (!cancelled) setHasError(true); })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const columns = useMemo<DataTableColumn<AdminUser>[]>(() => [
    { id: "name", label: "Nombre", render: (user) => <span className="break-words font-medium">{user.name}</span> },
    { id: "email", label: "Correo", width: "wide", render: (user) => <span className="break-all">{user.email}</span> },
    { id: "role", label: "Rol", width: "medium", render: (user) => user.roleName },
    { id: "active", label: "Estado", width: "narrow", render: (user) => user.active ? "Activo" : "Inactivo" },
    { id: "actions", label: "Acciones", width: "narrow", align: "center", render: (user) => (
      <div className="flex items-center justify-center gap-2">
        <button type="button" aria-label={`Editar ${user.name}`} onClick={() => { setUserToEdit(user); setIsFormOpen(true); }} className="inline-flex h-7 w-7 items-center justify-center text-[#647895] rounded transition hover:bg-slate-100 hover:text-[#111827]"><FiEdit2 aria-hidden="true" /></button>
        {user.active && <button type="button" aria-label={`Desactivar ${user.name}`} onClick={() => { setDeactivateError(""); setUserToDeactivate(user); }} className="inline-flex h-7 w-7 items-center justify-center text-red-500 rounded transition hover:bg-red-50 hover:text-red-700"><FiUserX aria-hidden="true" /></button>}
      </div>
    ) },
  ], []);

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return users.filter((user) => `${user.name} ${user.email}`.toLocaleLowerCase().includes(term));
  }, [users, search]);

  const handleDeactivate = async () => {
    if (!userToDeactivate) return;
    setIsDeactivating(true);
    setDeactivateError("");
    try {
      await deactivateAdminUser(userToDeactivate.id);
      setUserToDeactivate(null);
      setSnackbar({ type: "success", text: "Usuario desactivado correctamente." });
      await loadUsers();
    } catch (error) {
      setDeactivateError(getApiErrorMessage(error, "No se pudo desactivar el usuario. Inténtalo de nuevo."));
    } finally { setIsDeactivating(false); }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-126px)] w-full max-w-[1200px] flex-col">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <h1 className="m-0 text-2xl font-bold leading-tight tracking-tight text-[#111827]">Gestión de Usuarios</h1>
        <Button type="button" onClick={() => { setUserToEdit(null); setIsFormOpen(true); }}><FiPlus aria-hidden="true" className="h-3.5 w-3.5" />Nuevo Usuario</Button>
      </div>
      {snackbar && <Snackbar key={`${snackbar.type}-${snackbar.text}`} type={snackbar.type} text={snackbar.text} />}
      <div className="mt-5"><SearchInput id="user-search" label="Buscar usuarios por nombre o correo" placeholder="Buscar por nombre o correo..." value={search} onValueChange={setSearch} /></div>
      {hasError && <div className="mt-4 flex justify-between gap-3 px-4 py-3 text-sm text-red-700 rounded-md border border-red-200 bg-red-50" role="alert"><span>No se pudieron cargar los usuarios.</span><button type="button" className="font-semibold underline" onClick={() => void loadUsers()}>Reintentar</button></div>}
      <DataTable columns={columns} rows={isLoading ? [] : filteredUsers} getRowKey={(user) => user.id} summary={isLoading ? "Cargando usuarios..." : `Mostrando ${filteredUsers.length} de ${users.length} usuarios registrados`} currentPage={1} pageCount={1} emptyMessage={hasError ? "Error al consultar los usuarios." : "No hay usuarios que mostrar."} isLoading={isLoading} loadingMessage="Cargando usuarios..." showPagination={false} />
      <Dialog open={isFormOpen} title={userToEdit ? "Editar Usuario" : "Nuevo Usuario"} onClose={() => setIsFormOpen(false)}>
        <UserForm key={userToEdit?.id ?? "new"} user={userToEdit} onCancel={() => setIsFormOpen(false)} onSaved={(message) => { setIsFormOpen(false); setSnackbar({ type: "success", text: message }); void loadUsers(); }} />
      </Dialog>
      <Dialog open={userToDeactivate !== null} title="Desactivar Usuario" onClose={() => { if (!isDeactivating) setUserToDeactivate(null); }}>
        <div className="mt-4 space-y-4">
          <p className="m-0 text-sm text-[#344054]">¿Seguro que deseas desactivar a <strong>{userToDeactivate?.name}</strong>? Se conservarán sus pedidos y carrito.</p>
          {deactivateError && <p className="m-0 text-sm text-red-700" role="alert">{deactivateError}</p>}
          <div className="flex justify-end gap-2 border-t border-[#e0e6ef] pt-4">
            <Button type="button" size="small" variant="outline" disabled={isDeactivating} onClick={() => setUserToDeactivate(null)}>Cancelar</Button>
            <Button type="button" size="small" disabled={isDeactivating} onClick={() => void handleDeactivate()}>{isDeactivating ? "Desactivando..." : "Desactivar"}</Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
