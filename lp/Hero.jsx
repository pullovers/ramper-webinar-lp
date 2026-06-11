/* global React, Button, Badge, Icon, CONTAINER */

function HeroDashboard() {
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* Blue glow beneath image */}
      <div aria-hidden style={{
        position: "absolute", bottom: -40, left: "50%", transform: "translateX(-50%)",
        width: "85%", height: 140,
        background: "radial-gradient(ellipse, rgba(56,119,255,0.5), transparent 70%)",
        filter: "blur(22px)",
        pointerEvents: "none",
        zIndex: 0,
      }} />
      {/* Blue ambient ring */}
      <div aria-hidden style={{
        position: "absolute", inset: -20,
        borderRadius: 40,
        background: "radial-gradient(ellipse at 55% 45%, rgba(56,119,255,0.10), transparent 65%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      <img
        src="uploads/ChatGPT Image 8 de jun. de 2026, 12_48_05 (1).png"
        alt="Dashboard de prospecção B2B – Pipeline, cadências e sinais de intenção"
        style={{
          position: "relative", zIndex: 1,
          display: "block",
          width: "115%", maxWidth: 560,
          borderRadius: 4,
          filter: "drop-shadow(0 48px 72px rgba(0,0,0,0.48)) drop-shadow(0 8px 32px rgba(56,119,255,0.28))",
          animation: "heroFloat 5s ease-in-out infinite",
        }}
      />
    </div>
  );
}

function Hero({ onCTA, onLearn, headline, subheadline, accentColor }) {
  const eventInfo = [
  { icon: "calendar", label: "26 de junho de 2026" },
  { icon: "clock", label: "19h00 (BRT)" },
  { icon: "timer", label: "60 minutos" }];


  return (
    <section style={{
      background: "#060e1c",
      backgroundImage: [
        "radial-gradient(ellipse 85% 130% at 18% 55%, rgba(20,72,148,0.72) 0%, rgba(12,28,58,0.45) 42%, transparent 68%)",
        "radial-gradient(ellipse 55% 70% at 80% 15%, rgba(48,200,120,0.07) 0%, transparent 50%)",
        "radial-gradient(ellipse 40% 50% at 90% 90%, rgba(8,18,40,0.8) 0%, transparent 60%)",
        "linear-gradient(155deg, #0d1e3a 0%, #060c17 100%)",
      ].join(", "),
      position: "relative", overflow: "hidden"
    }}>
      {/* Noise grain overlay */}
      <svg aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", opacity: 0.032, zIndex: 1 }}>
        <filter id="heroNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#heroNoise)"/>
      </svg>
      {/* Subtle green accent top-right */}
      <div aria-hidden style={{ position: "absolute", top: -100, right: -60, width: 480, height: 480,
        background: "radial-gradient(circle, rgba(48,200,120,0.07), transparent 60%)", pointerEvents: "none" }} />
      {/* Deep vignette corners */}
      <div aria-hidden style={{ position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 40%, rgba(4,8,18,0.7) 100%)",
        pointerEvents: "none" }} />
      {/* Play-triangle watermark */}
      <svg aria-hidden style={{ position: "absolute", right: 0, top: 0, height: "100%", opacity: 0.03, pointerEvents: "none" }}
      viewBox="0 0 100 100" preserveAspectRatio="xMaxYMid slice">
        <polygon points="10,5 90,50 10,95" fill="#30C878" />
      </svg>

      <div style={{ ...CONTAINER, display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 48, alignItems: "center", padding: "56px 32px 24px" }} className="hero-grid">

        {/* Left: copy */}
        <div>
          <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
            <Badge tone="onDark">Webinar gratuito</Badge>
            <Badge tone="pink" live>Ao vivo</Badge>
          </div>

          <h1 style={{ margin: 0, fontSize: "clamp(36px, 3.5vw, 44px)", lineHeight: 1.12,
            fontWeight: 800, letterSpacing: "-0.025em", color: "#fff", maxWidth: 580 }}>
            {(() => {
              const text = headline || "Como criar uma máquina de prospecção B2B previsível com dados, automação e IA";
              const mark = "dados, automação e IA";
              const idx = text.indexOf(mark);
              if (idx === -1) return text;
              return (
                <React.Fragment>
                  {text.slice(0, idx)}
                  <span style={{
                    backgroundImage: "linear-gradient(transparent 67%, rgba(48,200,120,0.85) 67%, rgba(48,200,120,0.85) 85%, transparent 85%)",
                    WebkitBoxDecorationBreak: "clone",
                    boxDecorationBreak: "clone",
                    paddingBottom: "2px",
                    paddingLeft: "6px",
                    paddingRight: "6px",
                    marginLeft: "-6px",
                    marginRight: "-6px",
                  }}>{mark}</span>
                  {text.slice(idx + mark.length)}
                </React.Fragment>
              );
            })()}
          </h1>

          <p style={{ marginTop: 22, fontSize: 16, lineHeight: 1.6,
            color: "rgba(255,255,255,0.75)", maxWidth: 520, marginBottom: 0 }}>
            {subheadline || "Aprenda como estruturar uma operação comercial mais inteligente, reduzir tarefas manuais e priorizar os leads certos no momento certo."}
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 14, marginTop: 32, flexWrap: "wrap" }}>
            <Button size="lg" onClick={onCTA} style={accentColor ? { background: accentColor, boxShadow: `0 12px 28px ${accentColor}55` } : {}}>
              Reservar minha vaga
            </Button>
            <Button size="lg" variant="darkOutline" onClick={onLearn}>Ver o que vou aprender</Button>
          </div>
        </div>

        {/* Right: dashboard mockup */}
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", overflow: "visible" }} className="hero-right">
          <HeroDashboard />
        </div>
      </div>

      {/* Bottom event info strip */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.09)", position: "relative", zIndex: 2 }}>
        <div className="hero-info" style={{ ...CONTAINER, display: "flex", alignItems: "center", justifyContent: "center",
          gap: 0, flexWrap: "wrap", padding: "28px 32px 36px" }}>
          {eventInfo.map((e, i) =>
            <React.Fragment key={e.label}>
              {i > 0 && <span aria-hidden className="hero-divider" style={{ width: 1, height: 22, background: "rgba(255,255,255,0.14)",
                margin: "0 28px", display: "inline-block", flexShrink: 0 }} />}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 9,
                fontSize: 15, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>
                <span style={{ display: "inline-flex", width: 32, height: 32, borderRadius: 999,
                  background: "rgba(48,200,120,0.14)", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name={e.icon} size={15} color="#30C878" />
                </span>
                {e.label}
              </span>
            </React.Fragment>
          )}
        </div>
      </div>
    </section>);

}

Object.assign(window, { Hero });