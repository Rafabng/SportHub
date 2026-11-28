
import { useState } from 'react';
import './App.css';

import Login from "./pages/Login.jsx";
import Cadastro from "./pages/Cadastro.jsx";
import Estatisticas from "./pages/Estatisticas.jsx";
import Home from "./pages/Home.jsx";

export default function App() {

    const [usuarioLogado, setUsuarioLogado] = useState(null);
    const [pagina, setPagina] = useState("home");

    const [jogoSelecionado, setJogoSelecionado] = useState(null);
    const [modalidadeSelecionada, setModalidadeSelecionada] = useState("futebol");

    function aoLogar(email) {
        setUsuarioLogado({ email });
        setPagina("home");
    }

    function aoSair() {
        setUsuarioLogado(null);
        setPagina("home");
    }

    function abrirEstatisticas(jogo, modalidade) {
        setJogoSelecionado(jogo);
        setModalidadeSelecionada(modalidade);
        setPagina("estatisticas");
    }

    return (
        <>
            {pagina === "home" && (
                <Home
                    usuario={usuarioLogado}
                    aoNavegar={setPagina}
                    aoSair={aoSair}
                    aoAbrirPartida={abrirEstatisticas}
                />
            )}

            {pagina === "estatisticas" && (
                <Estatisticas
                    usuario={usuarioLogado}
                    aoNavegar={setPagina}
                    aoSair={aoSair}
                    jogoSelecionado={jogoSelecionado}
                    modalidade={modalidadeSelecionada}
                />
            )}

            {pagina === "login" && (
                <Login
                    aoLogar={aoLogar}
                    aoNavegar={setPagina}
                />
            )}

            {pagina === "cadastro" && (
                <Cadastro
                    aoLogar={aoLogar}
                    aoNavegar={setPagina}
                />
            )}
        </>
    );
}
