import React from 'react';
import { Link } from 'react-router-dom';
import { Cookie, ShoppingBag, Bike, ArrowRight } from 'lucide-react';

const HowItWorks: React.FC = () => {
    const steps = [
        {
            title: "Para Confeiteiras",
            description: "Cadastre seus doces, gerencie pedidos e encante seus clientes com facilidade e amor.",
            Icon: Cookie,
            color: "bg-mellow-yellow-400",
            buttonText: "Quero vender",
            buttonColor: "bg-mellow-yellow-400 hover:bg-mellow-yellow-500",
            link: "/login"
        },
        {
            title: "Para Compradores",
            description: "Encontre os melhores doces da sua região e faça pedidos com apenas alguns cliques.",
            Icon: ShoppingBag,
            color: "bg-sweet-pink",
            buttonText: "Quero saborear",
            buttonColor: "bg-sweet-pink hover:bg-pink-300 text-white",
            link: "/doces"
        },
        {
            title: "Para Entregadores",
            description: "Conecte-se com confeiteiras próximas e garanta entregas rápidas e seguras.",
            Icon: Bike,
            color: "bg-cosy-brown-600",
            buttonText: "Quero entregar",
            buttonColor: "bg-cosy-brown-600 hover:bg-cosy-brown-700 text-white",
            link: "/login"
        }
    ];

    return (
        <section id="how-it-works" className="py-24 bg-[#fff3f0] relative overflow-hidden">
            <div className="container mx-auto px-5 relative z-10">
                <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-6xl font-black mb-6 text-cosy-brown-700">
                        <span className="font-delius text-sweet-pink text-5xl md:text-7xl block mb-2">Como funciona?</span>
                        É simples e doce!
                    </h2>
                    <p className="text-xl md:text-2xl text-cosy-brown-400 max-w-2xl mx-auto font-medium">
                        Cada papel no Melfy tem um jeitinho especial — escolha o seu e descubra como é fácil adoçar o dia!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-white rounded-[4rem] shadow-[0_20px_50px_-15px_rgba(74,32,20,0.08)] p-12 flex flex-col items-center hover:shadow-[0_40px_80px_-15px_rgba(74,32,20,0.15)] transition-all duration-700 transform hover:-translate-y-4 group border border-cosy-brown-50/50">
                            <div className={`${step.color} p-10 rounded-[2.5rem] mb-10 text-white shadow-xl transform transition-all group-hover:scale-110 group-hover:rotate-6 duration-500`}>
                                <step.Icon className="w-12 h-12" />
                            </div>
                            <h3 className="text-4xl font-black text-cosy-brown-800 mb-2 pb-4 leading-normal text-center" style={{ fontFamily: "var(--font-delius), cursive" }}>{step.title}</h3>
                            <p className="text-cosy-brown-500 mb-10 mt-4 text-center flex-grow text-lg leading-snug font-medium">
                                {step.description}
                            </p>
                            <Link
                                to={step.link}
                                className={`w-full px-8 py-5 ${step.buttonColor} text-cosy-brown-800 rounded-[2rem] font-black text-center transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl active:scale-95 text-lg`}
                            >
                                {step.buttonText} <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
