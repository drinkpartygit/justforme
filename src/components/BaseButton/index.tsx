"use client";

import React from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { useTransitionRoute } from "@/hooks/useTransitionRoute";

type BaseButtonProps = {
  children: React.ReactNode;
  href?: string; // optioneel: voor navigatie
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

const BaseButton: React.FC<BaseButtonProps> = ({
  children,
  href,
  onClick,
  className,
  disabled = false,
  type = "button",
}) => {
  const router = useTransitionRoute();

  const handleClick = () => {
    if (disabled) return;
    if (href) {
      router.push(href);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={clsx(
        "flex items-center justify-center rounded-lg active:scale-95 transition shadow-[inset_0_-2px_4px_rgba(0,0,0,0.25)]",
        "disabled:opacity-50 disabled:pointer-events-none",
        className,
      )}
    >
      {children}
    </button>
  );
};

export default BaseButton;
