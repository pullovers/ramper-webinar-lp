/* global React, Eyebrow, Button, CONTAINER */
const { useState: useFaqState } = React;

function FaqRow({ q, a }) {
  const [open, setOpen] = useFaqState(false);
  return (
    <div style={{ border: "1px solid " + (open ? "#30C878" : "#D8E0EA"), borderRadius: 12,
      background: open ? "#fff" : "#F7F9FC", overflow: "hidden",
      transition: "border-color 180ms, background 180ms" }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "18px 22px", background: "transparent", border: 0, cursor: "pointer",
        fontFamily: "inherit", fontSize: 16, fontWeight: 700, color: "#101828",
        textAlign: "left", gap: 16 }}>
        {q}
        <span style={{ color: "#1FA463", fontSize: 24, fontWeight: 400, lineHeight: 1, flexShrink: 0,
          transform: open ? "rotate(45deg)" : "none",
          transition: "transform 220ms cubic-bezier(0.4,0,0.2,1)",
          display: "inline-block" }}>+</span>
      </button>
      <div style={{ maxHeight: open ? 200 : 0,
        transition: "max-height 280ms cubic-bezier(0.4,0,0.2,1)", overflow: "hidden" }}>
        <p style={{ margin: 0, padding: "0 22px 20px", fontSize: 15, color: "#5D6B7A", lineHeight: 1.7 }}>{a}</p>
      </div>
    </div>
  );
}

function Faq() {
  const items = [
    {
      q: "O webinar é gratuito?",
      a: "Sim. A participação é totalmente gratuita. Basta se inscrever e você recebe o link de acesso por e-mail antes do evento.",
    },
    {
      q: "Para quem esse conteúdo é indicado?",
      a: "Para heads de vendas, SDR managers, founders B2B, líderes de growth e qualquer profissional que precisa gerar pipeline com mais previsibilidade e menos esforço manual.",
    },
    {
      q: "Preciso ser cliente Ramper para participar?",
      a: "Não. O webinar é aberto para qualquer profissional interessado no tema — seja cliente da Ramper ou não.",
    },
    {
      q: "Vai ter gravação?",
      a: "Sim. Todos os inscritos recebem a gravação por e-mail após o evento, mesmo quem não puder assistir ao vivo.",
    },
    {
      q: "O conteúdo é mais estratégico ou prático?",
      a: "Os dois. A proposta é equilibrar visão estratégica com exemplos práticos de como estruturar e executar uma operação de prospecção B2B mais eficiente.",
    },
  ];

  return (
    <section style={{ background: "#fff" }}>
      <div style={{ ...CONTAINER, padding: "96px 32px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <Eyebrow>Dúvidas frequentes</Eyebrow>
            <h2 style={{ margin: "20px 0 0", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700,
              letterSpacing: "-0.02em", color: "#101828" }}>
              Ainda com dúvidas?
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {items.map(it => <FaqRow key={it.q} {...it} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onCTA }) {
  return (
    <section style={{ background: "#172F57", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)", width: 600, height: 400,
        background: "radial-gradient(ellipse, rgba(48,200,120,0.13), transparent 65%)",
        pointerEvents: "none" }} />
      <div style={{ ...CONTAINER, padding: "96px 32px", textAlign: "center", position: "relative" }}>
        <h2 style={{ margin: 0, fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 700,
          letterSpacing: "-0.025em", color: "#fff", lineHeight: 1.1, maxWidth: 700,
          marginLeft: "auto", marginRight: "auto" }}>
          Pronto para tornar sua prospecção B2B mais previsível?
        </h2>
        <p style={{ marginTop: 20, fontSize: 19, color: "rgba(255,255,255,0.72)", lineHeight: 1.6,
          maxWidth: 580, marginLeft: "auto", marginRight: "auto", marginBottom: 0 }}>
          Participe do webinar e veja como dados, automação e IA podem ajudar seu time comercial a gerar oportunidades com mais inteligência.
        </p>
        <div style={{ marginTop: 36 }}>
          <Button size="lg" onClick={onCTA}>Reservar minha vaga</Button>
        </div>
        <div style={{ marginTop: 16, fontSize: 13, color: "rgba(255,255,255,0.45)", letterSpacing: "0.02em" }}>
          Gratuito · Online · 26 de junho de 2026 · 19h00
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Faq, FinalCTA });
