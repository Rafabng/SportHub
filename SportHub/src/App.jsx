import { lazy, Suspense, useEffect, useState } from 'react';
import './App.css';

import Home from "./pages/Home.jsx";
import AvisoLogin from "./components/AvisoLogin.jsx";

const Login = lazy(() => import("./pages/Login.jsx"));
const Cadastro = lazy(() => import("./pages/Cadastro.jsx"));
const Estatisticas = lazy(() => import("./pages/Estatisticas.jsx"));

function Carregando() {
    return (
        <p
            role="status"
            style={{ padding: "48px 20px", textAlign: "center", color: "var(--cor-texto-secundario)" }}
        >
            Carregando…
        </p>
    );
}

const ROTAS = {
    home: "/",
    estatisticas: "/estatisticas",
    login: "/login",
    cadastro: "/cadastro",
};

function paginaDaUrl() {
    const caminho = window.location.pathname.replace(/\/+$/, "") || "/";
    return Object.keys(ROTAS).find((pagina) => ROTAS[pagina] === caminho) ?? "home";
}

const PAGINA_DO_ESPORTE = {
    todos: "home",
    futebol: "home",
};

function esporteDaPagina(pagina, atual) {
    const esportes = Object.keys(PAGINA_DO_ESPORTE).filter((id) => PAGINA_DO_ESPORTE[id] === pagina);
    if (esportes.length === 0) return atual; // página sem esporte (login, estatísticas...)
    return esportes.includes(atual) ? atual : esportes[0];
}

const CHAVE_USUARIO = "sporthub_usuario";

function lerUsuarioSalvo() {
    try {
        const salvo = JSON.parse(localStorage.getItem(CHAVE_USUARIO));
        return salvo?.email ? salvo : null;
    } catch {
        return null;
    }
}

function salvarUsuario(usuario) {
    try {
        if (usuario) localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario));
        else localStorage.removeItem(CHAVE_USUARIO);
    } catch {

    }
}

export default function App() {

    const [usuarioLogado, setUsuarioLogado] = useState(lerUsuarioSalvo);
    const [pagina, setPagina] = useState(paginaDaUrl);
    const [esporte, setEsporte] = useState(() => esporteDaPagina(paginaDaUrl(), "todos"));
    const [aviso, setAviso] = useState({ id: 0, visivel: false });

    function exigirLogin() {

        setAviso((atual) => ({ id: atual.id + 1, visivel: true }));
    }

    function fecharAviso() {
        setAviso((atual) => ({ ...atual, visivel: false }));
    }

    useEffect(() => {
        function aoMudarHistorico() {
            setPagina(paginaDaUrl());
            setEsporte((atual) => esporteDaPagina(paginaDaUrl(), atual));
            setAviso((atual) => ({ ...atual, visivel: false }));
        }

        window.addEventListener("popstate", aoMudarHistorico);
        return () => window.removeEventListener("popstate", aoMudarHistorico);
    }, []);

    function navegar(proximaPagina) {
        fecharAviso();
        if (proximaPagina !== pagina) {
            window.history.pushState(null, "", ROTAS[proximaPagina]);
        }
        setPagina(proximaPagina);
        setEsporte((atual) => esporteDaPagina(proximaPagina, atual));
    }

    function selecionarEsporte(id) {
        const destino = PAGINA_DO_ESPORTE[id];
        if (!destino) return;
        setEsporte(id);
        navegar(destino);
    }

    function aoLogar(email) {
        const usuario = { email };
        setUsuarioLogado(usuario);
        salvarUsuario(usuario);
        navegar("home");
    }

    function aoSair() {
        setUsuarioLogado(null);
        salvarUsuario(null);
        navegar("home");
    }

    return (
        <>
            <Suspense fallback={<Carregando />}>
                {pagina === "home" && (
                    <Home
                        usuario={usuarioLogado}
                        aoNavegar={navegar}
                        aoSair={aoSair}
                        esporte={esporte}
                        aoSelecionarEsporte={selecionarEsporte}
                    />
                )}

                {pagina === "estatisticas" && (
                    <Estatisticas
                        usuario={usuarioLogado}
                        aoNavegar={navegar}
                        aoSair={aoSair}
                        aoExigirLogin={exigirLogin}
                        esporte={esporte}
                        aoSelecionarEsporte={selecionarEsporte}
                    />
                )}

                {pagina === "login" && (
                    <Login
                        aoLogar={aoLogar}
                        aoNavegar={navegar}
                    />
                )}

                {pagina === "cadastro" && (
                    <Cadastro
                        aoLogar={aoLogar}
                        aoNavegar={navegar}
                    />
                )}
            </Suspense>

            {aviso.visivel && <AvisoLogin key={aviso.id} aoFechar={fecharAviso} />}
        </>
    );
}