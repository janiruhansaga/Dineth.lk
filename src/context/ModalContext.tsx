"use client";
import React, { createContext, useContext, useState } from "react";

interface ModalContextType {
  isPickupModalOpen: boolean;
  openPickupModal: () => void;
  closePickupModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isPickupModalOpen, setIsPickupModalOpen] = useState(false);

  const openPickupModal = () => setIsPickupModalOpen(true);
  const closePickupModal = () => setIsPickupModalOpen(false);

  return (
    <ModalContext.Provider value={{ isPickupModalOpen, openPickupModal, closePickupModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
