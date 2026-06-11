import { FunctionComponent, ReactNode } from "react";

export interface InputFieldProps {
  labelText?: string;
  children?: ReactNode;
  htmlFor?: string;
}

const InputField: FunctionComponent<InputFieldProps> = ({
  labelText,
  children,
  htmlFor,
}) => {
  return (
    <div className="input-field">
      {labelText ? <label htmlFor={htmlFor}>{labelText}</label> : null}
      {children}
    </div>
  );
};

export default InputField;
