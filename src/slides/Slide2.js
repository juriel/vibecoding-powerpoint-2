import { html, css } from 'lit';
import { SlideBase } from './SlideBase.js';

export class Slide2 extends SlideBase {
  // Removed static styles as they are ignored in Light DOM

  render() {
    const items = [
      { title: "Que es Aixa Bot", desc: "El asistente inteligente corporativo." },
      { title: "Casos de Uso", desc: "Aplicaciones reales en tu empresa." },
      { title: "Clientes", desc: "Quienes confían en nosotros." },
      { title: "Arquitectura", desc: "Seguridad y escalabilidad." },
      { title: "Costos", desc: "Planes a tu medida." }
    ];

    return html`
      <div class="flex flex-col justify-center items-center h-full w-full bg-[radial-gradient(circle_at_center,var(--brand-blue-medium),var(--aixa-dark))] font-montserrat">
        <h2 class="text-6xl mb-16 text-brand-blue-lightest uppercase tracking-[0.2em] font-light transition-all duration-1000 ease-out transform ${this.active ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}">
            Agenda
        </h2>
        <div class="grid grid-cols-3 gap-8 w-4/5 max-w-6xl font-carlito">
          ${items.map((item, index) => html`
            <div class="bg-white/5 border border-white/10 backdrop-blur-md p-10 rounded-2xl cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:bg-white/15 hover:border-brand-blue-light hover:scale-110 hover:-translate-y-4 hover:shadow-[0_20px_40px_rgba(0,91,183,0.4)] hover:z-20 group relative overflow-hidden
                        ${this.active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}"
                 style="transition-delay: ${this.active ? (index * 100 + 200) + 'ms' : '0ms'}">
              <div class="absolute inset-0 bg-gradient-to-tr from-brand-blue-light/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <h3 class="text-3xl mb-4 text-aixa-light group-hover:text-white transition-colors relative z-10 font-bold">${item.title}</h3>
              <p class="text-lg text-brand-blue-lightest2 opacity-80 group-hover:opacity-100 transition-opacity relative z-10 font-light tracking-wide">${item.desc}</p>
            </div>
          `)}
        </div>
      </div>
    `;
  }
}

customElements.define('slide-two', Slide2);
