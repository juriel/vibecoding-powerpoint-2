import { html, css } from 'lit';
import { SlideBase } from './SlideBase.js';
import * as THREE from 'three';

export class Slide1 extends SlideBase {
    static styles = [
        SlideBase.styles,
        css`
      .content {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        z-index: 10;
        opacity: 0;
        transition: opacity 1s ease-in-out 1s, transform 1s ease-out 1s;
      }

      :host([active]) .content {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
      }
      
      .logo {
        width: 300px;
        margin-bottom: 2rem;
        filter: drop-shadow(0 0 20px rgba(0, 91, 183, 0.5));
      }

      h1 {
        font-size: 2.5rem;
        font-weight: 300;
        letter-spacing: 0.1em;
        color: var(--brand-blue-lightest);
        text-shadow: 0 2px 4px rgba(0,0,0,0.5);
      }
      
      #canvas-container {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
      }
    `
    ];

    firstUpdated() {
        this.initThreeJS();
    }

    initThreeJS() {
        const container = this.renderRoot.querySelector('#canvas-container');
        const width = window.innerWidth;
        const height = window.innerHeight;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true });

        renderer.setSize(width, height);
        container.appendChild(renderer.domElement);

        // Cloud Shader Material
        const fragmentShader = `
      uniform float iTime;
      uniform vec2 iResolution;
      uniform vec3 iColor;

      // Noise function
      float hash(float n) { return fract(sin(n) * 43758.5453123); }
      float noise(vec3 x) {
        vec3 p = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        float n = p.x + p.y * 57.0 + 113.0 * p.z;
        return mix(mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
                       mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
                   mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
                       mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y), f.z);
      }

      void mainImage( out vec4 fragColor, in vec2 fragCoord ) {
        vec2 uv = fragCoord.xy / iResolution.xy;
        float time = iTime * 0.5;
        
        // Dynamic fog/clouds
        float f = 0.0;
        vec3 q = vec3(uv * 3.0, time);
        f  = 0.50000 * noise( q ); q = q * 2.02;
        f += 0.25000 * noise( q ); q = q * 2.03;
        f += 0.12500 * noise( q ); q = q * 2.01;
        f += 0.06250 * noise( q );
        
        // Lightning flashes
        float lightning = 0.0;
        if (hash(floor(time * 10.0)) > 0.95) {
             lightning = 0.5 * hash(time);
        }

        // Color mixing
        vec3 color = mix(vec3(0.0, 0.1, 0.2), iColor, f); // Dark blue base
        color += lightning * vec3(0.8, 0.9, 1.0); // flash

        fragColor = vec4(color, 1.0);
      }

      void main() {
        mainImage(gl_FragColor, gl_FragCoord.xy);
      }
    `;

        const uniforms = {
            iTime: { value: 0 },
            iResolution: { value: new THREE.Vector2(width, height) },
            iColor: { value: new THREE.Color('#005bb7') } // Aixa blue
        };

        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({
            uniforms: uniforms,
            fragmentShader: fragmentShader,
            vertexShader: `
        void main() {
          gl_Position = vec4( position, 1.0 );
        }
      `
        });

        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        camera.position.z = 1;

        const animate = () => {
            requestAnimationFrame(animate);
            uniforms.iTime.value += 0.01;
            renderer.render(scene, camera);
        };

        animate();

        window.addEventListener('resize', () => {
            renderer.setSize(window.innerWidth, window.innerHeight);
            uniforms.iResolution.value.set(window.innerWidth, window.innerHeight);
        });
    }

    render() {
        return html`
      <div id="canvas-container"></div>
      <div class="content">
        <img src="../images/aixa_logo_web.svg" class="logo" alt="Aixa Logo">
        <h1>El chatbot para ambientes corporativos</h1>
      </div>
    `;
    }
}

customElements.define('slide-one', Slide1);
