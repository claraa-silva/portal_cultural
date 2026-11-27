import { useEffect, useState } from "react";
import {Link} from "react-router-dom";
import { SlArrowDown } from "react-icons/sl";
import { SlArrowUp } from "react-icons/sl";
import '../css/dicas.css'


function Dicas() {

    // expressoes idiomaticas
    
    const [expressoes, setExpressoes] = useState([])

    const [abertas, setAbertas] = useState({});

    const [filtro, setFiltro] = useState("todos");

    useEffect(()=> {
        fetch("http://localhost:8000/expressoes")
        .then((res) => res.json())
        .then((dados) => {
            console.log("expressoes recebidas", dados)
            setExpressoes(dados)
        })
        .catch(err => {
            console.error("Erro ao buscar expressões:", err);
        });
    }, [])
    
    return(
        <>  
            <section className="hero-dicas">
                <div className="hero-overlay"></div>

                <div className="hero-content">
                    <h1>Seu guia para explorar novos destinos</h1>

                    <h2>
                        Informações, expressões e experiências para aproveitar
                        melhor sua jornada pela América Latina.
                    </h2>
                </div>
            </section>
            <section id="filtro">
                <h2>O que você quer explorar?</h2>

                <p>
                    Escolha uma categoria para encontrar as dicas que mais combinam
                    com a sua jornada.
                </p>

                <div className="filtro-botoes">

                    <button className={filtro === "todos" ? "ativo" : ""} onClick={() => {
                        setFiltro("todos");
                    }}>
                        Todas as dicas
                    </button>

                    <button className={filtro === "aeroporto" ? "ativo" : ""} onClick={() => setFiltro("aeroporto")}>
                        Chegada ao aeroporto
                    </button>

                    <button className={filtro === "idioma" ? "ativo" : ""} onClick={() => setFiltro("idioma")}>
                        Expressões idiomáticas
                    </button>

                </div>
            </section>
            {(filtro === "todos" || filtro === "aeroporto") && (
                <section id="aeroporto">
                    <h2>O que fazer quando chegar ao aeroporto?</h2>
                    <p className="descricao-aeroporto">
                    Vai viajar e não sabe por onde começar? Não se preocupe! Preparamos um guia simples para ajudar você em cada etapa no aeroporto. Confira nossas dicas e viaje com mais tranquilidade!
                    </p>
                    <div id="container-aeroporto">
                        <div id="item-aeroporto">
                            <h3>1. Confira seu voo</h3>
                            <p>Verifique o horário, o número do voo e o terminal de embarque nos painéis informativos.</p>
                        </div>
                        <div id="item-aeroporto">
                            <h3>2. Faça o check-in</h3>
                            <p>Apresente seu documento e confirme sua passagem no balcão da companhia aérea ou pelo aplicativo.</p>
                        </div>
                        <div id="item-aeroporto">
                            <h3>3. Despache sua bagagem</h3>
                            <p>Se necessário, entregue suas malas no balcão e guarde o comprovante de despacho.</p>
                        </div>
                        <div id="item-aeroporto">
                            <h3>4. Passe pela segurança</h3>
                            <p>Siga as orientações dos funcionários e coloque seus pertences nas bandejas para inspeção.</p>
                        </div>
                        <div id="item-aeroporto">
                            <h3>5. Encontre seu portão</h3>
                            <p>Procure o número do portão indicado no cartão de embarque e aguarde o chamado.</p>
                        </div>
                        <div id="item-aeroporto">
                            <h3>6. Embarque!</h3>
                            <p>Tenha seu documento e cartão de embarque em mãos. Confira as orientações e aproveite sua viagem!</p>
                        </div>
                        <div id="item-aeroporto">
                            <h3>7. Importante!</h3>
                            <p>Chegue ao aeroporto com antecedência; leve documento de identificação válido; confira as regras de bagagem da companhia aérea; não perca de vista seus pertences; fique atento aos avisos sonoros e painéis.</p>
                        </div>
                    </div>
                </section>
            )}
            {(filtro === "todos" || filtro === "idioma") && (
                <section id="idioma">
                    <h2>Expressões Idiomáticas</h2>
                    <p className="descricao-idioma">
                        Algumas expressões podem ter significados bem diferentes
                        do que parecem. Descubra como os países da América Latina
                        usam a língua no dia a dia!
                    </p>
                    <ol className="lista">
                        {expressoes.map((expressao) => (
                            <li key={expressao.id} className="LI">
                                <strong>{expressao.texto}</strong>
                                <button className="botao-significado"
                                    onClick={() =>
                                        setAbertas({
                                        ...abertas,
                                        [expressao.id]: !abertas[expressao.id]
                                        })
                                    }
                                    >
                                    {abertas[expressao.id] ? <SlArrowUp /> : <SlArrowDown />}
                                </button>
                                {abertas[expressao.id] && (
                                <p>{expressao.significado}</p>
                                )}
                            </li>
                        ))}
                    </ol>
                </section>
            )}
            <section className="footer">
                <h2>Portal Cultural</h2>
                <p>Conectando culturas além das fronteiras.</p>
                <p>Plataforma desenvolvida por estudantes do IFSP • 2026</p>
            </section>
                
        </>
    )
}

export default Dicas;