"use client";

import { createContext, useContext, useState, useMemo, useCallback } from "react";

type ContactModalContextType = {
  isOpen: boolean;
  /** Service checked in the form when the modal opens, if any. */
  preset: string | null;
  openModal: () => void;
  openModalWith: (service: string) => void;
  closeModal: () => void;
};

const ContactModalContext = createContext<ContactModalContextType | null>(null);

export function ContactModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preset, setPreset] = useState<string | null>(null);

  const openModal = useCallback(() => {
    setPreset(null);
    setIsOpen(true);
  }, []);
  const openModalWith = useCallback((service: string) => {
    setPreset(service);
    setIsOpen(true);
  }, []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, preset, openModal, openModalWith, closeModal }),
    [isOpen, preset, openModal, openModalWith, closeModal],
  );

  return <ContactModalContext.Provider value={value}>{children}</ContactModalContext.Provider>;
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) throw new Error("useContactModal must be used within ContactModalProvider");
  return ctx;
}
