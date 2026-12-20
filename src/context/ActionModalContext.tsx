import React, { createContext, useContext, useState } from 'react';
import { WhatsAppConfirmationDetails } from '../config/site';

type ModalState =
  | { type: 'closed' }
  | { type: 'tally-info' }
  | { type: 'whatsapp-preview'; customMessage?: string; details?: WhatsAppConfirmationDetails };

interface ActionModalContextValue {
  modalState: ModalState;
  openTallyFallback: () => void;
  openWhatsAppFallback: (customMessage?: string, details?: WhatsAppConfirmationDetails) => void;
  closeModal: () => void;
}

const ActionModalContext = createContext<ActionModalContextValue | null>(null);

export function ActionModalProvider({ children }: { children: React.ReactNode }) {
  const [modalState, setModalState] = useState<ModalState>({ type: 'closed' });

  const openTallyFallback = () => setModalState({ type: 'tally-info' });
  const openWhatsAppFallback = (
    customMessage?: string,
    details?: WhatsAppConfirmationDetails
  ) => setModalState({ type: 'whatsapp-preview', customMessage, details });
  const closeModal = () => setModalState({ type: 'closed' });

  return (
    <ActionModalContext.Provider
      value={{ modalState, openTallyFallback, openWhatsAppFallback, closeModal }}
    >
      {children}
    </ActionModalContext.Provider>
  );
}

export function useActionModal() {
  const ctx = useContext(ActionModalContext);
  if (!ctx) {
    throw new Error('useActionModal must be used inside ActionModalProvider');
  }
  return ctx;
}
