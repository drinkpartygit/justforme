"use client";

import clsx from "clsx";
import { CSSProperties, FunctionComponent, ReactNode } from "react";

import { AnimationType, useTransitionRoute } from "@/hooks/useTransitionRoute";

export interface CommonButtonProps {
  variant?:
    | "primary"
    | "secondary"
    | "tertiary"
    | "clean"
    | "success"
    | "danger";
  children?: ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  spread?: boolean;
  className?: string;
  icon?: ReactNode;
  contentAlign?: "left" | "center" | "right" | "space-between";
  iconPosition?: "left" | "right";
  href?: string;
  navigateBack?: boolean;
  type?: "button" | "submit" | "reset";
  isLoading?: boolean;
  navigateAnimation?: AnimationType;
  cleanStyle?: boolean;
  pressed?: boolean;
  size?: "small" | "medium" | "large";
}

export type TertiaryButtonProps = CommonButtonProps & {
  variant: "tertiary";
  borderColor?: string;
  textColor?: string;
};

export type ButtonProps = CommonButtonProps | TertiaryButtonProps;

const Button: FunctionComponent<ButtonProps> = ({
  children,
  variant = "primary",
  disabled,
  onClick,
  spread,
  icon,
  iconPosition = "left",
  contentAlign = "center",
  className,
  href,
  navigateAnimation = "slide-left",
  type,
  isLoading,
  borderColor,
  textColor,
  navigateBack,
  cleanStyle,
  pressed,
  size = "medium",
}: ButtonProps & {
  borderColor?: string;
  textColor?: string;
}) => {
  const { push, back } = useTransitionRoute();
  const baseButtonClasses = clsx(
    "button",
    `button--${variant}`,
    `button--align-${contentAlign}`,
    `button--${size}`,
    {
      "button--spread": spread,
      "button--icon-only": !children && icon,
      "button--pressed": pressed,
    },
  );

  const buttonClasses = clsx(cleanStyle ? "" : baseButtonClasses, className);

  const baseProps = {
    className: buttonClasses,
    style:
      variant === "tertiary"
        ? ({
            "--tertiary-border-color": borderColor,
            "--tertiary-text-color": textColor,
          } as CSSProperties)
        : {},
    type: type,
  } as ButtonProps;

  const handleClick = () => {
    onClick?.();
    if (href) push(href, navigateAnimation);
    else if (navigateBack) back(navigateAnimation);
  };

  const iconElement = isLoading ? <span className="loader" /> : icon;

  const content = (
    <>
      {iconPosition === "left" ? iconElement : null}
      {children}
      {iconPosition === "right" ? iconElement : null}
    </>
  );

  return (
    <button
      {...baseProps}
      disabled={isLoading || disabled}
      onClick={handleClick}
    >
      {content}
    </button>
  );
};

export default Button;
