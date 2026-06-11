/* global React, Eyebrow, Icon, CONTAINER */

function SectionPain() {
  const cards = [
  {
    icon: "filter",
    title: "Listas frias e pouco qualificadas",
    desc: "Prospectar sem critério faz SDRs perderem horas com contatos que jamais vão comprar."
  },
  {
    icon: "mail",
    title: "Baixa taxa de resposta em cadências",
    desc: "Abordar leads sem o timing certo ou personalização resulta em silêncio e oportunidades perdidas."
  },
  {
    icon: "layers",
    title: "SDRs presos em tarefas operacionais",
    desc: "Quando o processo depende de busca manual, planilhas e follow-ups soltos, o time vende menos do que poderia."
  },
  {
    icon: "trending-down",
    title: "Falta de previsibilidade na geração de pipeline",
    desc: "Sem dados e processos claros, é impossível prever quanto pipeline será gerado no próximo mês."
  }];

  return (
    <section style={{ background: "#F7F9FC" }}>
      <div style={{ ...CONTAINER, padding: "60px 32px 80px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <Eyebrow>O que vemos no mercado</Eyebrow>
          <h2 style={{ margin: "20px 0 0", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#101828", lineHeight: 1.12 }}>
            Sua prospecção ainda depende<br className="h2-br" />de esforço manual demais?
          </h2>
        </div>

        {/* 4-col layout with vertical dividers */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }} className="pain-grid">
          {cards.map((c, i) => (
            <div key={c.title} className="pain-cell" style={{
              padding: "0 28px",
              borderLeft: i > 0 ? "1px solid #D8E0EA" : "none",
              display: "flex", flexDirection: "column",
            }}>
              {/* Icon */}
              <span style={{
                display: "inline-flex", width: 44, height: 44, borderRadius: 12,
                background: "#FCE8F0", border: "1px solid #F5C6D5",
                alignItems: "center", justifyContent: "center", marginBottom: 18,
                boxShadow: "0 2px 8px rgba(16,24,40,0.06)",
              }}>
                <Icon name={c.icon} size={20} color="#E01E5A" strokeWidth={1.75} />
              </span>

              {/* Title */}
              <div style={{
                fontSize: 17, fontWeight: 700, color: "#101828",
                letterSpacing: "-0.01em", lineHeight: 1.3, marginBottom: 12,
              }}>{c.title}</div>

              {/* Description */}
              <div style={{ fontSize: 15, color: "#5D6B7A", lineHeight: 1.7 }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



function SectionTransformation() {
  const checks = [
  "Definir melhor o ICP e priorizar contas com maior potencial de compra",
  "Encontrar decisores com mais precisão e reduzir tempo de pesquisa manual",
  "Usar IA para apoiar segmentação, personalização e priorização de abordagens",
  "Estruturar uma régua de comunicação para aumentar engajamento nas cadências",
  "Medir sinais de intenção e identificar o melhor momento para avançar o contato"];


  return (
    <section style={{ background: "#F7F9FC" }}>
      <div style={{ ...CONTAINER, padding: "96px 32px", display: "grid",
        gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }} className="two-col">
        <div>
          <Eyebrow>A transformação</Eyebrow>
          <h2 style={{ margin: "20px 0 0", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#101828", lineHeight: 1.12, fontSize: "clamp(28px, 3.5vw, 42px)" }}>Saia da prospecção manual e construa uma operação comercial mais previsível

          </h2>
          <p style={{ marginTop: 20, fontSize: 18, color: "#5D6B7A", lineHeight: 1.65, marginBottom: 0 }}>Neste webinar, você vai aprender como combinar dados, automação e inteligência artificial para tornar sua prospecção B2B mais eficiente, mensurável e aplicável na rotina do time comercial.

          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {checks.map((item, i) =>
          <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <span style={{ display: "inline-flex", width: 28, height: 28, borderRadius: 999,
              background: "#E9FAF0", alignItems: "center", justifyContent: "center",
              flexShrink: 0, marginTop: 1 }}>
                <Icon name="check" size={14} color="#1FA463" strokeWidth={2.5} />
              </span>
              <span style={{ fontSize: 17, fontWeight: 600, color: "#101828", lineHeight: 1.5 }}>{item}</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}

Object.assign(window, { SectionPain, SectionTransformation });