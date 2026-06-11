/* global React, RamperLogo, CONTAINER */

function Footer() {
  const links = [
    { label: "Política de privacidade", href: "#" },
    { label: "Termos de uso",           href: "#" },
    { label: "ramper.com.br",           href: "#" },
  ];
  return (
    <footer style={{ background: "#0F2138" }}>
      <div style={{ ...CONTAINER, padding: "36px 32px", display: "flex",
        alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
        <RamperLogo color="#fff" height={24} />
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={e => e.preventDefault()}
              style={{ fontSize: 13, color: "rgba(255,255,255,0.48)", textDecoration: "none",
                transition: "color 160ms" }}
              onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.8)"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.48)"}>
              {l.label}
            </a>
          ))}
        </div>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>© 2026 Ramper</span>
      </div>
    </footer>
  );
}

Object.assign(window, { Footer });
