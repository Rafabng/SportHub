
import { useState } from "react";

import Header from "../components/Header.jsx";
import NavBar from "../components/NavBar.jsx";
import Menu from "../components/Menu.jsx";
import Carrossel from "../components/Carrossel.jsx";

import jogosFutebol from "../data/jogos.js";
import timesFutebol from "../data/times.js";

import jogosBasquete from "../data/jogosNBA.js";
import timesBasquete from "../data/timesNBA.js";

import { agruparPorCampeonato, statusDoJogo } from "../utils/jogo.js";
import useFavoritos from "../utils/useFavoritos.js";

import "./Home.css";

const FILTROS = [
    { id: "todos", rotulo: "Todos" },
    { id: "aovivo", rotulo: "Ao vivo" },
    { id: "agendado", rotulo: "Próximos" },
    { id: "finalizado", rotulo: "Finalizados" },
];

const PAGINAS_DO_MENU = {
    inicio: "home",
};

export default function Home({
    usuario,
    aoNavegar,
    aoSair,
    esporte,
    aoSelecionarEsporte,
    aoAbrirPartida
}) {
    const [filtro, setFiltro] = useState("todos");

    // A modalidade acompanha o esporte selecionado na NavBar.
    const modalidade = esporte === "basquete"
        ? "basquete"
        : esporte === "todos"
            ? "todos"
            : "futebol";

    // Seleciona os jogos conforme a modalidade.
    const jogosDaModalidade = modalidade === "futebol"
        ? jogosFutebol
        : modalidade === "basquete"
            ? jogosBasquete
            : [...jogosFutebol, ...jogosBasquete];

    // Seleciona os times conforme a modalidade.
    const timesDaModalidade = modalidade === "futebol"
        ? timesFutebol
        : modalidade === "basquete"
            ? timesBasquete
            : [...timesFutebol, ...timesBasquete];

    // Aplica o filtro selecionado.
    const jogosVisiveis = filtro === "todos"
        ? jogosDaModalidade
        : jogosDaModalidade.filter(
            (jogo) => statusDoJogo(jogo) === filtro
        );

    // Agrupa os jogos por campeonato.
    const grupos = agruparPorCampeonato(jogosVisiveis);

    // Calcula a quantidade de partidas ao vivo.
    const totalAoVivo = jogosDaModalidade.filter(
        (jogo) => statusDoJogo(jogo) === "aovivo"
    ).length;

    // Recupera os times favoritos do usuário.
    const { favoritos } = useFavoritos(usuario);

    // Apresenta somente os times favoritos da modalidade selecionada.
    const seguindo = timesDaModalidade
        .filter((time) => favoritos.includes(time.id))
        .map((time) => ({
            nome: time.nome,
            escudo: time.logo
        }));

    function aoSelecionarMenu(id) {
        const pagina = PAGINAS_DO_MENU[id];

        if (pagina) {
            aoNavegar(pagina);
        }
    }

    return (
        <>
            <Header
                usuario={usuario}
                aoNavegar={aoNavegar}
                aoSair={aoSair}
            />

            <NavBar
                ativo={esporte}
                aoSelecionar={(novoEsporte) => {
                    setFiltro("todos");
                    aoSelecionarEsporte(novoEsporte);
                }}
            />

            <div className="home__layout">
                <Menu
                    ativo="inicio"
                    badges={{ partidas: totalAoVivo }}
                    seguindo={seguindo}
                    aoSelecionar={aoSelecionarMenu}
                />

                <main className="home__conteudo">

                    {/* Filtros das partidas */}
                    <div className="home__filtros">
                        {FILTROS.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className="home__filtro"
                                aria-pressed={filtro === item.id}
                                onClick={() => setFiltro(item.id)}
                            >
                                {item.rotulo}
                            </button>
                        ))}
                    </div>

                    {/* Mensagem quando não existem partidas */}
                    {grupos.length === 0 && (
                        <p className="home__vazio">
                            Nenhum jogo nesta categoria agora. Tente outro filtro.
                        </p>
                    )}

                    {/* Carrosséis organizados por campeonato */}
                    {grupos.map((grupo) => (
                        <Carrossel
                            key={grupo.campeonato.id}
                            titulo={grupo.campeonato.nome}
                            logo={grupo.campeonato.logo}
                            jogos={grupo.jogos}
                            aoSelecionarJogo={(jogo) => {
                                const modalidadeDoJogo = jogosBasquete.includes(jogo)
                                    ? "basquete"
                                    : "futebol";

                                aoAbrirPartida(jogo, modalidadeDoJogo);
                            }}
                        />
                    ))}

                </main>
            </div>
        </>
    );
}
