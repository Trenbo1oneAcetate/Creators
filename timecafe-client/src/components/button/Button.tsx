import type { ReactNode } from "react";
import "./Button.css";

type TButtonProps = {
  children?: ReactNode;
  type?: "transparent" | "solid";
  size?: "16" | "22";
  onClick?: () => void;
  disabled?: boolean;
};

export default function Button({
  children,
  onClick,
  type = "transparent",
  size = "16",
  disabled,
}: TButtonProps) {
  const buttonClass = `button button-${type} button-size-${size}`;
  return (
    <button className={buttonClass} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
