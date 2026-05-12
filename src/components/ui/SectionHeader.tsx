import type { ReactNode } from "react";
import Stamp from "./Stamp";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  stamp: string;
  title: ReactNode;
  description?: ReactNode;
}

export default function SectionHeader({ stamp, title, description }: SectionHeaderProps) {
  return (
    <div className={styles.head}>
      <div>
        <Stamp>{stamp}</Stamp>
        <h2 className={styles.h2}>{title}</h2>
      </div>
      {description && <p className={styles.desc}>{description}</p>}
    </div>
  );
}
