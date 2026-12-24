import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const corEixo = { fill: "#9ca3af", fontSize: 12 }

function DicaGrafico({ active, payload }) {
    if (!active || !payload?.length) {
        return null
    }
    const { dia, porcentagem, quantidadeConcluido } = payload[0].payload
    const data = new Date(dia + "T00:00:00").toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })

    return (
        <div className="dicaGrafico">
            <p className="text-gray-400">{data}</p>
            <p className="font-semibold">{Math.round(porcentagem)}% concluído</p>
            <p className="text-gray-400">{quantidadeConcluido} {quantidadeConcluido === 1 ? "hábito feito" : "hábitos feitos"}</p>
        </div>
    )
}

function GraficoPorcentagem({ dados, formatarDia }) {
    return (
        <ResponsiveContainer width="100%" height={280}>
            <BarChart data={dados} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
                <CartesianGrid vertical={false} stroke="#ffffff14" />
                <XAxis dataKey="dia" tickFormatter={formatarDia} tick={corEixo} tickLine={false} axisLine={{ stroke: "#ffffff26" }} />
                <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(valor) => `${valor}%`} tick={corEixo} tickLine={false} axisLine={false} width={44} />
                <Tooltip content={<DicaGrafico />} cursor={{ fill: "#ffffff0d" }} />
                <Bar dataKey="porcentagem" fill="var(--accent)" radius={[4, 4, 0, 0]} maxBarSize={24} />
            </BarChart>
        </ResponsiveContainer>
    )
}

export default GraficoPorcentagem
