"use client";

import { useState } from "react";
import AuthForm from "@/app/components/auth/auth-form";
import Dialog from "@/app/components/ui/dialog";

interface AuthDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function AuthDialog({ open, onClose }: AuthDialogProps) {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const close = () => {
    setIsRegisterOpen(false);
    onClose();
  };

  return <>
    <Dialog open={open} title="Iniciar sesión" centeredTitle closeOnEscape={!isRegisterOpen} onClose={close}>
      <AuthForm mode="login" inDialog onSwitchMode={() => setIsRegisterOpen(true)} />
    </Dialog>
    <Dialog open={open && isRegisterOpen} title="Crear cuenta" centeredTitle onClose={() => setIsRegisterOpen(false)}>
      <AuthForm mode="register" inDialog onSwitchMode={() => setIsRegisterOpen(false)} />
    </Dialog>
  </>;
}
