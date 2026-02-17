'use client';

import { useEffect, useRef, useState } from 'react';
import CountUp from 'react-countup';
import { CheckCircle2, Award, Users } from 'lucide-react';


const stats = [
    {
        icon: Award,
        value: 15,
        suffix: '+',
        label: 'Años de Experiencia',
    },
    {
        icon: CheckCircle2,
        value: 50,
        suffix: '+',
        label: 'Proyectos Completados',
    },
    {
        icon: Users,
        value: 200,
        suffix: '+',
        label: 'Familias Satisfechas',
    },
];

export default function AnimatedCounter() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="section bg-secondary-900 text-white">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className="text-center space-y-4 animate-fade-in"
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full mb-4">
                                    <Icon className="w-8 h-8" />
                                </div>
                                <div className="text-5xl md:text-6xl font-heading font-bold text-gradient">
                                    {isVisible ? (
                                        <CountUp
                                            end={stat.value}
                                            duration={2.5}
                                            suffix={stat.suffix}
                                            enableScrollSpy
                                            scrollSpyOnce
                                        />
                                    ) : (
                                        <span>0{stat.suffix}</span>
                                    )}
                                </div>
                                <div className="text-lg text-primary-200 font-medium">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
