import Navbar from '@/components/site/Navbar';
import Footer from '@/components/site/Footer';
import WhatsAppButton from '@/components/site/WhatsAppButton';
import Hero from '@/components/site/Hero';
import AnimatedCounter from '@/components/site/AnimatedCounter';
import Link from 'next/link';
import { ArrowRight, Building2, Wrench, ClipboardCheck, Home } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Construcción Civil',
    description: 'Proyectos residenciales y comerciales desde el diseño hasta la entrega final.',
    href: '/servicios#construccion',
  },
  {
    icon: Wrench,
    title: 'Remodelación',
    description: 'Transformamos espacios existentes en ambientes modernos y funcionales.',
    href: '/servicios#remodelacion',
  },
  {
    icon: ClipboardCheck,
    title: 'Asesoría Técnica',
    description: 'Consultoría profesional en ingeniería, diseño estructural y supervisión de obras.',
    href: '/servicios#asesoria',
  },
  {
    icon: Home,
    title: 'Preventas',
    description: 'Oportunidades de inversión en proyectos inmobiliarios con planes de pago flexibles.',
    href: '/servicios#preventas',
  },
];

const featuredProjects = [
  {
    name: 'Edificio Albicar Tower',
    type: 'Preventa',
    location: '3er Anillo Interno',
    units: 24,
    image: '/images/proyecto-albicar-tower.jpg',
    badge: 'Preventa',
    badgeColor: 'bg-accent',
  },
  {
    name: 'Residencial Los Jardines',
    type: 'En Construcción',
    location: 'Zona Norte',
    units: 24,
    image: '/images/proyecto-jardines.jpg',
    badge: 'En Construcción',
    badgeColor: 'bg-secondary',
  },
  {
    name: 'Centro Comercial Plaza',
    type: 'Entregado',
    location: '4to Anillo',
    units: 12,
    image: '/images/proyecto-comercial.jpg',
    badge: 'Entregado',
    badgeColor: 'bg-green-500',
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Stats/Counter Section */}
        <AnimatedCounter />

        {/* Value Proposition */}
        <section className="section">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="heading-lg mb-6">
                ¿Por qué elegir <span className="text-accent">Cistacruz</span>?
              </h2>
              <p className="text-lg text-muted">
                Somos una constructora con sede en el Comercial Albicar, 3er Anillo Interno,
                comprometida con la excelencia en cada proyecto que emprendemos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card card-hover text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                </div>
                <h3 className="heading-sm mb-3">15+ Años de Experiencia</h3>
                <p className="text-muted">
                  Más de una década construyendo confianza y proyectos de alta calidad en Santa Cruz.
                </p>
              </div>

              <div className="card card-hover text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="heading-sm mb-3">Calidad Garantizada</h3>
                <p className="text-muted">
                  Utilizamos los mejores materiales y técnicas de construcción para asegurar durabilidad.
                </p>
              </div>

              <div className="card card-hover text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="heading-sm mb-3">Entrega Puntual</h3>
                <p className="text-muted">
                  Cumplimos con los plazos establecidos sin comprometer la calidad del trabajo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="section section-gray">
          <div className="container-custom">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="heading-lg mb-4">Proyectos Destacados</h2>
                <p className="text-lg text-muted">
                  Conocé nuestros desarrollos inmobiliarios más recientes
                </p>
              </div>
              <Link
                href="/proyectos"
                className="btn btn-secondary hidden md:inline-flex group"
              >
                Ver Todos
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <div
                  key={index}
                  className="card card-hover overflow-hidden p-0 group cursor-pointer"
                >
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-4 left-4 z-20 badge ${project.badgeColor}`}
                    >
                      {project.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="heading-sm mb-2">{project.name}</h3>
                    <p className="text-muted mb-4">
                      📍 {project.location} • {project.units} unidades
                    </p>
                    <Link
                      href="/proyectos"
                      className="text-accent font-semibold inline-flex items-center gap-2 group/link"
                    >
                      Más información
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8 md:hidden">
              <Link href="/proyectos" className="btn btn-secondary group">
                Ver Todos los Proyectos
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="section">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="heading-lg mb-6">Nuestros Servicios</h2>
              <p className="text-lg text-muted">
                Soluciones integrales para tus proyectos de construcción y remodelación
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={index}
                    href={service.href}
                    className="card card-hover text-center group"
                  >
                    <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="heading-sm mb-3">{service.title}</h3>
                    <p className="text-muted text-sm mb-4">{service.description}</p>
                    <span className="text-accent font-semibold inline-flex items-center gap-2">
                      Conocer más
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section bg-gradient-hero text-white">
          <div className="container-custom text-center">
            <h2 className="heading-lg mb-6">¿Listo para comenzar tu proyecto?</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Contactanos hoy y obtené una asesoría personalizada sin compromiso. Nuestro equipo
              está listo para ayudarte.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contacto" className="btn btn-primary btn-large">
                Solicitar Asesoría
              </Link>
              <Link
                href="https://wa.me/591XXXXXXXX"
                className="btn btn-outline btn-large border-white text-white hover:bg-white hover:text-secondary-900"
              >
                WhatsApp Directo
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
