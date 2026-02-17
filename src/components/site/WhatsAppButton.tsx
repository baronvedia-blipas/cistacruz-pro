'use client';

import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/591XXXXXXXX?text=Hola%2C%20me%20gustaría%20obtener%20más%20información%20sobre%20sus%20proyectos"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-large hover:scale-110 hover:shadow-xl transition-all duration-300 animate-pulse-slow group"
            aria-label="Contactar por WhatsApp"
        >
            <FaWhatsapp className="w-8 h-8 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-12 right-0 bg-secondary-900 text-white px-4 py-2 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                ¿Necesitas ayuda?
            </span>
        </a>
    );
}
