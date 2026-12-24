import { useEffect ,useState } from "react";
import GraficoPorcentagem from "./graficoPorcentagem"


function EstatisticaMes() {
    const [estatisticaMes, setEstatisticaMes] = useState([])

    useEffect(() => {
        async function buscarEstatisticaMes() {
            const hoje = new Date()
            const ano = hoje.getFullYear()
            const mes = hoje.getMonth() + 1
            const resposta = await fetch(`http://localhost:3220/habitos/estatisticas/mes?ano=${ano}&mes=${mes}`)
            const dados = await resposta.json()
            setEstatisticaMes(dados.estatisticaMes)
        }
        buscarEstatisticaMes()
    }, [])

    return (
        <section className="cartao">
            <h2>Estatística do mês</h2>
            <p className="cartaoSubtitulo">{new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</p>
            <GraficoPorcentagem dados={estatisticaMes} formatarDia={(valor) => new Date(valor + "T00:00:00").getDate()} />
        </section>
    )
}

export default EstatisticaMes