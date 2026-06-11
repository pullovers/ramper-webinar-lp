/* global React */
const { useState, useEffect, useRef } = React;

function RamperLogo({ color = "#172F57", height = 26 }) {
  const white = ["#fff", "#ffffff", "white"].includes(String(color).toLowerCase());
  const src = white ? "assets/ramper-logo-white.svg" : "assets/ramper-logo.svg";
  return <img src={src} alt="Ramper" style={{ height, width: "auto", display: "block" }} />;
}

function Button({ children, variant = "primary", size = "md", full = false, onClick, type = "button", style }) {
  const [hov, setHov] = useState(false);
  const [press, setPress] = useState(false);
  const H = { sm: 40, md: 52, lg: 58 };
  const F = { sm: 14, md: 16, lg: 17 };
  const P = { sm: 18, md: 28, lg: 34 };
  const base = {
    fontFamily: "inherit", fontWeight: 700, fontSize: F[size],
    height: H[size], padding: `0 ${P[size]}px`, borderRadius: 999,
    cursor: "pointer", transition: "all 180ms cubic-bezier(0.4,0,0.2,1)",
    border: 0, width: full ? "100%" : "auto",
    transform: press ? "scale(0.97)" : hov ? "translateY(-1px)" : "none",
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    gap: 8, whiteSpace: "nowrap",
  };
  const V = {
    primary: { background: hov ? "#1FA463" : "#30C878", color: "#fff", boxShadow: press ? "none" : "0 12px 28px rgba(48,200,120,0.28)" },
    secondary: { background: "#fff", color: "#1FA463", border: "2px solid #30C878" },
    ghost: { background: hov ? "rgba(48,200,120,0.08)" : "transparent", color: "#1FA463" },
    darkOutline: { background: hov ? "rgba(255,255,255,0.1)" : "transparent", color: "#fff", border: "1.5px solid rgba(255,255,255,0.38)" },
  };
  return (
    <button type={type} style={{ ...base, ...V[variant], ...style }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => { setHov(false); setPress(false); }}
      onMouseDown={() => setPress(true)} onMouseUp={() => setPress(false)} onClick={onClick}>
      {children}
    </button>
  );
}

function Badge({ children, tone = "green", live = false, style }) {
  const T = {
    green:      { background: "#E9FAF0", color: "#1FA463" },
    navy:       { background: "#EDF3FA", color: "#172F57" },
    pink:       { background: "#FCE8F0", color: "#E01E5A" },
    solidGreen: { background: "#30C878", color: "#fff" },
    onDark:     { background: "rgba(255,255,255,0.12)", color: "#fff" },
  };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 7, height: 34,
      padding: "0 16px", borderRadius: 999, fontSize: 14, fontWeight: 700, ...T[tone], ...style }}>
      {live && (
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#E01E5A",
          boxShadow: "0 0 0 4px rgba(224,30,90,0.2)",
          animation: "pulseLive 2s ease-in-out infinite" }} />
      )}
      {children}
    </span>
  );
}

function Eyebrow({ children, onDark = false }) {
  return (
    <span style={{ display: "inline-block", padding: "8px 16px", borderRadius: 999,
      background: onDark ? "rgba(48,200,120,0.16)" : "#E9FAF0",
      color: onDark ? "#30C878" : "#1FA463", fontSize: 14, fontWeight: 700, letterSpacing: "0.01em" }}>
      {children}
    </span>
  );
}

function Icon({ name, size = 20, color = "#5D6B7A", strokeWidth = 1.75 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = "";
    const el = document.createElement("i");
    el.setAttribute("data-lucide", name);
    ref.current.appendChild(el);
    window.lucide.createIcons({
      attrs: { width: size, height: size, stroke: color, "stroke-width": strokeWidth },
      nameAttr: "data-lucide",
    });
  }, [name, size, color, strokeWidth]);
  return <span ref={ref} style={{ display: "inline-flex", width: size, height: size, flexShrink: 0 }} />;
}

function Field({ label, placeholder, type = "text", value, onChange, options }) {
  const [focus, setFocus] = useState(false);
  const bs = {
    width: "100%", boxSizing: "border-box", height: 46, padding: "0 14px",
    borderRadius: 10, border: "1px solid " + (focus ? "#30C878" : "#D8E0EA"),
    background: focus ? "#fff" : "#F7F9FC",
    boxShadow: focus ? "0 0 0 4px rgba(48,200,120,0.35)" : "none",
    fontFamily: "inherit", fontSize: 15, color: "#101828", outline: "none",
    transition: "all 150ms",
  };
  return (
    <label style={{ display: "block" }}>
      <span style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#5D6B7A",
        marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.05em" }}>
        {label}
      </span>
      {options ? (
        <select value={value} onChange={onChange}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{ ...bs, appearance: "none", cursor: "pointer",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%235D6B7A' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: 40 }}>
          <option value="">Selecione...</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} placeholder={placeholder} value={value} onChange={onChange}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={bs} />
      )}
    </label>
  );
}

const CONTAINER = { maxWidth: 1180, margin: "0 auto", padding: "0 32px" };

Object.assign(window, { RamperLogo, Button, Badge, Eyebrow, Icon, Field, CONTAINER });
