import styles from "./Nav.module.css";

const NAV_LINKS: { href: string; label: string; className?: string }[] = [
  { href: "#problem", label: "왜 자동화?" },
  { href: "#process", label: "진행 방식" },
  { href: "#cases", label: "자동화 사례" },
  { href: "#built", label: "구축 사례" },
  { href: "#calculator", label: "시간 절감 계산" },
  { href: "#pricing", label: "요금" },
  { href: "#contact", label: "문의", className: styles.contact },
];

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#" className={styles.brand}>
          <span className={styles.brandMark}>공</span>
          <span>자동화공방</span>
        </a>
        <ul className={styles.links}>
          {NAV_LINKS.map(({ href, label, className }) => (
            <li key={href}>
              <a href={href} className={className}>{label}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
