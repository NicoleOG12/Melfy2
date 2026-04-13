import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Users, Rocket, ChevronLeft, ChevronRight, Github, Linkedin, Gem, Star, Cookie } from 'lucide-react';

interface TeamMember {
    name: string;
    image: string;
    linkedin: string;
    github: string;
}

const teamMembers: TeamMember[] = [
    { name: 'Emilly Budri', image: '/assets/img/Membros/emilly.jpeg', linkedin: '#', github: 'https://github.com/EmillyBudriBognar' },
    { name: 'Íris Oliveira', image: '/assets/img/Membros/iris.jpg', linkedin: 'https://www.linkedin.com/in/%C3%ACris-oliveira-b22161365/', github: 'https://github.com/iris-oli' },
    { name: 'Nicole Oliveira', image: '/assets/img/Membros/nicole.png', linkedin: 'https://www.linkedin.com/in/nicole-oliveira-gon%C3%A7alves/', github: 'https://github.com/NicoleOG12' },
    { name: 'Stela dos Santos', image: '/assets/img/Membros/stela.jpg', linkedin: 'https://www.linkedin.com/in/stelasm/', github: 'https://github.com/stela-sm' },
    { name: 'Beatriz Prates', image: '/assets/img/Membros/beatriz.jpeg', linkedin: 'https://www.linkedin.com/in/beatriz-prates-1a40a5343/', github: 'https://github.com/beatrizpratess' },
];

const Counter: React.FC<{ target: number; label: string }> = ({ target, label }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                let start = 0;
                const end = target;
                const duration = 2000;
                const increment = end / (duration / 16);

                const timer = setInterval(() => {
                    start += increment;
                    if (start >= end) {
                        setCount(end);
                        clearInterval(timer);
                    } else {
                        setCount(Math.floor(start));
                    }
                }, 16);
                observer.disconnect();
            }
        }, { threshold: 0.5 });

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => observer.disconnect();
    }, [target]);

    return (
        <div className="text-center mb-6" ref={countRef}>
            <p className="text-5xl font-extrabold text-[#FFC027] leading-none mb-2">{count.toLocaleString()}</p>
            <p className="text-lg text-[#916D2A] font-semibold">{label}</p>
        </div>
    );
};

const RevealOnScroll: React.FC<{ children: React.ReactNode; delay?: string }> = ({ children, delay }) => {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        const { current } = domRef;
        if (current) observer.observe(current);

        return () => {
            if (current) observer.unobserve(current);
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            style={{ transitionDelay: delay }}
        >
            {children}
        </div>
    );
};

