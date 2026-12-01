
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

function converterTime(time, lado) {
    if (!time) {
        return {
            nome: "Time não informado",
            logo: "",
            cor: lado === "casa" ? "#2563eb" : "#dc2626"
        };
    }

    return {
        ...time,
        nome: time.nome || "Time não informado",
        logo: time.logo || "",
        cor: time.cor || (lado === "casa" ? "#2563eb" : "#dc2626")
    };
}

function converterJogo(jogo, modalidade) {
    if (!jogo) return partidaExemplo;

    const campeonatoOriginal = jogo.campeonato;

    const nomeCampeonato =
        typeof campeonatoOriginal === "string"
            ? campeonatoOriginal
            : campeonatoOriginal?.nome || "Competição";

    const competicao = {
        ...(typeof campeonatoOriginal === "object" && campeonatoOriginal
            ? campeonatoOriginal
            : {}),
        nome: nomeCampeonato,
        rodada:
            campeonatoOriginal?.rodada ||
            jogo.rodada ||
            ""
    };

    const estadio =
        typeof jogo.estadio === "string"
            ? jogo.estadio
            : jogo.estadio?.nome || "";

    return {
        ...jogo,

        casa: converterTime(jogo.timeCasa, "casa"),
        visitante: converterTime(jogo.timeVisitante, "visitante"),

        placar: {
            casa: jogo.placarCasa ?? 0,
            visitante: jogo.placarVisitante ?? 0
        },

        competicao,

        campeonato: nomeCampeonato,

        status: jogo.situacao || "Agendado",

        minuto: jogo.minuto || jogo.horario || "",

        horario: jogo.horario || "",

        gols: jogo.gols || {
            casa: [],
            visitante: []
        },

        estatisticas: Array.isArray(jogo.estatisticas)
            ? jogo.estatisticas
            : [],

        transmissoes: jogo.transmissoes || [],

        estadio,

        modalidade
    };
}

export default function Estatisticas({
    usuario,
    aoNavegar,
    aoSair,
    aoExigirLogin,
    jogoSelecionado,
    modalidade = "futebol",
    esporte,
    aoSelecionarEsporte
}) {
    const [abaAtiva, setAbaAtiva] = useState("estatisticas");

    const partida = jogoSelecionado
        ? converterJogo(jogoSelecionado, modalidade)
        : partidaExemplo;

    const aba = ABAS.find((item) => item.id === abaAtiva);

    const coresDosTimes = {
        "--cor-casa": partida.casa.cor || "#2563eb",
        "--cor-visitante": partida.visitante.cor || "#dc2626"
    };

    return (
        <div className="match-page">
            <Header
                usuario={usuario}
                aoNavegar={aoNavegar}
                aoSair={aoSair}
            />

            <NavBar
                ativo={esporte}
                aoSelecionar={aoSelecionarEsporte}
            />

            <main className="match-main" style={coresDosTimes}>
                <MatchHeader
                    partida={partida}
                    usuario={usuario}
                    aoExigirLogin={aoExigirLogin}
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
                                    {aba?.rotulo}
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
                        {partida.transmissoes?.length > 0 && (
                            <WhereToWatch
                                transmissoes={partida.transmissoes}
                            />
                        )}

                        {partida.estadio && (
                            <MatchVenue estadio={partida.estadio} />
                        )}
                    </aside>
                </div>
            </main>
        </div>
    );
}
