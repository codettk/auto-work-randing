"use client";

import styles from "./RangeInput.module.css";

interface RangeInputProps {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}

export default function RangeInput({
  label, unit, value, min, max, step, onChange, format,
}: RangeInputProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <span className={styles.labelText}>{label}</span>
        <span className={styles.value}>
          {format ? format(value) : value}
          <span className={styles.unit}>{unit}</span>
        </span>
      </div>
      <input
        type="range"
        className={styles.range}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
