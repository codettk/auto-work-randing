import type { HTMLAttributes } from "react";
import styles from "./Tape.module.css";

interface TapeProps extends HTMLAttributes<HTMLDivElement> {
  rotate?: string;
}

export default function Tape({ rotate, className = "", style, ...props }: TapeProps) {
  return (
    <div
      className={[styles.tape, className].filter(Boolean).join(" ")}
      style={{ ...(rotate ? { transform: `rotate(${rotate})` } : {}), ...style }}
      {...props}
    />
  );
}
