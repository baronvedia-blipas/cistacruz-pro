'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const navigation = [
    { name: 'Inicio', href: '/' },
    { name: 'Proyectos', href: '/proyectos' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Contacto', href: '/contacto' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-navbar transition-all duration-300 ${isScrolled
                    ? 'bg-white/95 backdrop-blur-lg shadow-medium'
                    : 'bg-white/80 backdrop-blur-sm'
                }`}
        >
            <div className="container-custom">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                            <span className="text-white font-heading font-bold text-xl">C</span>
                        </div>
                        <span className="font-heading font-bold text-xl text-secondary-900 tracking-tight">
                            CISTACRUZ
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-primary-700 hover:text-accent font-medium transition-colors relative group"
                            >
                                {item.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}

                        <a
                            href="https://wa.me/591XXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                        >
                            <FaWhatsapp className="w-5 h-5" />
                            WhatsApp
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg hover:bg-primary-100 transition-colors"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6 text-secondary-900" />
                        ) : (
                            <Menu className="w-6 h-6 text-secondary-900" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-primary-200 shadow-large animate-slide-down">
                    <div className="container-custom py-4 space-y-2">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="block px-4 py-3 rounded-lg text-primary-700 hover:bg-primary-50 hover:text-accent font-medium transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <a
                            href="https://wa.me/591XXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary w-full justify-center mt-4"
                        >
                            <FaWhatsapp className="w-5 h-5" />
                            WhatsApp
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
