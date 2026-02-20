import { html, css } from 'lit';
import { SlideBase } from './SlideBase.js';

export class Slide2 extends SlideBase {
    static styles = [
        SlideBase.styles,
        css`
      .container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        height: 100%;
        width: 100%;
        background: radial-gradient(circle at center, var(--brand-blue-medium), var(--aixa-dark));
      }

      h2 {
        font-size: 3rem;
        margin-bottom: 3rem;
        color: var(--brand-blue-lightest);
        text-transform: uppercase;
        letter-spacing: 0.2rem;
        opacity: 0;
        transform: translateY(-20px);
        transition: opacity 0.8s ease-out, transform 0.8s ease-out;
      }

      :host([active]) h2 {
        opacity: 1;
        transform: translateY(0);
      }

      .agenda-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 2rem;
        width: 80%;
        max-width: 1200px;
      }

      .agenda-item {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        padding: 2rem;
        border-radius: 1rem;
        cursor: pointer;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        opacity: 0;
        transform: translateY(20px);
      }

      :host([active]) .agenda-item {
        opacity: 1;
        transform: translateY(0);
      }

      /* Staggered animation delays */
      :host([active]) .agenda-item:nth-child(1) { transition-delay: 0.2s; }
      :host([active]) .agenda-item:nth-child(2) { transition-delay: 0.3s; }
      :host([active]) .agenda-item:nth-child(3) { transition-delay: 0.4s; }
      :host([active]) .agenda-item:nth-child(4) { transition-delay: 0.5s; }
      :host([active]) .agenda-item:nth-child(5) { transition-delay: 0.6s; }

      .agenda-item:hover {
        background: rgba(255, 255, 255, 0.15);
        border-color: var(--brand-blue-light);
        transform: scale(1.1) translateY(-10px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10;
      }

      .agenda-item h3 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
        color: var(--aixa-light);
      }

      .agenda-item p {
        font-size: 1rem;
        color: var(--brand-blue-lightest2);
        opacity: 0.8;
      }
    `
    ];

    render() {
        const items = [
            { title: "Que es Aixa Bot", desc: "El asistente inteligente corporativo." },
            { title: "Casos de Uso", desc: "Aplicaciones reales en tu empresa." },
            { title: "Clientes", desc: "Quienes confían en nosotros." },
            { title: "Arquitectura", desc: "Seguridad y escalabilidad." },
            { title: "Costos", desc: "Planes a tu medida." }
        ];

        return html`
      <div class="container">
        <h2>Agenda</h2>
        <div class="agenda-grid">
          ${items.map(item => html`
            <div class="agenda-item">
              <h3>${item.title}</h3>
              <p>${item.desc}</p>
            </div>
          `)}
        </div>
      </div>
    `;
    }
}

customElements.define('slide-two', Slide2);
