/* global React, RamperLogo, Button, CONTAINER */
const { useState: useHdrState, useEffect: useHdrEffect } = React;

function Header({ onCTA }) {
  const [scrolled, setScrolled] = useHdrState(false);
  useHdrEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      background: scrolled ? "rgba(255,255,255,0.94)" : "#fff",
      backdropFilter: scrolled ? "saturate(180%) blur(12px)" : "none",
      borderBottom: "1px solid " + (scrolled ? "#E5EBF2" : "transparent"),
      transition: "all 200ms cubic-bezier(0.4,0,0.2,1)",
    }}>
      <div style={{ ...CONTAINER, display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <RamperLogo height={28} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span className="hdr-date" style={{ fontSize: 14, fontWeight: 600, color: "#5D6B7A" }}>
            Webinar gratuito · 26 de junho · 19h
          </span>
          <Button size="sm" onClick={onCTA}>Reservar minha vaga</Button>
        </div>
      </div>
    </header>
  );
}

Object.assign(window, { Header });
