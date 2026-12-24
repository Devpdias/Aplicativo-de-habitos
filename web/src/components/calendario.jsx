import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

function Calendario() {
    const [estatisticaMes, setEstatisticaMes] = useState([])
    const [mesAtual, setMesAtual] = useState(new Date())

    function avancarMes() {
        const novaData = new Date(mesAtual)
        novaData.setMonth(novaData.getMonth() + 1)
        setMesAtual(novaData)
    }

    function voltarMes() {
        const novaData = new Date(mesAtual)
        novaData.setMonth(novaData.getMonth() - 1)
        setMesAtual(novaData)
    }

    function formatarDataLocal(date) {
        const ano = date.getFullYear();
        const mes = String(date.getMonth() + 1).padStart(2, "0");
        const dia = String(date.getDate()).padStart(2, "0");
        return `${ano}-${mes}-${dia}`;
    }

    useEffect(() => {
        async function buscarEstatisticaMes() {
            const ano = mesAtual.getFullYear()
            const mes = mesAtual.getMonth() + 1
            const resposta = await fetch(`http://localhost:3220/habitos/estatisticas/mes?ano=${ano}&mes=${mes}`)
            const dados = await resposta.json()
            setEstatisticaMes(dados.estatisticaMes)
        }
        buscarEstatisticaMes()
    }, [mesAtual])
    const ano = mesAtual.getFullYear()
    const mes = mesAtual.getMonth()
    const primeiroDiaMes = new Date(ano, mes, 1)
    const espacosVazios = primeiroDiaMes.getDay()

    const vazios = Array(espacosVazios).fill(null)
    const celulasCompletas = [...vazios, ...estatisticaMes]
    const diaSemanaAbreviado = ["D", "S", "T", "Q", "Q", "S", "S"]
    const hoje = formatarDataLocal(new Date())

    return (
        <section className="cartao">
            <div className="calendarioNavegacao">
                <div>
                    <h2>Calendário</h2>
                    <p className="cartaoSubtitulo">{mesAtual.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</p>
                </div>
                <div className="flex gap-2">
                    <button className="botaoMes" onClick={voltarMes} aria-label="Mês anterior"><ChevronLeft className="size-4" /></button>
                    <button className="botaoMes" onClick={avancarMes} aria-label="Próximo mês"><ChevronRight className="size-4" /></button>
                </div>
            </div>
            <div className="calendarioGrid text-gray-400">
                {diaSemanaAbreviado.map((dia, indice) => (
                    <div key={indice}>{dia}</div>
                ))}
            </div>
            <div className="calendarioGrid">
                {celulasCompletas.map((celula, indice) => {
                    if (celula === null) {
                        return <div key={indice}></div>
                    }
                    const futuro = celula.dia > hoje
                    const classes = ["calendarioDia"]
                    if (futuro) classes.push("calendarioDiaFuturo")
                    if (celula.dia === hoje) classes.push("calendarioDiaHoje")
                    if (celula.porcentagem >= 70) classes.push("calendarioDiaCheio")
                    return (
                        <div
                            key={indice}
                            className={classes.join(" ")}
                            style={{ "--progresso": `${Math.min(celula.porcentagem, 100)}%` }}
                            title={futuro ? undefined : `${Math.round(celula.porcentagem)}% concluído`}
                        >
                            {new Date(celula.dia + "T00:00:00").getDate()}
                        </div>
                    )
                })}
            </div>
            <div className="calendarioLegenda">
                <span>0%</span>
                <div className="calendarioLegendaBarra"></div>
                <span>100%</span>
            </div>
        </section>
    )
}

export default Calendario 