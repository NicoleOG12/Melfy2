import React from 'react';

const HowItWorks: React.FC = () => {
    const steps = [
        {
            title: "Para Confeiteiras",
            description: "Cadastre seus doces, gerencie pedidos e encante seus clientes com facilidade e amor.",
            icon: "fas fa-cookie-bite",
            color: "bg-mellow-yellow-400",
            buttonText: "Quero vender meus doces",
            buttonColor: "bg-mellow-yellow-400 hover:bg-mellow-yellow-500",
            link: "/vender"
        },
        {
            title: "Para Compradores",
            description: "Encontre os melhores doces da sua região e faça pedidos com apenas alguns cliques.",
            icon: "fas fa-shopping-bag",
            color: "bg-sweet-pink",
            buttonText: "Quero saborear",
            buttonColor: "bg-sweet-pink hover:bg-pink-300",
            link: "/login"
        },
        {
            title: "Para Entregadores",
            description: "Conecte-se com confeiteiras próximas e garanta entregas rápidas e seguras.",
            icon: "fas fa-motorcycle",
            color: "bg-mellow-yellow-500",
            buttonText: "Quero entregar",
            buttonColor: "bg-mellow-yellow-500 hover:bg-mellow-yellow-600",
            link: "/login"
        }
    ];

    return (
        <section id="how-it-works" className="py-20 bg-cosy-brown-100 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-cosy-brown-700">
                        <span className="font-delius text-5xl md:text-6xl">Como funciona?</span><br />
                        é simples e doce!
                    </h2>
                    <p className="text-lg md:text-xl text-cosy-brown-600 max-w-2xl mx-auto">
                        Cada papel no Melfy tem um jeitinho especial — escolha o seu e descubra como é fácil adoçar o dia!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                            <div className={`${step.color} p-6 rounded-full mb-6 text-white`}>
                                <i className={`${step.icon} text-4xl`}></i>
                            </div>
                            <h3 className="text-2xl font-bold text-cosy-brown-700 mb-4 text-center">{step.title}</h3>
                            <p className="text-cosy-brown-600 mb-6 text-center flex-grow">
                                {step.description}
                            </p>
                            <a href={step.link} className={`w-full px-6 py-3 ${step.buttonColor} text-cosy-brown-700 rounded-full font-bold text-center transition-colors flex items-center justify-center`}>
                                {step.buttonText} <i className={`${step.icon.split(' ')[1]} ml-2`}></i>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
