import type { HTMLAttributes } from "react";
import styles from "./StitchDivider.module.css";

export default function StitchDivider({ className = "", ...props }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={[styles.stitch, className].filter(Boolean).join(" ")} {...props} />;
}
