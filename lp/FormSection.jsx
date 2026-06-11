/* global React, Button, Icon, Eyebrow, Field, CONTAINER */
const { useState: useFormState } = React;

function RegistrationForm({ id }) {
  const [step, setStep] = useFormState(1);
  const [form, setForm] = useFormState({
    nome: "", email: "",
    cargo: "", empresa: "", time: ""
  });
  const [sent, setSent] = useFormState(false);
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const step1Valid = form.nome.trim().length > 0 && form.email.trim().length > 0;

  const summary = [
    "Webinar online e gratuito",
    "Duração: 60 minutos",
    "Foco em prospecção B2B, automação e IA",
    "Conteúdo para times comerciais e líderes de crescimento",
  ];

  return (
    <section id={id} style={{ background: "#fff" }}>
      <div style={{
        ...CONTAINER, padding: "96px 32px",
        display: "grid", gridTemplateColumns: "1fr 480px",
        gap: 64, alignItems: "center"
      }} className="two-col">

        {/* Left */}
        <div>
          <Eyebrow>Inscrição</Eyebrow>
          <h2 style={{
            margin: "20px 0 0",
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 700, letterSpacing: "-0.02em",
            color: "#101828", lineHeight: 1.1
          }}>
            Reserve sua vaga gratuita
          </h2>
          <p style={{
            marginTop: 18, fontSize: 18, color: "#5D6B7A",
            lineHeight: 1.65, maxWidth: 420, marginBottom: 0
          }}>
            Inscrição rápida e gratuita. Você recebe o link de acesso por e-mail logo após se inscrever.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 30 }}>
            {summary.map(s => (
              <div key={s} style={{
                display: "flex", alignItems: "center", gap: 13,
                fontSize: 16, fontWeight: 600, color: "#172F57"
              }}>
                <span style={{
                  display: "inline-flex", width: 26, height: 26, borderRadius: 999,
                  background: "#E9FAF0", alignItems: "center", justifyContent: "center", flexShrink: 0
                }}>
                  <Icon name="check" size={14} color="#1FA463" strokeWidth={2.5} />
                </span>
                {s}
              </div>
            ))}
          </div>

          {/* Event mini-card */}
          <div style={{
            marginTop: 36, display: "inline-flex", alignItems: "center", gap: 14,
            padding: "14px 20px", borderRadius: 16, border: "1px solid #D8E0EA",
            background: "#F7F9FC"
          }}>
            <span style={{
              display: "inline-flex", width: 40, height: 40, borderRadius: 10,
              background: "#172F57", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <Icon name="calendar" size={18} color="#30C878" />
            </span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#101828" }}>
                Quinta-feira, 26 de junho de 2026
              </div>
              <div style={{ fontSize: 13, color: "#5D6B7A", marginTop: 2 }}>
                19h00 (BRT) · Online · 60 min
              </div>
            </div>
          </div>
        </div>

        {/* Form card */}
        <div style={{
          background: "#fff", border: "1px solid #D8E0EA", borderRadius: 24,
          padding: "32px", boxShadow: "0 24px 56px rgba(16,24,40,0.10)",
          overflow: "hidden"
        }}>
          {sent ? (
            /* ---- Success state ---- */
            <div style={{ textAlign: "center", padding: "28px 8px" }}>
              <span style={{
                display: "inline-flex", width: 64, height: 64, borderRadius: 999,
                background: "#E9FAF0", alignItems: "center", justifyContent: "center"
              }}>
                <Icon name="check" size={32} color="#1FA463" strokeWidth={2.5} />
              </span>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#101828", marginTop: 18 }}>
                Vaga garantida!
              </div>
              <p style={{ fontSize: 15, color: "#5D6B7A", lineHeight: 1.6, marginTop: 10 }}>
                Enviamos o link de acesso para{" "}
                <strong style={{ color: "#172F57" }}>{form.email || "seu e-mail"}</strong>. Até lá!
              </p>
              <div style={{ marginTop: 22 }}>
                <Button variant="secondary" onClick={() => { setSent(false); setStep(1); setForm({ nome: "", email: "", cargo: "", empresa: "", time: "" }); }}>
                  Fazer outra inscrição
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); if (step === 1 && step1Valid) setStep(2); else if (step === 2) setSent(true); }}>

              {/* Step indicator */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                {[1, 2].map(n => (
                  <React.Fragment key={n}>
                    <div style={{
                      display: "flex", alignItems: "center", gap: 7,
                      opacity: n > step ? 0.38 : 1,
                      transition: "opacity 220ms"
                    }}>
                      <span style={{
                        width: 24, height: 24, borderRadius: 999, flexShrink: 0,
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        background: n < step ? "#30C878" : n === step ? "#172F57" : "#F7F9FC",
                        border: n === step ? "2px solid #172F57" : n < step ? "2px solid #30C878" : "2px solid #D8E0EA",
                        fontSize: 11, fontWeight: 800,
                        color: n <= step ? "#fff" : "#9AA7B5",
                        transition: "all 220ms"
                      }}>
                        {n < step
                          ? <Icon name="check" size={12} color="#fff" strokeWidth={2.8} />
                          : n}
                      </span>
                      <span style={{
                        fontSize: 13, fontWeight: 700,
                        color: n === step ? "#101828" : n < step ? "#1FA463" : "#9AA7B5",
                        transition: "color 220ms"
                      }}>
                        {n === 1 ? "Identificação" : "Perfil"}
                      </span>
                    </div>
                    {n < 2 && (
                      <div style={{
                        flex: 1, height: 2, borderRadius: 999,
                        background: step > 1 ? "#30C878" : "#D8E0EA",
                        transition: "background 280ms", maxWidth: 40
                      }} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1 */}
              <div style={{
                display: step === 1 ? "flex" : "none",
                flexDirection: "column", gap: 16
              }}>
                <Field
                  label="Nome"
                  placeholder="Seu nome completo"
                  value={form.nome}
                  onChange={set("nome")}
                />
                <Field
                  label="E-mail corporativo"
                  type="email"
                  placeholder="voce@empresa.com.br"
                  value={form.email}
                  onChange={set("email")}
                />
                <Button
                  type="submit"
                  size="lg"
                  full
                  style={{ marginTop: 6, opacity: step1Valid ? 1 : 0.55, transition: "opacity 180ms" }}
                >
                  Garantir minha vaga gratuita
                </Button>
                <span style={{ fontSize: 12, color: "#9AA7B5", textAlign: "center", lineHeight: 1.5 }}>
                  Ao se inscrever, você concorda com a{" "}
                  <a href="#" onClick={e => e.preventDefault()} style={{ color: "#1FA463" }}>
                    política de privacidade
                  </a>.
                </span>
              </div>

              {/* Step 2 */}
              <div style={{
                display: step === 2 ? "flex" : "none",
                flexDirection: "column", gap: 16
              }}>
                {/* Mini recap */}
                <div style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                  background: "#F7F9FC", borderRadius: 10, marginBottom: 2
                }}>
                  <span style={{
                    width: 32, height: 32, borderRadius: 999, background: "#E9FAF0",
                    display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                  }}>
                    <Icon name="user" size={15} color="#1FA463" />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#101828",
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {form.nome}
                    </div>
                    <div style={{ fontSize: 12, color: "#5D6B7A",
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {form.email}
                    </div>
                  </div>
                  <button type="button" onClick={() => setStep(1)} style={{
                    marginLeft: "auto", background: "none", border: "none", cursor: "pointer",
                    fontSize: 12, fontWeight: 700, color: "#1FA463", padding: "4px 6px",
                    borderRadius: 6, flexShrink: 0, fontFamily: "inherit"
                  }}>
                    Editar
                  </button>
                </div>

                <Field
                  label="Cargo"
                  placeholder="Ex.: Head de Vendas, SDR Manager..."
                  value={form.cargo}
                  onChange={set("cargo")}
                />
                <Field
                  label="Empresa"
                  placeholder="Nome da empresa"
                  value={form.empresa}
                  onChange={set("empresa")}
                />
                <Field
                  label="Tamanho do time comercial"
                  value={form.time}
                  onChange={set("time")}
                  options={["1 a 5 pessoas", "6 a 15 pessoas", "16 a 50 pessoas", "Mais de 50 pessoas"]}
                />
                <Button type="submit" size="lg" full style={{ marginTop: 6 }}>
                  Quero participar do webinar
                </Button>
              </div>

            </form>
          )}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { RegistrationForm });
