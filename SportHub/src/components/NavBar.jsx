
import "./NavBar.css";

const MODALIDADES = [
    { id: "todos", rotulo: "☰ Todos", disponivel: true },
    { id: "futebol", rotulo: "⚽ Futebol", disponivel: true },
    { id: "basquete", rotulo: "🏀 Basquete", disponivel: true },
    { id: "tenis", rotulo: "🎾 Tênis", disponivel: false },
    { id: "formula1", rotulo: "🏎️ Fórmula 1", disponivel: false },
    { id: "esports", rotulo: "🎮 E-sports", disponivel: false },
    { id: "volei", rotulo: "🏐 Vôlei", disponivel: false },
    { id: "futebol-americano", rotulo: "🏈 Futebol Americano", disponivel: false },
    { id: "futsal", rotulo: "⚽ Futsal", disponivel: false },
    { id: "ufc", rotulo: "🥊 UFC", disponivel: false },
    { id: "futebol-areia", rotulo: "⚽ Futebol de Areia", disponivel: false }
];

export default function NavBar({ modalidade, aoSelecionar }) {
    return (
        <nav className="navbar" aria-label="Modalidades esportivas">
            {MODALIDADES.map((item) => (
                <button
                    key={item.id}
                    type="button"
                    className={`navbar__item ${
                        modalidade === item.id ? "active" : ""
                    }`}
                    aria-pressed={
                        item.disponivel ? modalidade === item.id : undefined
                    }
                    disabled={!item.disponivel}
                    title={!item.disponivel ? "Em breve" : item.rotulo}
                    onClick={() => aoSelecionar(item.id)}
                >
                    {item.rotulo}
                </button>
            ))}
        </nav>
    );
}
