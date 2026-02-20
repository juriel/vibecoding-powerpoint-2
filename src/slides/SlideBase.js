import { LitElement, html, css } from 'lit';

export class SlideBase extends LitElement {
    static styles = css`
    :host {
      display: block;
      width: 100vw;
      height: 100vh;
      position: absolute;
      top: 0;
      left: 0;
      opacity: 0;
      transition: opacity 0.5s ease-in-out;
      pointer-events: none;
      z-index: 0;
    }

    :host([active]) {
      opacity: 1;
      pointer-events: auto;
      z-index: 1;
    }
  `;

    static properties = {
        active: { type: Boolean, reflect: true }
    };

    constructor() {
        super();
        this.active = false;
    }

    // Hook for when the slide becomes active
    onActivate() {
        console.log(`Slide ${this.tagName} activated`);
    }

    // Hook for when the slide becomes inactive
    onDeactivate() {
        console.log(`Slide ${this.tagName} deactivated`);
    }

    updated(changedProperties) {
        if (changedProperties.has('active')) {
            if (this.active) {
                this.onActivate();
            } else {
                this.onDeactivate();
            }
        }
    }

    createRenderRoot() {
        return this; // Disable Shadow DOM to use global Tailwind styles
    }
}
