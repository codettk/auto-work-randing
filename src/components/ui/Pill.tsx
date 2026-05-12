import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Pill.module.css";

interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export default function Pill({ children, className = "", ...props }: PillProps) {
  return (
    <span className={[styles.pill, className].filter(Boolean).join(" ")} {...props}>
      {children}
    </span>
  );
}
