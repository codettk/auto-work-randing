import type { HTMLAttributes, ReactNode } from "react";

interface WrapperProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export default function Wrapper({ children, className = "", ...props }: WrapperProps) {
  return (
    <div className={["wrap", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}
