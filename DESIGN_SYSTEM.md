# Gooday Design System — Guia Visual & Arquitetura (React + JS)

Este documento define o **Design System oficial do site do Gooday**, derivado diretamente da referência visual em [design-system.html](./design-system.html) e alinhado à copy de conversão de 8 blocos em [COPY.md](./COPY.md).

---

## 1. Direção Visual (Da Referência para o Gooday)

Mantivemos integralmente a assinatura estética da referência — **fundo escuro puro, grade estrutural de linhas finas (`1px solid #1F1F23`), roxo luminoso e laranja energético** — traduzindo cada cor para a psicologia do **Gooday**:

| Elemento Visual | Token | Significado no Gooday |
| --- | --- | --- |
| **Preto Profundo & Superfícies** | `--gd-bg` (`#000000`), `--gd-surface` (`#101011`) | Elimina ruído visual e faz as fotos reais da comunidade, métricas e CTAs saltarem na tela. |
| **Roxo Luminoso (Marca)** | `--gd-violet-300` (`#B983F5`), `--gd-violet-500` (`#A956F5`), `--gd-violet-700` (`#551CA7`) | Identidade da marca, comunidade, eyebrows, botões primários e glows sutis de atmosfera. |
| **Laranja Energia (Destaque)** | `--gd-orange-500` (`#FA923C`) | Movimento, calor humano, hover ativo dos cards, kickers, métricas acesas e botão de alívio imediato (CTA secundário). |
| **Verde Sucesso (Semântico)** | `--gd-success` (`#22C55E`) | Exclusivo para o **Bloco 2 (SUCCESS)** e confirmações de inscrição/presença. |
| **Cantos & Linhas** | `0px` (cards/seções), `2px` (botões/inputs), `999px` (pills/avatares) | Visual moderno, técnico e limpo, sem cara de template genérico arredondado. |

---

## 2. Arquivos do Design System

* [gooday-design-system.html](./gooday-design-system.html) — Catálogo visual interativo com preview vivo de tokens, cores copiáveis, abas e todos os componentes do Gooday.
* [design-system/tokens.css](./design-system/tokens.css) — Variáveis CSS (`--gd-*`) prontas para importar no React.
* [design-system/base.css](./design-system/base.css) — Reset, tipografia, containers, botões, cards, abas, inputs, badges e efeitos base.
* [design-system/tokens.js](./design-system/tokens.js) — Objeto ES Module com os mesmos tokens para uso em componentes React, gráficos ou templates de e-mail no backend JS.

---

## 3. Mapa dos 8 Blocos da Landing Page → Componentes React

Cada bloco de [COPY.md](./COPY.md) mapeia para um componente React modular consumindo os primitivos do Design System:

| Bloco (`COPY.md`) | Componente React | Primitivos do Design System | Comportamento / Integração JS |
| --- | --- | --- | --- |
| **Navbar** | `<Navbar />` | `.gd-btn--primary`, `.gd-btn--sm` | Sticky com `backdrop-filter: blur(10px)` e links âncora para as seções. |
| **1. HERO** | `<HeroSection />` | `.gd-eyebrow`, `.gd-display`, `.gd-btn--primary`, `.gd-badge` | Gradiente radial `--gd-gradient-hero`, CTA abre modal ou foca no formulário `POST /api/leads`. |
| **2. SUCCESS** | `<SuccessModal />` / `<SuccessPanel />` | `--gd-success`, checkmark `999px`, `.gd-btn--energy` | Exibido imediatamente após resposta `201 Created` do backend ao cadastrar o lead. |
| **3. PROBLEM-AGITATE** | `<ProblemAgitateSection />` | `.gd-section`, `.gd-card`, `.gd-beam` | 3 cards de dor em grade `1px`, bloco de agitação e divisor `.gd-beam` fazendo a virada para o Gooday. |
| **4. VALUE STACK** | `<ValueStackSection />` | `.stack-card`, `.gd-btn--primary` | 4 níveis de valor ancorados (`~~R$ 520/mês~~`) fechando em **`R$ 0,00`** com glow laranja. |
| **5. SOCIAL PROOF** | `<SocialProofSection />` | `.gd-kicker`, `.gd-card`, `.stats`, `.gd-progress-bar` | 3 depoimentos Before/After + métricas vivas carregadas de `GET /api/stats`. |
| **6. TRANSFORMATION** | `<TransformationSection />` | Grid 4 colunas hairline (`1px`), `.gd-eyebrow` | Timeline em 4 marcos: *Quick Win (2–7 dias)* → *Compound* → *Advantage* → *10x*. |
| **7. SECONDARY CTA** | `<SecondaryCtaSection />` | Avatar stack `999px`, `.gd-input`, `.gd-btn--energy` | Formulário rápido (Nome + E-mail + Modalidade favorita) enviando para `POST /api/leads`. |
| **8. FOOTER** | `<Footer />` | Grade hairline, `.gd-text-muted` | Logo, descrição curta, links legais (Termos, Privacidade, Segurança) e disclaimer para tráfego pago. |

