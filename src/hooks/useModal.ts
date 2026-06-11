import { useState } from "react";

import { MODAL_CLOSING_TIMEOUT } from "@/components/Modal";

export type OpenModalHandler<TPayload> = (
  payload?: TPayload,
) => void;

export type CloseModalHandler = (callback?: () => void) => void;

export interface ModalProps<TPayload> {
  open: boolean;
  onClose: CloseModalHandler;
  payload: TPayload | undefined;
}

export interface UseModalResult<TPayload> {
  isOpen: boolean;
  openModal: OpenModalHandler<TPayload>;
  closeModal: CloseModalHandler;
  modalProps: ModalProps<TPayload>;
}

export function useModal<TPayload = unknown>(): UseModalResult<TPayload> {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [payload, setPayload] = useState<TPayload | undefined>(undefined);

  const openModal: OpenModalHandler<TPayload> = (payloadData) => {
    setIsOpen(true);
    setPayload(payloadData);
  };

  const closeModal: CloseModalHandler = (callback) => {
    setIsOpen(false);
    if (callback) {
      globalThis.setTimeout(() => {
        callback();
      }, MODAL_CLOSING_TIMEOUT); // Delay to allow closing animation
    }
  };

  return {
    isOpen,
    openModal,
    closeModal,
    modalProps: {
      open: isOpen,
      onClose: closeModal,
      payload,
    },
  };
}
