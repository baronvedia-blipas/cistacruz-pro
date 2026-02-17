'use client';

import Link from 'next/link';
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { Mail, Phone, MapPin } from 'lucide-react';

const navigation = {
    main: [
        { name: 'Proyectos', href: '/proyectos' },
        { name: 'Servicios', href: '/servicios' },
        { name: 'Sobre Nosotros', href: '/nosotros' },
        { name: 'Contacto', href: '/contacto' },
    ],
    services: [
        { name: 'Construcción Civil', href: '/servicios#construccion' },
        { name: 'Remodelación', href: '/servicios#remodelacion' },
        { name: 'Asesoría Técnica', href: '/servicios#asesoria' },
        { name: 'Preventas', href: '/servicios#preventas' },
    ],
    social: [
        { name: 'Facebook', href: '#', icon: FaFacebook },
        { name: 'Instagram', href: '#', icon: FaInstagram },
        { name: 'TikTok', href: 'https://www.tiktok.com/@cistacruzsrl', icon: FaTiktok },
        { name: 'WhatsApp', href: 'https://wa.me/591XXXXXXXX', icon: FaWhatsapp },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-secondary-900 text-white">
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                                <span className="text-white font-heading font-bold text-xl">C</span>
                            </div>
                            <span className="font-heading font-bold text-xl">CISTACRUZ</span>
                        </div>
                        <p className="text-primary-300 text-sm leading-relaxed">
                            Constructora con sede en el Comercial Albicar, 3er Anillo Interno. Más de 15 años
                            transformando Santa Cruz con proyectos de calidad.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-start gap-2 text-sm text-primary-300">
                                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                <span>Comercial Albicar, 3er Anillo Interno<br />Santa Cruz de la Sierra, Bolivia</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-primary-300">
                                <Phone className="w-5 h-5 flex-shrink-0" />
                                <span>+591 XXX XXXXX</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-primary-300">
                                <Mail className="w-5 h-5 flex-shrink-0" />
                                <span>info@cistacruz.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-4">Enlaces Rápidos</h3>
                        <ul className="space-y-2">
                            {navigation.main.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-primary-300 hover:text-accent transition-colors text-sm"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-4">Servicios</h3>
                        <ul className="space-y-2">
                            {navigation.services.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-primary-300 hover:text-accent transition-colors text-sm"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social & Hours */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-4">Síguenos</h3>
                        <div className="flex gap-3 mb-6">
                            {navigation.social.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-all hover:scale-110"
                                        aria-label={item.name}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                );
                            })}
                        </div>
                        <div className="text-sm text-primary-300">
                            <p className="font-semibold text-white mb-2">Horario de Atención</p>
                            <p>Lun - Vie: 8:00 - 18:00</p>
                            <p>Sábados: 9:00 - 13:00</p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-primary-400">
                    <p>&copy; {new Date().getFullYear()} Constructora Cistacruz SRL. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
