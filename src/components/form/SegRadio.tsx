"use client";

import styles from "./SegRadio.module.css";

interface SegRadioProps {
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}

export default function SegRadio({ options, value, onChange }: SegRadioProps) {
  return (
    <div className={styles.group}>
      {options.map((o) => (
        <button
          type="button"
          key={o}
          onClick={() => onChange(o)}
          className={[styles.option, o === value ? styles.active : ""].filter(Boolean).join(" ")}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
