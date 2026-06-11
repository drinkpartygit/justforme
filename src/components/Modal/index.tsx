import clsx from "clsx";
import { ReactNode, useCallback, useEffect, useRef, useState } from "react";

import Button from "../Button";

export interface ModalProps<T = null> {
  title?: string;
  children?: ReactNode;
  footer?: (onClose: () => void) => ReactNode;
  onClose?: () => void;
  onConfirm?: () => void;
  open?: boolean;
  fullscreen?: boolean;
  className?: string;
  showDefaultOkButton?: boolean;
  payload?: T;
  closeOnOutsideClick?: boolean;
  showCloseButton?: boolean; // 👈 NIEUW
}

export const MODAL_CLOSING_TIMEOUT = 200;

export function Modal<T>({
  title,
  children,
  footer,
  onClose = () => {},
  onConfirm,
  open = false,
  fullscreen = false,
  className,
  showDefaultOkButton = true,
  closeOnOutsideClick = false,
  showCloseButton = false, // 👈 default uit
}: ModalProps<T>) {
  const [isOpen, setIsOpen] = useState(open);
  const [isClosing, setIsClosing] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const modalClasses = clsx(
    "modal",
    {
      "modal--closing": isClosing,
      "modal--fullscreen": fullscreen,
    },
    className,
  );

  const handleClose = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsClosing(true);
    timeoutRef.current = setTimeout(() => {
      setIsClosing(false);
      setIsOpen(false);
      onClose();
      timeoutRef.current = null;
    }, MODAL_CLOSING_TIMEOUT);
  }, [onClose]);

  const handleConfirm = useCallback(() => {
    if (onConfirm) onConfirm();
    handleClose();
  }, [handleClose, onConfirm]);

  // Buitenklik
  useEffect(() => {
    if (!closeOnOutsideClick || !isOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        contentRef.current &&
        !contentRef.current.contains(event.target as Node)
      ) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeOnOutsideClick, handleClose, isOpen]);

  useEffect(() => {
    if (open) {
      setIsOpen(true);
      setIsClosing(false);
    } else {
      setIsClosing(true);
      timeoutRef.current = setTimeout(() => {
        setIsClosing(false);
        setIsOpen(false);
      }, MODAL_CLOSING_TIMEOUT);
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [open]);

  if (!isOpen) return null;

  return (
    <div className={modalClasses}>
      <div className="modal__content" ref={contentRef}>
        {showCloseButton && (
          <button
            type="button"
            className="modal__close"
            aria-label="Sluiten"
            onClick={handleClose}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        )}

        {title && <h2 className="modal__title">{title}</h2>}
        <div className="modal__body">{children}</div>

        {footer || showDefaultOkButton ? (
          <div className="modal__footer">
            {footer
              ? footer(handleClose)
              : showDefaultOkButton && (
                  <Button variant="primary" onClick={handleConfirm}>
                    Ok
                  </Button>
                )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
