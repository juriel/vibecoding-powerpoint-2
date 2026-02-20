import { LitElement, html, css } from 'lit';

export class Navigator extends LitElement {
    static properties = {
        currentSlide: { type: Number },
        slides: { type: Array }
    };

    constructor() {
        super();
        this.currentSlide = 0;
        this.slides = [];
        this.boundHandleKeyDown = this.handleKeyDown.bind(this);
    }

    connectedCallback() {
        super.connectedCallback();
        window.addEventListener('keydown', this.boundHandleKeyDown);
        this.initSlides();
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        window.removeEventListener('keydown', this.boundHandleKeyDown);
    }

    initSlides() {
        // This will be populated by the main app or by querying children
        // For now, we assume slides are passed or slotted
        this.updateSlideVisibility();
    }

    handleKeyDown(event) {
        if (event.key === 'ArrowRight' || event.key === 'Space') {
            this.nextSlide();
        } else if (event.key === 'ArrowLeft') {
            this.prevSlide();
        }
    }

    nextSlide() {
        if (this.currentSlide < this.slides.length - 1) {
            this.currentSlide++;
            this.updateSlideVisibility();
        }
    }

    prevSlide() {
        if (this.currentSlide > 0) {
            this.currentSlide--;
            this.updateSlideVisibility();
        }
    }

    updateSlideVisibility() {
        this.slides.forEach((slide, index) => {
            if (index === this.currentSlide) {
                slide.setAttribute('active', '');
            } else {
                slide.removeAttribute('active');
            }
        });
    }

    registerSlide(slideElement) {
        this.slides.push(slideElement);
        this.updateSlideVisibility();
    }

    render() {
        return html`
            <div class="fixed bottom-6 right-6 z-50 flex items-center gap-4 p-2 pl-4 pr-2 bg-black/20 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl transition-all hover:bg-black/30">
                <span class="text-sm font-medium tracking-widest text-white/80 font-mono">
                    ${String(this.currentSlide + 1).padStart(2, '0')} <span class="text-white/30 mx-1">/</span> ${String(this.slides.length).padStart(2, '0')}
                </span>
                
                <div class="flex gap-1">
                    <button @click="${this.prevSlide}" 
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                        ?disabled="${this.currentSlide === 0}">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button @click="${this.nextSlide}" 
                        class="w-10 h-10 flex items-center justify-center rounded-full bg-aixa-blue hover:bg-brand-blue-light text-white transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(0,91,183,0.3)] hover:shadow-[0_0_20px_rgba(0,91,183,0.5)]"
                        ?disabled="${this.currentSlide === this.slides.length - 1}">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
            <slot></slot>
        `;
    }

    createRenderRoot() {
        return this;
    }
}

customElements.define('presentation-navigator', Navigator);