const Sobre: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsToShow, setItemsToShow] = useState(3);
    const autoPlayRef = useRef<(() => void) | null>(null);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) setItemsToShow(1);
            else if (window.innerWidth < 1024) setItemsToShow(2);
            else setItemsToShow(3);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev >= teamMembers.length - itemsToShow ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? Math.max(0, teamMembers.length - itemsToShow) : prev - 1));
    };

    autoPlayRef.current = nextSlide;

    useEffect(() => {
        const play = () => {
            if (autoPlayRef.current) autoPlayRef.current();
        };
        const interval = setInterval(play, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="min-h-screen bg-[#fefdf9]">
            {/* Hero Section */}
            <section
                className="relative py-32 md:py-48 text-center text-white bg-cover bg-center mt-[-84px]"
                style={{
                    backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80')"
                }}
            >
                <div className="container mx-auto px-6">
                    <h1 className="text-5xl md:text-6xl font-delius mb-6 animate-[fadeInUp_0.8s_ease-out]">Adoçando a vida, um pedido de cada vez.</h1>
                    <p className="text-xl md:text-2xl max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease-out_0.2s_both]">Nascemos da paixão por doces e do desejo de conectar os melhores confeiteiros artesanais diretamente a você.</p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24">

                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <RevealOnScroll>
                            <div className="rounded-2xl overflow-hidden shadow-2xl hover:scale-[1.02] transition-transform duration-500">
                                <img src="/assets/img/melfy.svg" alt="Melfy" className="w-full h-auto" />
                            </div>
                        </RevealOnScroll>
                        <RevealOnScroll delay="0.2s">
                            <div>
                                <h2 className="text-4xl font-bold mb-6 font-delius text-[#745720]">Nossa Doce Jornada</h2>
                                <p className="text-gray-600 mb-6 text-lg leading-relaxed">A Melfy começou como um pequeno sonho em uma cozinha caseira. Víamos o incrível talento de confeiteiros locais que criavam verdadeiras obras de arte, mas que muitas vezes não tinham a visibilidade que mereciam. Decidimos criar uma ponte: uma plataforma que não só facilita o delivery, mas que celebra a arte da confeitaria.</p>
                                <p className="text-gray-600 mb-8 text-lg leading-relaxed">De uma ideia simples, crescemos para nos tornar a maior comunidade de amantes de doces do Brasil, apoiando pequenos negócios e levando felicidade para milhares de lares.</p>

                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    <Counter target={500} label="Confeitarias Parceiras" />
                                    <Counter target={100000} label="Pedidos Entregues" />
                                    <Counter target={25000} label="Clientes Satisfeitos" />
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-[#FFF9E6]">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl text-center mb-16 font-delius text-[#745720] relative after:content-[''] after:block after:w-20 after:h-1 after:bg-[#FFC027] after:mx-auto after:mt-4">Nossos Ingredientes Secretos</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <Heart className="w-8 h-8" />, title: 'Paixão', desc: 'Somos apaixonados por doces e pela alegria que eles proporcionam.' },
                            { icon: <Sparkles className="w-8 h-8" />, title: 'Qualidade', desc: 'Selecionamos apenas confeitarias que usam os melhores ingredientes.' },
                            { icon: <Users className="w-8 h-8" />, title: 'Comunidade', desc: 'Apoiamos o crescimento de pequenos empreendedores locais.' },
                            { icon: <Rocket className="w-8 h-8" />, title: 'Inovação', desc: 'Buscamos constantemente a melhor experiência de delivery para você.' }
                        ].map((item, idx) => (
                            <RevealOnScroll key={idx} delay={`${idx * 0.1}s`}>
                                <div className="text-center p-10 bg-white rounded-2xl shadow-lg border border-[#FFEFBF] h-full hover:-translate-y-2 transition-all duration-300 group">
                                    <div className="w-20 h-20 bg-[#FFEFBF] text-[#745720] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#916D2A] group-hover:text-white group-hover:rotate-[360deg] transition-all duration-500">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-2xl mb-4 font-delius text-[#916D2A]">{item.title}</h3>
                                    <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                                </div>
                            </RevealOnScroll>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <h2 className="text-4xl text-center mb-6 font-delius text-[#745720]">Conheça Quem Faz Acontecer</h2>
                    <p className="text-center text-xl text-gray-500 max-w-3xl mx-auto mb-16">Nossa equipe apaixonada trabalha incansavelmente para conectar você às melhores experiências doces do Brasil.</p>

                    {/* Floating elements */}
                    <div className="absolute top-10 left-[5%] opacity-10 animate-[float_8s_ease-in-out_infinite]">
                        <Gem className="w-12 h-12 text-[#916D2A]" />
                    </div>
                    <div className="absolute bottom-15 right-[5%] opacity-10 animate-[float_10s_ease-in-out_infinite_reverse]">
                        <Star className="w-12 h-12 text-[#916D2A]" />
                    </div>

                    <div className="relative max-w-6xl mx-auto px-10">
                        <div className="overflow-hidden">
                            <div
                                className="flex transition-transform duration-500 ease-in-out gap-8 py-4"
                                style={{ transform: `translateX(calc(-${currentIndex} * (100% + 32px) / ${itemsToShow}))` }}
                            >
                                {teamMembers.map((member, idx) => (
                                    <div
                                        key={idx}
                                        className="shrink-0 bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-3 transition-all duration-500 text-center pb-8"
                                        style={{ width: `calc(${100 / itemsToShow}% - ${(32 * (itemsToShow - 1)) / itemsToShow}px)` }}
                                    >
                                        <div className="relative h-72 overflow-hidden group">
                                            <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#916D2A]/80 to-transparent flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                                                <div className="flex justify-center gap-4">
                                                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-[#FFC027] transition-all hover:-translate-y-1">
                                                        <Linkedin className="w-5 h-5" />
                                                    </a>
                                                    <a href={member.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-[#FFC027] transition-all hover:-translate-y-1">
                                                        <Github className="w-5 h-5" />
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-6">
                                            <h3 className="text-2xl font-bold font-delius text-[#745720]">{member.name}</h3>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={prevSlide}
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg border-2 border-[#FFEFBF] flex items-center justify-center text-[#916D2A] hover:bg-[#FFC027] hover:text-white transition-all z-20"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg border-2 border-[#FFEFBF] flex items-center justify-center text-[#916D2A] hover:bg-[#FFC027] hover:text-white transition-all z-20"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        <div className="flex justify-center mt-10 gap-3">
                            {teamMembers.slice(0, teamMembers.length - itemsToShow + 1).map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`w-3 h-3 rounded-full transition-all ${currentIndex === idx ? 'bg-[#FFC027] scale-125' : 'bg-[#FFEFBF]'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-24 bg-gradient-to-r from-[#9C6A2D] to-[#754F1F] text-white overflow-hidden relative">
                <div className="container mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">
                        <span className="font-delius text-5xl md:text-6xl block mb-4">Pronto para começar?</span>
                        Sua próxima aventura doce espera por você!
                    </h2>
                    <p className="text-xl mb-12 max-w-2xl mx-auto opacity-90">
                        Junte-se a milhares de confeiteiras e amantes de doces que já transformaram suas paixões em realidade com o Melfy.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/login" className="px-10 py-5 bg-[#FFDD4D] hover:bg-[#FFD11A] text-[#754F1F] rounded-full font-bold text-lg shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center">
                            Quero vender doces
                        </Link>
                        <Link to="/doces" className="px-10 py-5 bg-white hover:bg-gray-100 text-[#754F1F] rounded-full font-bold text-lg shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center">
                            <Cookie className="mr-2 w-5 h-5" /> Quero comprar doces
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Sobre;
