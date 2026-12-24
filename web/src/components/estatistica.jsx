import Calendario from "./calendario";
import EstatisticaMes from "./estatisticaMes";
import EstatisticaSemana from "./estatisticaSemana"


function Estatisticas() {
    return (
        <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold">Estatísticas</h1>
            <p className="text-gray-400 mt-1 mb-6">Acompanhe a porcentagem de hábitos concluídos em cada dia.</p>
            <div className="grid gap-6 lg:grid-cols-2">
                <Calendario></Calendario>
                <EstatisticaSemana></EstatisticaSemana>
                <div className="min-w-0 lg:col-span-2">
                    <EstatisticaMes></EstatisticaMes>
                </div>
            </div>
        </div>
    )
}

export default Estatisticas
