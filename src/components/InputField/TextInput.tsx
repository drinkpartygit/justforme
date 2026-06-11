import { ChangeEvent, forwardRef, InputHTMLAttributes, ReactNode } from "react";

import Button from "../Button";

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  type?: "text" | "password" | "email";
  placeholder?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  actionIcon?: ReactNode;
  actionOnClick?: () => void;
}

const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      type = "text",
      placeholder,
      onChange,
      value,
      disabled = false,
      name,
      id,
      actionIcon,
      actionOnClick,
      ...rest
    },
    ref,
  ) => {
    return (
      <div className="input-text">
        <input
          ref={ref}
          name={name}
          id={id}
          type={type}
          placeholder={placeholder}
          onChange={onChange}
          value={value}
          disabled={disabled}
          {...rest}
        />
        {actionIcon && actionOnClick && (
          <Button
            className="input__action"
            icon={actionIcon}
            variant="clean"
            type="button"
            onClick={actionOnClick}
          />
        )}
      </div>
    );
  },
);
TextInput.displayName = "TextInput";

export default TextInput;
