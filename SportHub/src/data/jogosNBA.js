
import times from "./timesNBA.js";
import campeonatos from "./campeonatosNBA.js";

const buscarTime = (id) => times.find((time) => time.id === id);

const buscarCampeonato = (id) =>
    campeonatos.find((campeonato) => campeonato.id === id);

// Cria as estatísticas padronizadas para o componente MatchStats
function criarEstatisticas(dados) {
    return [
        {
            id: "pontos",
            nome: "Pontos",
            casa: dados.pontosCasa,
            visitante: dados.pontosVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "rebotes",
            nome: "Rebotes",
            casa: dados.rebotesCasa,
            visitante: dados.rebotesVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "assistencias",
            nome: "Assistências",
            casa: dados.assistenciasCasa,
            visitante: dados.assistenciasVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "roubos",
            nome: "Roubos de bola",
            casa: dados.roubosCasa,
            visitante: dados.roubosVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "bloqueios",
            nome: "Bloqueios",
            casa: dados.bloqueiosCasa,
            visitante: dados.bloqueiosVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "turnovers",
            nome: "Turnovers",
            casa: dados.turnoversCasa,
            visitante: dados.turnoversVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "arremessos",
            nome: "Aproveitamento nos arremessos",
            casa: dados.arremessosCasa,
            visitante: dados.arremessosVisitante,
            unidade: "%",
            destaque: false
        },
        {
            id: "tresPontos",
            nome: "Aproveitamento de 3 pontos",
            casa: dados.tresPontosCasa,
            visitante: dados.tresPontosVisitante,
            unidade: "%",
            destaque: false
        },
        {
            id: "lancesLivres",
            nome: "Aproveitamento nos lances livres",
            casa: dados.lancesLivresCasa,
            visitante: dados.lancesLivresVisitante,
            unidade: "%",
            destaque: false
        }
    ];
}

