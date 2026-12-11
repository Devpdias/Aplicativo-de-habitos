import { NavLink } from "react-router";
import { PanelLeft, House, ListChecks, Star, ChartColumnIncreasing } from "lucide-react";

function classeDoLink({ isActive }) {
    const base = "flex items-center gap-2 px-3 py-2 rounded-md border-l-4 hover:bg-white/10"
    return isActive
        ? `${base} border-purple-400 bg-white/10`
        : `${base} border-transparent`
}

function Menu({ aberto, aoMudar }) {

    return (
        <nav className={`shrink-0 bg-[#1f2028] flex flex-col gap-2 overflow-hidden whitespace-nowrap transition-all duration-300 ${aberto ? "w-60 p-3" : "w-0 p-0 invisible"}`}>
            <button onClick={aoMudar} aria-label="Fechar menu"><PanelLeft className="size-5 shrink-0" /></button>
            <NavLink to="/" end className={classeDoLink}><House className="size-4 shrink-0" />Página inicial</NavLink>
            <NavLink to="/habitos" className={classeDoLink}><ListChecks className="size-4 shrink-0" />Hábitos</NavLink>
            <NavLink to="/importantes" className={classeDoLink}><Star className="size-4 shrink-0" />Importantes</NavLink>
            <NavLink to="/estatisticas" className={classeDoLink}><ChartColumnIncreasing className="size-4 shrink-0" />Estatisticas</NavLink>
        </nav>
    )
}

export default Menu