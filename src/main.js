import '../css/style.css';
import './navigator/Navigator.js';
import { Slide1 } from './slides/Slide1.js';
import { Slide2 } from './slides/Slide2.js';

// Initialize slides
document.addEventListener('DOMContentLoaded', () => {
    const navigator = document.getElementById('navigator');

    // We will define these classes later, but we can register them now
    const slide1 = document.createElement('slide-one');
    const slide2 = document.createElement('slide-two');

    navigator.appendChild(slide1);
    navigator.appendChild(slide2);

    navigator.registerSlide(slide1);
    navigator.registerSlide(slide2);
});
