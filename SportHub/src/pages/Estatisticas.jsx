
import { useState } from "react";

import Header from "../components/Header.jsx";
import NavBar from "../components/NavBar.jsx";
import MatchHeader from "../components/MatchHeader.jsx";
import MatchTabs from "../components/MatchTabs.jsx";
import MatchStats from "../components/MatchStats.jsx";
import WhereToWatch from "../components/WhereToWatch.jsx";
import MatchVenue from "../components/MatchVenue.jsx";

import partidaExemplo from "../data/partida.js";

import "./Estatisticas.css";

const ABAS = [
    { id: "resumo", rotulo: "Resumo" },
    { id: "estatisticas", rotulo: "Estatísticas" },
    { id: "escalacoes", rotulo: "Escalações" },
    { id: "classificacao", rotulo: "Classificação" },
    { id: "comentarios", rotulo: "Comentários" },
    { id: "noticias", rotulo: "Notícias" }
];

// Gera siglas para equipes que ainda não possuem uma cadastrada
function obterSigla(time) {
    if (time.sigla) return time.sigla;

    const palavrasIgnoradas = ["de", "da", "do", "dos", "das"];

    const palavras = time.nome
        .split(/[\s-]+/)
        .filter((palavra) =>
            palavra && !palavrasIgnoradas.includes(palavra.toLowerCase())
        );

    if (palavras.length === 1) {
        return palavras[0].slice(0, 3).toUpperCase();
    }

    return palavras
        .slice(0, 3)
        .map((palavra) => palavra[0])
        .join("")
        .toUpperCase();
}

// Converte qualquer jogo para o formato utilizado pela tela de estatísticas
function converterJogo(jogo, modalidade) {
    const basquete = modalidade === "basquete";

    const status = jogo.situacao === "Ao Vivo"
        ? jogo.minuto
        : jogo.situacao === "Finalizado"
            ? "Finalizado"
            : "Agendado";

    function converterTime(time, lado) {
        return {
            id: time.id,
            nome: time.nome,
            sigla: obterSigla(time),
            logo: time.logo,
            cor: time.cor || (
                lado === "casa" ? "#17408b" : "#c8102e"
            )
        };
    }

    const estadio = typeof jogo.estadio === "string"
        ? {
            nome: jogo.estadio,
            cidade: jogo.cidade || "",
            foto: null
        }
        : jogo.estadio || {
            nome: "Local não informado",
            cidade: "",
            foto: null
        };

    return {
        id: jogo.id,
        modalidade,

        competicao: {
            nome: jogo.campeonato.nome,
            rodada: jogo.rodada || null
        },

        status,
        horario: jogo.horario || null,
        dataHora: jogo.dataHora || null,

        casa: converterTime(jogo.timeCasa, "casa"),
        visitante: converterTime(jogo.timeVisitante, "visitante"),

        placar: {
            casa: jogo.placarCasa,
            visitante: jogo.placarVisitante
        },

        gols: jogo.gols || {
            casa: [],
            visitante: []
        },

        estatisticas: Array.isArray(jogo.estatisticas)
            ? jogo.estatisticas
            : [],

        transmissoes: jogo.transmissoes || [],
        estadio
    };
}

export default function Estatisticas({
    usuario,
    aoNavegar,
    aoSair,
    jogoSelecionado,
    modalidade = "futebol"
}) {
    const [abaAtiva, setAbaAtiva] = useState("estatisticas");

    // Cada partida utiliza os seus próprios dados
    const partida = jogoSelecionado
        ? converterJogo(jogoSelecionado, modalidade)
        : partidaExemplo;

    const aba = ABAS.find((item) => item.id === abaAtiva);

    const coresDosTimes = {
        "--cor-casa": partida.casa.cor,
        "--cor-visitante": partida.visitante.cor
    };

    return (
        <div className="match-page">
            <Header
                usuario={usuario}
                aoNavegar={aoNavegar}
                aoSair={aoSair}
            />

            <NavBar
                modalidade={modalidade}
                aoSelecionar={() => aoNavegar("home")}
            />

            <main className="match-main" style={coresDosTimes}>
                <MatchHeader
                    partida={partida}
                    aoVoltar={() => aoNavegar("home")}
                />

                <MatchTabs
                    abas={ABAS}
                    abaAtiva={abaAtiva}
                    aoSelecionar={setAbaAtiva}
                />

                <div className="match-layout">
                    <div
                        id="painel-partida"
                        className="match-panel"
                        role="tabpanel"
                        aria-labelledby={`aba-${abaAtiva}`}
                        tabIndex={0}
                    >
                        {abaAtiva === "estatisticas" ? (
                            partida.estatisticas?.length > 0 ? (
                                <MatchStats partida={partida} />
                            ) : (
                                <section className="match-card match-card--vazio">
                                    <h2 className="match-card__titulo">
                                        Estatísticas da partida
                                    </h2>

                                    <p>
                                        {partida.status === "Agendado"
                                            ? "As estatísticas estarão disponíveis quando a partida começar."
                                            : "As estatísticas desta partida ainda não foram cadastradas."
                                        }
                                    </p>
                                </section>
                            )
                        ) : (
                            <section className="match-card match-card--vazio">
                                <h2 className="match-card__titulo">
                                    {aba.rotulo}
                                </h2>

                                <p>
                                    Esta seção ainda não está disponível para esta partida.
                                </p>
                            </section>
                        )}
                    </div>

                    <aside
                        className="match-aside"
                        aria-label="Informações da partida"
                    >
                        {partida.transmissoes.length > 0 && (
                            <WhereToWatch
                                transmissoes={partida.transmissoes}
                            />
                        )}

                        <MatchVenue estadio={partida.estadio} />
                    </aside>
                </div>
            </main>
        </div>
    );
}