---

## 4. Contrato dos Primitivos React Recomendados

```jsx
// src/components/ui/Button.jsx
export function Button({
  variant = "primary", // "primary" | "energy" | "ghost"
  size = "md",         // "sm" | "md" | "lg"
  children,
  ...props
}) {
  return (
    <button className={`gd-btn gd-btn--${variant} gd-btn--${size}`} {...props}>
      {children}
    </button>
  );
}
```

```jsx
// src/components/ui/SectionHeader.jsx
export function SectionHeader({ kicker, eyebrow, title, align = "left" }) {
  return (
    <div style={{ textAlign: align, marginBottom: "var(--gd-space-5)" }}>
      {kicker ? (
        <div className="gd-kicker">{kicker}</div>
      ) : (
        eyebrow && <span className="gd-eyebrow">{eyebrow}</span>
      )}
      <h2 className="gd-h2" style={{ marginTop: "var(--gd-space-2)" }}>
        {title}
      </h2>
    </div>
  );
}
```

---

## 5. Arquitetura Sugerida (Frontend React + Backend JS)

Estrutura limpa de monorepo leve para implementar a landing page completa:

```text
goodday/
├── COPY.md                        # Copy oficial dos 8 blocos
├── DESIGN_SYSTEM.md               # Esta especificação
├── design-system.html             # Referência visual original
├── gooday-design-system.html      # Catálogo visual interativo do Gooday
├── design-system/
│   ├── tokens.css                 # Variáveis CSS (--gd-*)
│   ├── base.css                   # Primitivos e estilos base
│   └── tokens.js                  # Tokens exportáveis em JS
├── client/                        # Frontend React (Vite)
│   ├── package.json
│   └── src/
│       ├── main.jsx               # Importa tokens.css e base.css
│       ├── App.jsx                # Composição dos 8 blocos
│       ├── services/api.js        # fetch() para o backend JS
│       └── components/
│           ├── ui/                # Button, Card, SectionHeader, Input, Badge
│           └── sections/          # Hero, Success, ProblemAgitate, ValueStack,
│                                  # SocialProof, Transformation, SecondaryCta, Footer
└── server/                        # Backend JavaScript (Node.js + Express)
    ├── package.json
    ├── index.js                   # Express + CORS + rotas da API
    ├── routes/
    │   ├── leads.js               # POST /api/leads (cadastro gratuito -> ativa Bloco 2)
    │   └── community.js           # GET /api/stats e GET /api/activities (dados dinâmicos)
    └── data/
        └── leads.json             # Persistência local inicial (facilmente trocável por DB)
```

### Contratos de API do Backend JS (`server/`)

* **`POST /api/leads`**
  * **Body:** `{ "name": "Amanda", "email": "amanda@email.com", "activity": "Corrida" }`
  * **Resposta (`201`):** `{ "ok": true, "message": "Vaga liberada", "unlocked": ["grupos-locais", "eventos-semana", "desafio-7-dias", "feed"] }`
  * **Efeito no React:** abre/renderiza imediatamente o **Bloco 2 (`SUCCESS`)** com os entregáveis desbloqueados.
* **`GET /api/community/preview`**
  * **Resposta (`200`):** retorna a prévia das modalidades/encontros da semana (usada nas abas interativas e nos contadores de prova social).

---

## 6. Regras de Consistência (Checklist de QA Visual)

1. **Nunca arredondar cards ou containers de seção:** manter `border-radius: 0px` e `border: 1px solid var(--gd-border)` conforme a referência.
2. **Botões e inputs sempre com `2px` de raio** (`--gd-radius-sm`) e texto em primeira pessoa (jamais usar *"Saiba mais"* ou *"Enviar"*).
3. **Hierarquia de destaque:** usar `--gd-violet-500` para estrutura/marca e reservar `--gd-orange-500` para elementos ativos, métricas principais, hover dos cards e CTAs de maior urgência.
4. **Acessibilidade:** manter foco visível (`outline: 2px solid var(--gd-orange-500)`), contraste AA/AAA nos textos (`#FFFFFF` e `#A1A1AA` sobre `#000000`/`#101011`) e navegação por teclado em abas e cards interativos.
