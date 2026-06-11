/* global React, Eyebrow, Icon, CONTAINER */

function SectionLearning() {
  const cards = [
  { icon: "layers",    title: "Como estruturar uma sequência de abordagem B2B eficiente",           desc: "Organize os pontos de contato para manter leads engajados sem parecer insistente ou genérico." },
  { icon: "database",  title: "Como usar dados para priorizar contas e contatos",                   desc: "Entenda quais critérios ajudam a identificar empresas com maior fit e potencial de compra." },
  { icon: "cpu",       title: "Como mapear tarefas manuais e transformar em fluxos mais eficientes", desc: "Veja onde o processo comercial perde tempo e quais etapas podem ganhar escala com automação." },
  { icon: "sparkles",  title: "Como aplicar IA sem deixar a abordagem genérica",                    desc: "Use inteligência artificial para apoiar pesquisa, segmentação e personalização sem perder contexto comercial." },
  { icon: "git-merge", title: "Como conectar prospecção, CRM e pipeline",                           desc: "Entenda como organizar informações para acompanhar oportunidades desde o primeiro contato." },
  { icon: "activity",  title: "Como medir sinais de interesse e timing de abordagem",               desc: "Identifique comportamentos que ajudam o time a saber quando insistir, avançar ou mudar a abordagem." }];

  return (
    <section id="aprender" style={{ background: "#fff" }}>
      <div style={{ ...CONTAINER, padding: "80px 32px" }}>
        {/* Centered header */}
        <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 56px" }}>
          <Eyebrow>Conteúdo do webinar</Eyebrow>
          <h2 style={{ margin: "20px 0 0", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#101828", lineHeight: 1.15 }}>
            O que você vai aprender no webinar
          </h2>
        </div>

        {/* Learning trail */}
        <div className="trail-wrap" style={{ position: "relative", paddingLeft: 70, maxWidth: 760, margin: "0 auto" }}>
            {/* Trail connector */}
            <div aria-hidden className="trail-line" style={{
              position: "absolute", left: 23, top: 24, bottom: 24, width: 0,
              borderLeft: "2px dashed #BDEBD3",
            }}></div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {cards.map((c, i) => (
                <div key={c.title} style={{ position: "relative" }}>
                  {/* Trail node */}
                  <span className="trail-node" style={{
                    position: "absolute", left: -70, top: 18,
                    display: "inline-flex", width: 48, height: 48, borderRadius: 999,
                    background: "#fff", border: "2px solid #30C878",
                    alignItems: "center", justifyContent: "center",
                    boxShadow: "0 0 0 6px #fff",
                  }}>
                    <Icon name={c.icon} size={20} color="#1FA463" />
                  </span>

                  {/* Step card */}
                  <div style={{
                    background: "#fff", border: "1px solid #D8E0EA", borderRadius: 16,
                    padding: "20px 22px",
                    transition: "border-color 200ms, box-shadow 200ms, transform 200ms",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(48,200,120,0.55)";
                    e.currentTarget.style.boxShadow = "0 8px 24px rgba(16,24,40,0.08)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "#D8E0EA";
                    e.currentTarget.style.boxShadow = "none";
                    e.currentTarget.style.transform = "none";
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span style={{
                        display: "inline-flex", padding: "3px 10px", borderRadius: 999,
                        background: "#E9FAF0", fontSize: 12, fontWeight: 800,
                        color: "#1FA463", letterSpacing: "0.04em",
                      }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#101828",
                        letterSpacing: "-0.01em", lineHeight: 1.3 }}>{c.title}</div>
                    </div>
                    <div style={{ fontSize: 14, color: "#5D6B7A", lineHeight: 1.65 }}>{c.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Trail finish node */}
            <span aria-hidden className="trail-finish" style={{
              position: "absolute", left: -1, bottom: -26,
              display: "inline-flex", width: 48, height: 48, borderRadius: 999,
              background: "#30C878", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 0 6px #fff, 0 8px 20px rgba(48,200,120,0.35)",
            }}>
              <Icon name="flag" size={20} color="#fff" />
            </span>
        </div>
      </div>
    </section>
  );
}


function SectionForWho() {
  const personas = [
  { icon: "briefcase", title: "Heads de vendas", desc: "Que precisam aumentar a geração de pipeline com mais previsibilidade e controle." },
  { icon: "users", title: "SDR Managers", desc: "Que querem estruturar cadências mais eficientes e produtivas para seus times." },
  { icon: "rocket", title: "Founders B2B", desc: "Que estão construindo a primeira operação de prospecção da empresa do zero." },
  { icon: "trending-up", title: "Líderes de Growth", desc: "Focados em escalar a geração de oportunidades comerciais de forma sustentável." },
  { icon: "target", title: "Times de Revenue", desc: "Que precisam alinhar marketing, vendas e CS em torno de uma meta de pipeline." },
  { icon: "megaphone", title: "Marketing B2B", desc: "Que querem entender como sua estratégia conecta ao processo comercial outbound." }];


  return (
    <section style={{ background: "#172F57", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", bottom: -100, right: -100, width: 500, height: 500,
        background: "radial-gradient(circle, rgba(48,200,120,0.1), transparent 60%)", pointerEvents: "none" }} />
      <div style={{ ...CONTAINER, padding: "96px 32px", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <Eyebrow onDark>Para quem é</Eyebrow>
          <h2 style={{ margin: "20px 0 0", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#fff", lineHeight: 1.12 }}>
            Para quem precisa gerar pipeline<br className="h2-br" />com mais previsibilidade
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }} className="three-col">
          {personas.map((p) =>
          <div key={p.title} style={{ background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.11)", borderRadius: 20, padding: 24,
            transition: "background 200ms, border-color 200ms" }}
          onMouseEnter={(e) => {e.currentTarget.style.background = "rgba(255,255,255,0.1)";e.currentTarget.style.borderColor = "rgba(48,200,120,0.4)";}}
          onMouseLeave={(e) => {e.currentTarget.style.background = "rgba(255,255,255,0.06)";e.currentTarget.style.borderColor = "rgba(255,255,255,0.11)";}}>
              <span style={{ display: "inline-flex", width: 44, height: 44, borderRadius: 12,
              background: "rgba(48,200,120,0.18)", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <Icon name={p.icon} size={20} color="#30C878" />
              </span>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#fff",
              letterSpacing: "-0.01em", marginBottom: 8 }}>{p.title}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.62)", lineHeight: 1.6 }}>{p.desc}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

function SectionAuthority() {
  const modules = [
  {
    label: "Ramper Prospect",
    icon: "crosshair",
    desc: "Encontre decisores, crie listas qualificadas e automatize o outbound B2B com cadências inteligentes."
  },
  {
    label: "Ramper Marketing",
    icon: "mail",
    desc: "Automatize o inbound, nutra leads com fluxos personalizados e converta mais oportunidades."
  },
  {
    label: "Ramper Pipeline",
    icon: "bar-chart-2",
    desc: "Gerencie oportunidades, acompanhe o funil e tome decisões com dados em um CRM integrado."
  }];


  return (
    <section style={{ background: "#F7F9FC" }}>
      <div style={{ ...CONTAINER, padding: "96px 32px", display: "grid",
        gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="two-col">
        <div>
          <Eyebrow>Entendemos todas as etapas</Eyebrow>
          <h2 style={{ margin: "20px 0 0", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#101828", lineHeight: 1.12 }}>
            Por que a Ramper?
          </h2>
          <p style={{ marginTop: 20, fontSize: 18, color: "#5D6B7A", lineHeight: 1.65, marginBottom: 0 }}>A Ramper ajuda empresas B2B a estruturarem operações de prospecção digital com dados, automação e inteligência comercial, apoiando times que precisam encontrar decisores, criar abordagens, acompanhar sinais de interesse e gerar mais oportunidades comerciais.

          </p>
          <p style={{ marginTop: 16, fontSize: 18, color: "#5D6B7A", lineHeight: 1.65, marginBottom: 0 }}>A plataforma integra prospecção, marketing e pipeline em um único fluxo, conectando o primeiro contato ao avanço das oportunidades comerciais.

          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {modules.map((m) =>
          <div key={m.label} style={{ display: "flex", alignItems: "flex-start", gap: 18, padding: 22,
            border: "1px solid #D8E0EA", borderRadius: 16, background: "#fff",
            boxShadow: "0 2px 8px rgba(16,24,40,0.05)" }}>
              <span style={{ display: "inline-flex", width: 44, height: 44, borderRadius: 12,
              background: "#E9FAF0", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name={m.icon} size={20} color="#1FA463" />
              </span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#172F57", marginBottom: 5 }}>{m.label}</div>
                <div style={{ fontSize: 15, color: "#5D6B7A", lineHeight: 1.6 }}>{m.desc}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

Object.assign(window, { SectionLearning, SectionForWho, SectionAuthority });