const jogosNBA = [
    // NBA
    {
        id: "nba-1",
        timeCasa: buscarTime("los-angeles-lakers"),
        timeVisitante: buscarTime("boston-celtics"),
        horario: "20:00",
        campeonato: buscarCampeonato("nba"),
        estadio: "Crypto.com Arena",
        placarCasa: 108,
        placarVisitante: 102,
        situacao: "Finalizado",
        minuto: "Final",

        estatisticas: criarEstatisticas({
            pontosCasa: 108,
            pontosVisitante: 102,
            rebotesCasa: 44,
            rebotesVisitante: 39,
            assistenciasCasa: 27,
            assistenciasVisitante: 23,
            roubosCasa: 8,
            roubosVisitante: 6,
            bloqueiosCasa: 5,
            bloqueiosVisitante: 4,
            turnoversCasa: 12,
            turnoversVisitante: 14,
            arremessosCasa: 48,
            arremessosVisitante: 44,
            tresPontosCasa: 37,
            tresPontosVisitante: 35,
            lancesLivresCasa: 82,
            lancesLivresVisitante: 78
        })
    },

    {
        id: "nba-2",
        timeCasa: buscarTime("golden-state-warriors"),
        timeVisitante: buscarTime("chicago-bulls"),
        horario: "21:30",
        campeonato: buscarCampeonato("nba"),
        estadio: "Chase Center",
        placarCasa: 96,
        placarVisitante: 91,
        situacao: "Ao Vivo",
        minuto: "Q4 02:15",

        estatisticas: criarEstatisticas({
            pontosCasa: 96,
            pontosVisitante: 91,
            rebotesCasa: 38,
            rebotesVisitante: 42,
            assistenciasCasa: 24,
            assistenciasVisitante: 19,
            roubosCasa: 7,
            roubosVisitante: 9,
            bloqueiosCasa: 3,
            bloqueiosVisitante: 5,
            turnoversCasa: 11,
            turnoversVisitante: 15,
            arremessosCasa: 45,
            arremessosVisitante: 41,
            tresPontosCasa: 39,
            tresPontosVisitante: 32,
            lancesLivresCasa: 85,
            lancesLivresVisitante: 76
        })
    },

    {
        id: "nba-3",
        timeCasa: buscarTime("new-york-knicks"),
        timeVisitante: buscarTime("brooklyn-nets"),
        horario: "22:00",
        campeonato: buscarCampeonato("nba"),
        estadio: "Madison Square Garden",
        placarCasa: 0,
        placarVisitante: 0,
        situacao: "Agendado",
        minuto: "00:00",
        estatisticas: []
    },

    {
        id: "nba-4",
        timeCasa: buscarTime("miami-heat"),
        timeVisitante: buscarTime("milwaukee-bucks"),
        horario: "19:30",
        campeonato: buscarCampeonato("nba"),
        estadio: "Kaseya Center",
        placarCasa: 104,
        placarVisitante: 99,
        situacao: "Finalizado",

        minuto: "Final",

        estatisticas: criarEstatisticas({
            pontosCasa: 104,
            pontosVisitante: 99,
            rebotesCasa: 41,
            rebotesVisitante: 37,
            assistenciasCasa: 25,
            assistenciasVisitante: 22,
            roubosCasa: 9,
            roubosVisitante: 7,
            bloqueiosCasa: 4,
            bloqueiosVisitante: 3,
            turnoversCasa: 10,
            turnoversVisitante: 13,
            arremessosCasa: 47,
            arremessosVisitante: 43,
            tresPontosCasa: 36,
            tresPontosVisitante: 34,
            lancesLivresCasa: 88,
            lancesLivresVisitante: 80
        })
    },

    {
        id: "nba-5",
        timeCasa: buscarTime("denver-nuggets"),
        timeVisitante: buscarTime("dallas-mavericks"),
        horario: "21:00",
        campeonato: buscarCampeonato("nba"),
        estadio: "Ball Arena",
        placarCasa: 88,
        placarVisitante: 85,
        situacao: "Ao Vivo",
        minuto: "Q3 04:32",

        estatisticas: criarEstatisticas({
            pontosCasa: 88,
            pontosVisitante: 85,
            rebotesCasa: 35,
            rebotesVisitante: 32,
            assistenciasCasa: 20,
            assistenciasVisitante: 18,
            roubosCasa: 6,
            roubosVisitante: 5,
            bloqueiosCasa: 4,
            bloqueiosVisitante: 2,
            turnoversCasa: 9,
            turnoversVisitante: 12,
            arremessosCasa: 46,
            arremessosVisitante: 43,
            tresPontosCasa: 34,
            tresPontosVisitante: 38,
            lancesLivresCasa: 79,
            lancesLivresVisitante: 81
        })
    },

    {
        id: "nba-6",
        timeCasa: buscarTime("oklahoma-city-thunder"),
        timeVisitante: buscarTime("phoenix-suns"),
        horario: "22:30",
        campeonato: buscarCampeonato("nba"),
        estadio: "Paycom Center",
        placarCasa: 0,
        placarVisitante: 0,
        situacao: "Agendado",
        minuto: "00:00",
        estatisticas: []
    },

    // NBA CUP
    {
        id: "nba-cup-1",
        timeCasa: buscarTime("boston-celtics"),
        timeVisitante: buscarTime("new-york-knicks"),
        horario: "20:00",
        campeonato: buscarCampeonato("nba-cup"),
        estadio: "TD Garden",
        placarCasa: 112,
        placarVisitante: 105,
        situacao: "Finalizado",
        minuto: "Final",

        estatisticas: criarEstatisticas({
            pontosCasa: 112,
            pontosVisitante: 105,
            rebotesCasa: 46,
            rebotesVisitante: 40,
            assistenciasCasa: 29,
            assistenciasVisitante: 24,
            roubosCasa: 10,
            roubosVisitante: 7,
            bloqueiosCasa: 6,
            bloqueiosVisitante: 3,
            turnoversCasa: 11,
            turnoversVisitante: 14,
            arremessosCasa: 49,
            arremessosVisitante: 45,
            tresPontosCasa: 40,
            tresPontosVisitante: 36,
            lancesLivresCasa: 86,
            lancesLivresVisitante: 82
        })
    },

    {
        id: "nba-cup-2",
        timeCasa: buscarTime("los-angeles-lakers"),
        timeVisitante: buscarTime("golden-state-warriors"),
        horario: "22:00",
        campeonato: buscarCampeonato("nba-cup"),
        estadio: "Crypto.com Arena",
        placarCasa: 105,
        placarVisitante: 112,
        situacao: "Finalizado",
        minuto: "Final",

        estatisticas: criarEstatisticas({
            pontosCasa: 105,
            pontosVisitante: 112,
            rebotesCasa: 39,
            rebotesVisitante: 43,
            assistenciasCasa: 22,
            assistenciasVisitante: 28,
            roubosCasa: 6,
            roubosVisitante: 9,
            bloqueiosCasa: 3,
            bloqueiosVisitante: 5,
            turnoversCasa: 14,
            turnoversVisitante: 10,
            arremessosCasa: 44,
            arremessosVisitante: 48,
            tresPontosCasa: 33,
            tresPontosVisitante: 41,
            lancesLivresCasa: 81,
            lancesLivresVisitante: 87
        })
    }
];

export default jogosNBA;
