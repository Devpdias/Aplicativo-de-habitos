import Calendario from "./calendario";
import EstatisticaMes from "./estatisticaMes";
import EstatisticaSemana from "./estatisticaSemana"


function Estatisticas() {
    return (
        <div>
            <Calendario></Calendario>
            <EstatisticaMes></EstatisticaMes>
            <EstatisticaSemana></EstatisticaSemana>
        </div>
    )
}

export default Estatisticas