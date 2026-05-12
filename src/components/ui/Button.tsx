import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "default" | "primary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  wide?: boolean;
  children: ReactNode;
}

export default function Button({
  variant = "default",
  wide = false,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const variantClass = variant === "primary" ? styles.primary : variant === "ghost" ? styles.ghost : "";
  const wideClass = wide ? styles.wide : "";
  return (
    <button
      className={[styles.btn, variantClass, wideClass, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
