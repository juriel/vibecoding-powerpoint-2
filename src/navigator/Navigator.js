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

    createRenderRoot() {
        return this;
    }
}

customElements.define('presentation-navigator', Navigator);
