import { useEffect, useState } from "react"
import GraficoPorcentagem from "./graficoPorcentagem"

function EstatisticaSemana() {
    const [semana, setSemana] = useState([])

    useEffect(() => {
        async function buscarDadosSemana() {
            const resposta = await fetch('http://localhost:3220/habitos/estatisticas/semana')
            const dados = await resposta.json()
            setSemana(dados.EstatisticaSemana)
        }
        buscarDadosSemana()
    }, [])


    return (
        <section className="cartao">
            <h2>Estatística da semana</h2>
            <p className="cartaoSubtitulo">Segunda a domingo</p>
            <GraficoPorcentagem dados={semana} formatarDia={(valor) => new Date(valor + "T00:00:00").toLocaleDateString('pt-BR', { weekday: 'short' }).replace(".", "")} />
        </section>
    )
}

export default EstatisticaSemana