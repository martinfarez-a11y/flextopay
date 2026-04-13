import logoFlexToPay from "./assets/logo-flextopay.png";
import image1 from "./assets/image-1.png";
import image2 from "./assets/image-2.png";

function FormEmbed() {
  return (
    <div id="form-placeholder-target" className="form-embed" aria-label="Formulario">
      <div className="form-placeholder">Formulario pendiente de integración</div>
    </div>
  );
}

function BenefitItem({ title, text }: { title: string; text: string }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function StepItem({
  title,
  text,
  cta,
  onClick,
}: {
  title: string;
  text: string;
  cta: string;
  onClick: () => void;
}) {
  return (
    <article className="step-card">
      <h3>{title}</h3>
      <p>{text}</p>
      <button type="button" className="step-button" onClick={onClick}>
        {cta}
      </button>
    </article>
  );
}

export default function SpainLandingPage() {
  const scrollToForm = () => {
    const target = document.getElementById("form-placeholder-target");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{`
        :root {
          --bg: #ffffff;
          --text: #111827;
          --muted: #4b5563;
          --border: #e5e7eb;
          --primary: #3168ef;
          --primary-hover: #2656cb;
          --surface: #ffffff;
          --footer: #111827;
          --footer-text: #e5e7eb;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          color: var(--text);
          background: var(--bg);
        }

        #root {
          width: 100%;
          max-width: none;
          margin: 0;
          padding: 0;
        }

        .page {
          width: 100%;
          margin: 0 auto;
        }

        .topbar {
          border-bottom: 1px solid #f1f5f9;
          padding: 12px 0;
        }

        .topbar img {
          height: 26px;
          width: auto;
          display: block;
        }

        .container {
          width: 100%;
          max-width: 760px;
          margin: 0 auto;
          padding: 0 18px;
        }

        .section {
          padding: 24px 0;
        }

        .differentiators-section {
          background: #eef4fc;
          width: 100vw;
          margin-left: calc(50% - 50vw);
          margin-right: calc(50% - 50vw);
        }

        .eyebrow {
          margin: 0 0 8px;
          color: #6b7280;
          font-size: 13px;
          font-weight: 600;
        }

        h1, h2, h3 {
          margin: 0;
          line-height: 1.25;
          color: #000000;
        }

        h1 {
          font-size: 32px;
          margin-bottom: 16px;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }

        h2 {
          font-size: 30px;
          margin-bottom: 10px;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }

        h3 {
          font-size: 18px;
          margin-bottom: 8px;
        }

        p {
          margin: 0;
          color: var(--muted);
          line-height: 1.5;
        }

        .hero {
          padding-top: 20px;
          padding-bottom: 6px;
        }

        .hero-content {
          display: grid;
          gap: 20px;
        }

        .hero-left {
          display: grid;
          gap: 14px;
        }

        .hero-right {
          display: grid;
          gap: 12px;
          align-content: start;
        }

        .hero-intro {
          font-size: 15px;
          max-width: 56ch;
        }

        .sector-group {
          display: grid;
          gap: 10px;
        }

        .sector-title {
          margin: 0;
          font-size: 16px;
          font-weight: 600;
          color: var(--text);
        }

        .choice-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
        }

        .choice-button {
          width: 100%;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: #fff;
          color: var(--text);
          font-size: 13px;
          font-weight: 500;
          padding: 8px 10px;
          cursor: pointer;
          text-align: center;
        }

        .choice-button:focus-visible,
        .primary-button:focus-visible,
        .step-button:focus-visible,
        .outline-button:focus-visible,
        .footer-link:focus-visible {
          outline: 3px solid rgba(37, 99, 235, 0.35);
          outline-offset: 2px;
        }

        .cta-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
        }

        .primary-button {
          border: 0;
          border-radius: 999px;
          background: var(--primary);
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          padding: 10px 16px;
          cursor: pointer;
        }

        .primary-button:hover {
          background: var(--primary-hover);
        }

        .microcopy {
          font-size: 12px;
          color: var(--muted);
          display: flex;
          gap: 12px;
          justify-content: center;
        }

        .form-embed {
          width: 100%;
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 16px;
          background: var(--surface);
          display: grid;
          gap: 8px;
        }

        .form-question {
          margin: 0;
          font-size: 18px;
          font-weight: 600;
          color: #000000;
        }

        .form-choice-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        .form-choice-grid .choice-button:last-child {
          grid-column: 1 / -1;
          justify-self: center;
          width: min(220px, 100%);
        }

        .form-placeholder {
          border: 1px dashed #94a3b8;
          border-radius: 12px;
          padding: 24px 14px;
          text-align: center;
          color: var(--muted);
          background: #fff;
          font-size: 14px;
        }

        .hero-image,
        .bottom-image {
          margin-top: 12px;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid #e2e8f0;
        }


        .hero-image img,
        .bottom-image img {
          display: block;
          width: 100%;
          height: auto;
        }

        .cards-grid {
          display: grid;
          gap: 10px;
          margin-top: 14px;
        }

        .differentiators-title {
          text-align: left;
        }

        .benefits-container {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .benefits-container .cards-grid {
          margin-top: 0;
        }

        .card {
          border: 1px solid var(--border);
          border-radius: 16px;
          background: #fff;
          padding: 16px;
        }

        .card ul {
          margin: 0;
          padding-left: 18px;
          color: var(--muted);
          display: grid;
          gap: 6px;
          list-style: none;
          padding-left: 0;
        }

        .card ul li {
          text-align: center;
          font-size: 16px;
          line-height: 1.35;
        }

        .cards-grid:not(.three) .card {
          min-height: 68px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 0;
          padding: 0;
        }

        .section-cta {
          margin-top: 14px;
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .outline-button {
          border: 1px solid #2563eb;
          border-radius: 999px;
          background: #ffffff;
          color: #2563eb;
          font-size: 14px;
          font-weight: 600;
          padding: 10px 14px;
          cursor: pointer;
        }

        .step-button {
          border: 0;
          border-radius: 0;
          background: transparent;
          color: #2563eb;
          font-size: 14px;
          font-weight: 700;
          padding: 0;
          cursor: pointer;
          width: fit-content;
          text-decoration: none;
        }

        .steps-grid {
          display: grid;
          gap: 12px;
          margin-top: 14px;
        }

        .steps-layout {
          display: block;
        }

        .step-card {
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 14px;
          background: #fff;
          display: grid;
          gap: 10px;
        }

        .step-number {
          width: 30px;
          height: 30px;
          border-radius: 999px;
          background: #dbeafe;
          color: #1e3a8a;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
        }

        .footer {
          margin-top: 28px;
          background: var(--footer);
          color: var(--footer-text);
        }

        .footer-inner {
          max-width: 1024px;
          margin: 0 auto;
          padding: 18px 16px;
          display: grid;
          gap: 10px;
        }

        .footer-brand {
          margin: 0;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
        }

        .footer-links {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .footer-link {
          color: var(--footer-text);
          text-decoration: none;
          font-size: 14px;
        }

        .footer-link:hover {
          text-decoration: underline;
        }

        @media (min-width: 768px) {
          .container {
            padding: 0 24px;
          }

          .section {
            padding: 40px 0;
          }

          .hero-content {
            grid-template-columns: 1fr 1fr;
            align-items: start;
            gap: 24px;
          }

          h1 {
            font-size: 42px;
          }

          h2 {
            font-size: 36px;
          }

          .cards-grid.three {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .steps-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .choice-grid {
            grid-template-columns: 1fr;
          }

          .footer-inner {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            padding: 20px 24px;
          }
        }

        @media (min-width: 1024px) {
          .container {
            max-width: 1160px;
            padding: 0 28px;
          }

          .section {
            padding: 56px 0;
          }

          .hero {
            padding-top: 28px;
            padding-bottom: 24px;
          }

          .hero-content {
            grid-template-columns: 1.08fr 0.92fr;
            align-items: center;
            gap: 34px;
          }

          .hero-left {
            gap: 16px;
          }

          .hero-right {
            gap: 14px;
          }

          .hero-intro {
            max-width: 45ch;
          }

          .hero-right .cta-wrap {
            justify-content: center;
            align-items: center;
          }

          .hero-right .microcopy {
            justify-content: center;
          }

          .form-embed {
            min-height: 280px;
            align-content: start;
          }


          .cards-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }

          .differentiators-title {
            text-align: center !important;
            font-size: 23px !important;
          }

          .benefits-cards {
            order: 1;
          }

          .benefits-intro {
            order: 2;
          }

          .cards-grid .card {
            min-height: 110px;
            display: flex;
            align-items: center;
          }

          .cards-grid.three .card {
            min-height: 170px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            gap: 8px;
            text-align: center;
          }

          .steps-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }

          .step-card {
            min-height: 255px;
            align-content: start;
          }

          .step-number {
            width: 36px;
            height: 36px;
            font-size: 16px;
          }

          .bottom-image {
            max-width: 520px;
            margin-top: 22px;
          }

          .steps-layout {
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: stretch;
            gap: 24px;
            margin-top: 14px;
          }

          .steps-layout .steps-grid {
            margin-top: 0;
            grid-template-columns: 1fr;
            height: 100%;
          }

          .steps-layout .bottom-image {
            margin-top: 0;
            max-width: none;
            height: 100%;
          }

          .steps-layout .bottom-image img {
            height: 100%;
            object-fit: cover;
          }

          .steps-layout .step-card {
            min-height: 0;
            height: 100%;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
          }

          .steps-layout .step-card p,
          .steps-layout .step-card .step-button {
            align-self: flex-start;
          }
        }
      `}</style>

      <main className="page">
        <header className="topbar">
          <div className="container">
            <img src={logoFlexToPay} alt="Flex To Pay" />
          </div>
        </header>

        <section className="hero section">
          <div className="container hero-content">
            <div className="hero-left">
              <p className="eyebrow">TPV con pagos integrados para tu negocio</p>
              <h1>Empieza a cobrar con tarjeta desde 25€/mes</h1>
              <p className="hero-intro">
                Responde en 2 minutos y obtén la oferta de TPV que mejor se adapta a tus
                necesidades.
              </p>

              <div className="hero-image">
                <img src={image1} alt="" />
              </div>
            </div>

            <div className="hero-right">
              <FormEmbed />

              <div className="cta-wrap">
                <button type="button" className="primary-button" onClick={scrollToForm}>
                  Solicitar presupuesto gratis
                </button>
                <p className="microcopy">
                  <span>Gratis</span>
                  <span>Sin compromiso</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section differentiators-section">
          <div className="container">
            <p className="eyebrow">¿Por qué elegirnos?</p>
            <h2 className="differentiators-title">Empieza a cobrar más fácil y sin complicaciones</h2>

            <div className="cards-grid">
              <article className="card">
                <ul><li>Sin compromiso</li></ul>
              </article>
              <article className="card">
                <ul><li>Atención al cliente incluida</li></ul>
              </article>
              <article className="card">
                <ul><li>Sin costes ocultos</li></ul>
              </article>
            </div>

            <div className="section-cta">
              <button type="button" className="outline-button" onClick={scrollToForm}>
                Saber más
              </button>
              <button type="button" className="primary-button" onClick={scrollToForm}>
                Solicitar presupuesto
              </button>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container benefits-container">
            <p className="eyebrow">Ventajas</p>
            <h2>Impulsa tu negocio con un TPV rápido e intuitivo</h2>
            <p className="benefits-intro">
              Acepta pagos con tarjeta, contactless y móvil y simplifica tu día a día con una
              solución completa, rápida y adaptada a tu negocio.
            </p>

            <div className="cards-grid three benefits-cards">
              <BenefitItem
                title="Todo en uno"
                text="Controla tus ventas y cobros desde un solo lugar, sin complicaciones."
              />
              <BenefitItem
                title="Fácil de usar"
                text="Empieza a cobrar en minutos gracias a una configuración rápida e intuitiva."
              />
              <BenefitItem
                title="Adaptado a tu negocio"
                text="Elige el hardware y funcionalidades que necesitas."
              />
            </div>

            <div className="section-cta">
              <button type="button" className="primary-button" onClick={scrollToForm}>
                Solicitar presupuesto
              </button>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <p className="eyebrow">Cómo empezar</p>
            <h2>Empieza a cobrar en 3 pasos</h2>
            <p>
              Tres pasos rápidos, sin compromiso, para empezar a aceptar pagos en tu negocio.
            </p>

            <div className="steps-layout">
              <div className="steps-grid">
                <StepItem
                  title="Completa el formulario"
                  text="En menos de 2 minutos gratis y sin compromiso"
                  cta="Empieza ahora"
                  onClick={scrollToForm}
                />
                <StepItem
                  title="Te llamamos"
                  text="Recibe asesoramiento personalizado para elegir tu TPV"
                  cta="Programa tu llamada"
                  onClick={scrollToForm}
                />
                <StepItem
                  title="Recibe tu solución y empieza a cobrar"
                  text="Pon en marcha tu TPV y acepta pagos desde el primer día"
                  cta="Ver mi oferta"
                  onClick={scrollToForm}
                />
              </div>

              <div className="bottom-image">
                <img src={image2} alt="" />
              </div>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-inner">
            <p className="footer-brand">Flex To Pay © 2026</p>
            <nav className="footer-links" aria-label="Enlaces legales">
              <a href="#" className="footer-link">
                Cookies
              </a>
              <a href="#" className="footer-link">
                Aviso legal
              </a>
              <a href="#" className="footer-link">
                Términos de uso
              </a>
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}
