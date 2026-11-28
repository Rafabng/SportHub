
import time from "./times.js";
import campeonato from "./campeonatos.js";

const buscarTime = (id) => time.find((t) => t.id === id);

function criarEstatisticas(dados) {
    return [
        {
            id: "posse",
            nome: "Posse de bola",
            casa: dados.posseCasa,
            visitante: dados.posseVisitante,
            unidade: "%",
            destaque: true
        },
        {
            id: "finalizacoes",
            nome: "Finalizações",
            casa: dados.finalizacoesCasa,
            visitante: dados.finalizacoesVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "finalizacoesGol",
            nome: "Finalizações ao gol",
            casa: dados.finalizacoesGolCasa,
            visitante: dados.finalizacoesGolVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "escanteios",
            nome: "Escanteios",
            casa: dados.escanteiosCasa,
            visitante: dados.escanteiosVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "faltas",
            nome: "Faltas",
            casa: dados.faltasCasa,
            visitante: dados.faltasVisitante,
            unidade: "",
            destaque: false
        },
        {
            id: "cartoes",
            nome: "Cartões amarelos",
            casa: dados.cartoesCasa,
            visitante: dados.cartoesVisitante,
            unidade: "",
            destaque: false
        }
    ];
}

const jogos = [
    {
        id: 1,
        timeCasa: buscarTime("real-madrid"),
        timeVisitante: buscarTime("barcelona"),
        horario: "21:00",
        campeonato: campeonato[0],
        estadio: buscarTime("real-madrid").estadio,
        placarCasa: 2,
        placarVisitante: 1,
        situacao: "Ao Vivo",
        minuto: "73:28",
        estatisticas: criarEstatisticas({
            posseCasa: 58,
            posseVisitante: 42,
            finalizacoesCasa: 16,
            finalizacoesVisitante: 10,
            finalizacoesGolCasa: 7,
            finalizacoesGolVisitante: 4,
            escanteiosCasa: 6,
            escanteiosVisitante: 3,
            faltasCasa: 11,
            faltasVisitante: 14,
            cartoesCasa: 2,
            cartoesVisitante: 3
        })
    },

    {
        id: 2,
        timeCasa: buscarTime("barcelona"),
        timeVisitante: buscarTime("psg"),
        horario: "15:00",
        campeonato: campeonato[2],
        estadio: buscarTime("barcelona").estadio,
        placarCasa: 2,
        placarVisitante: 1,
        situacao: "Ao Vivo",
        minuto: "28:12",
        estatisticas: criarEstatisticas({
            posseCasa: 54,
            posseVisitante: 46,
            finalizacoesCasa: 13,
            finalizacoesVisitante: 11,
            finalizacoesGolCasa: 6,
            finalizacoesGolVisitante: 5,
            escanteiosCasa: 5,
            escanteiosVisitante: 4,
            faltasCasa: 12,
            faltasVisitante: 10,
            cartoesCasa: 1,
            cartoesVisitante: 2
        })
    },

    {
        id: 3,
        timeCasa: buscarTime("real-madrid"),
        timeVisitante: buscarTime("psg"),
        horario: "17:00",
        campeonato: campeonato[2],
        estadio: buscarTime("real-madrid").estadio,
        placarCasa: 3,
        placarVisitante: 0,
        situacao: "Finalizado",
        minuto: "90:00",
        estatisticas: criarEstatisticas({
            posseCasa: 61,
            posseVisitante: 39,
            finalizacoesCasa: 18,
            finalizacoesVisitante: 8,
            finalizacoesGolCasa: 9,
            finalizacoesGolVisitante: 2,
            escanteiosCasa: 8,
            escanteiosVisitante: 2,
            faltasCasa: 9,
            faltasVisitante: 16,
            cartoesCasa: 1,
            cartoesVisitante: 3
        })
    },

    {
        id: 4,
        timeCasa: buscarTime("atletico-madrid"),
        timeVisitante: buscarTime("athletic-bilbao"),
        horario: "16:30",
        campeonato: campeonato[0],
        estadio: buscarTime("atletico-madrid").estadio,
        placarCasa: 1,
        placarVisitante: 1,
        situacao: "Ao Vivo",
        minuto: "54:10",
        estatisticas: criarEstatisticas({
            posseCasa: 49,
            posseVisitante: 51,
            finalizacoesCasa: 10,
            finalizacoesVisitante: 12,
            finalizacoesGolCasa: 4,
            finalizacoesGolVisitante: 5,
            escanteiosCasa: 3,
            escanteiosVisitante: 6,
            faltasCasa: 15,
            faltasVisitante: 13,
            cartoesCasa: 3,
            cartoesVisitante: 2
        })
    },

    {
        id: 5,
        timeCasa: buscarTime("real-sociedad"),
        timeVisitante: buscarTime("real-betis"),
        horario: "14:00",
        campeonato: campeonato[0],
        estadio: buscarTime("real-sociedad").estadio,
        placarCasa: 2,
        placarVisitante: 0,
        situacao: "Finalizado",
        minuto: "90:00",
        estatisticas: criarEstatisticas({
            posseCasa: 56,
            posseVisitante: 44,
            finalizacoesCasa: 14,
            finalizacoesVisitante: 9,
            finalizacoesGolCasa: 5,
            finalizacoesGolVisitante: 3,
            escanteiosCasa: 7,
            escanteiosVisitante: 2,
            faltasCasa: 10,
            faltasVisitante: 12,
            cartoesCasa: 2,
            cartoesVisitante: 1
        })
    },

    {
        id: 6,
        timeCasa: buscarTime("sevilla"),
        timeVisitante: buscarTime("villarreal"),
        horario: "18:00",
        campeonato: campeonato[0],
        estadio: buscarTime("sevilla").estadio,
        placarCasa: 0,
        placarVisitante: 0,
        situacao: "Agendado",
        minuto: "00:00",
        estatisticas: []
    },

    {
        id: 7,
        timeCasa: buscarTime("flamengo"),
        timeVisitante: buscarTime("palmeiras"),
        horario: "21:30",
        campeonato: campeonato[1],
        estadio: buscarTime("flamengo").estadio,
        placarCasa: 2,
        placarVisitante: 2,
        situacao: "Ao Vivo",
        minuto: "81:45",
        estatisticas: criarEstatisticas({
            posseCasa: 52,
            posseVisitante: 48,
            finalizacoesCasa: 11,
            finalizacoesVisitante: 13,
            finalizacoesGolCasa: 5,
            finalizacoesGolVisitante: 6,
            escanteiosCasa: 4,
            escanteiosVisitante: 7,
            faltasCasa: 16,
            faltasVisitante: 18,
            cartoesCasa: 3,
            cartoesVisitante: 4
        })
    },

    {
        id: 8,
        timeCasa: buscarTime("corinthians"),
        timeVisitante: buscarTime("sao-paulo"),
        horario: "16:00",
        campeonato: campeonato[1],
        estadio: buscarTime("corinthians").estadio,
        placarCasa: 1,
        placarVisitante: 0,
        situacao: "Finalizado",
        minuto: "90:00",
        estatisticas: criarEstatisticas({
            posseCasa: 47,
            posseVisitante: 53,
            finalizacoesCasa: 8,
            finalizacoesVisitante: 12,
            finalizacoesGolCasa: 3,
            finalizacoesGolVisitante: 5,
            escanteiosCasa: 2,
            escanteiosVisitante: 5,
            faltasCasa: 19,
            faltasVisitante: 14,
            cartoesCasa: 4,
            cartoesVisitante: 2
        })
    },

    {
        id: 9,
        timeCasa: buscarTime("gremio"),
        timeVisitante: buscarTime("internacional"),
        horario: "18:30",
        campeonato: campeonato[1],
        estadio: buscarTime("gremio").estadio,
        placarCasa: 1,
        placarVisitante: 1,
        situacao: "Ao Vivo",
        minuto: "39:15",
        estatisticas: criarEstatisticas({
            posseCasa: 50,
            posseVisitante: 50,
            finalizacoesCasa: 12,
            finalizacoesVisitante: 10,
            finalizacoesGolCasa: 4,
            finalizacoesGolVisitante: 3,
            escanteiosCasa: 6,
            escanteiosVisitante: 4,
            faltasCasa: 14,
            faltasVisitante: 17,
            cartoesCasa: 2,
            cartoesVisitante: 3
        })
    },

    {
        id: 10,
        timeCasa: buscarTime("atletico-mg"),
        timeVisitante: buscarTime("cruzeiro"),
        horario: "19:00",
        campeonato: campeonato[1],
        estadio: buscarTime("atletico-mg").estadio,
        placarCasa: 3,
        placarVisitante: 1,
        situacao: "Finalizado",
        minuto: "90:00",
        estatisticas: criarEstatisticas({
            posseCasa: 55,
            posseVisitante: 45,
            finalizacoesCasa: 15,
            finalizacoesVisitante: 9,
            finalizacoesGolCasa: 7,
            finalizacoesGolVisitante: 3,
            escanteiosCasa: 5,
            escanteiosVisitante: 3,
            faltasCasa: 13,
            faltasVisitante: 16,
            cartoesCasa: 2,
            cartoesVisitante: 4
        })
    },

    {
        id: 11,
        timeCasa: buscarTime("botafogo"),
        timeVisitante: buscarTime("fluminense"),
        horario: "20:00",
        campeonato: campeonato[1],
        estadio: buscarTime("botafogo").estadio,
        placarCasa: 0,
        placarVisitante: 0,
        situacao: "Agendado",
        minuto: "00:00",
        estatisticas: []
    },

    {
        id: 12,
        timeCasa: buscarTime("bahia"),
        timeVisitante: buscarTime("fortaleza"),
        horario: "21:00",
        campeonato: campeonato[1],
        estadio: buscarTime("bahia").estadio,
        placarCasa: 2,
        placarVisitante: 1,
        situacao: "Finalizado",
        minuto: "90:00",
        estatisticas: criarEstatisticas({
            posseCasa: 57,
            posseVisitante: 43,
            finalizacoesCasa: 14,
            finalizacoesVisitante: 10,
            finalizacoesGolCasa: 6,
            finalizacoesGolVisitante: 4,
            escanteiosCasa: 8,
            escanteiosVisitante: 3,
            faltasCasa: 11,
            faltasVisitante: 15,
            cartoesCasa: 1,
            cartoesVisitante: 2
        })
    }
];

export default jogos;
