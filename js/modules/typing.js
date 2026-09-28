// =====================================================================
// 1. EFECTO DE ESCRITURA — Typing effect en el tagline del Hero
// =====================================================================
import { phrases } from '../config/phrases.js';

// Inicia después de que las animaciones CSS del hero se completen
const START_DELAY = 1100;
const PAUSE_BEFORE_ERASE = 2000;
const TYPE_SPEED = 80;
const ERASE_SPEED = 45;

export function initTyping() {
    const typingEl = document.getElementById('typingWord');
    if (!typingEl) return;

    let phraseIndex = 0;
    let charIndex = 0;
    let isErasing = false;

    function runTyping() {
        const current = phrases[phraseIndex];

        if (!isErasing) {
            // Escribir
            typingEl.textContent = current.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                // Pausa antes de borrar
                setTimeout(() => { isErasing = true; runTyping(); }, PAUSE_BEFORE_ERASE);
                return;
            }
        } else {
            // Borrar
            typingEl.textContent = current.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isErasing = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        setTimeout(runTyping, isErasing ? ERASE_SPEED : TYPE_SPEED);
    }

    setTimeout(runTyping, START_DELAY);
}
