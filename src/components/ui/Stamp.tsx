import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Stamp.module.css";

interface StampProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

export default function Stamp({ children, className = "", ...props }: StampProps) {
  return (
    <span className={[styles.stamp, className].filter(Boolean).join(" ")} {...props}>
      {children}
    </span>
  );
}
