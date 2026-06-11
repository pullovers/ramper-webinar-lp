// Tweaks panel — internal design review tool
function useTweaks(defaults) {
  const [state, setState] = React.useState(defaults);
  const set = (key, value) => setState(prev => ({ ...prev, [key]: value }));
  return [state, set];
}

function TweaksPanel({ children }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{
      position: "fixed", bottom: 20, right: 20, zIndex: 9999,
      fontFamily: "system-ui, sans-serif", fontSize: 13,
    }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background: "#172F57", color: "#fff", border: "none",
          borderRadius: 8, padding: "8px 14px", cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
        }}
      >
        {open ? "✕ Fechar" : "⚙ Tweaks"}
      </button>
      {open && (
        <div style={{
          position: "absolute", bottom: 44, right: 0, width: 300,
          background: "#fff", border: "1px solid #e2e8f0",
          borderRadius: 10, padding: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          display: "flex", flexDirection: "column", gap: 12,
        }}>
          {children}
        </div>
      )}
    </div>
  );
}

function TweakSection({ label }) {
  return (
    <div style={{ fontWeight: 700, fontSize: 11, textTransform: "uppercase",
      letterSpacing: "0.08em", color: "#64748b", paddingTop: 4, borderTop: "1px solid #f1f5f9" }}>
      {label}
    </div>
  );
}

function TweakSelect({ label, value, options, onChange }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ fontWeight: 600, color: "#334155" }}>{label}</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid #cbd5e1",
          fontSize: 12, background: "#f8fafc" }}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function TweakText({ label, value, onChange }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ fontWeight: 600, color: "#334155" }}>{label}</span>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={3}
        style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid #cbd5e1",
          fontSize: 12, background: "#f8fafc", resize: "vertical" }}
      />
    </label>
  );
}

function TweakColor({ label, value, options, onChange }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span style={{ fontWeight: 600, color: "#334155" }}>{label}</span>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {options.map(o => (
          <div
            key={o}
            onClick={() => onChange(o)}
            title={o}
            style={{
              width: 28, height: 28, borderRadius: "50%", background: o,
              cursor: "pointer", border: value === o ? "3px solid #172F57" : "2px solid transparent",
              boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
            }}
          />
        ))}
      </div>
    </label>
  );
}
