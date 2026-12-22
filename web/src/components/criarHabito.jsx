import '../estilos/app.css';
import { useState } from 'react';
import { Plus } from "lucide-react";

function CriarHabito({ aoCriar }) {

  const [nome, setNome] = useState("")

  function mandarHabito() {
    aoCriar(nome)
    setNome("")
  }

  return (
    <>
      <section id="center">
        <div className="campoHabito">
          <input value={nome} type="text" id="inHabito" placeholder='Escreva Novo Hábito' onChange={(e) => setNome(e.target.value)} onKeyDown={(e) => {
            if (e.key === "Enter") {
              mandarHabito()
            }
          }} />
          <button
            type="button"
            className="adicionar"
            onClick={mandarHabito}
            aria-label="Adicionar hábito"
          >
            <Plus size={20} />
          </button>
        </div>
      </section>
    </>
  )
}

export default CriarHabito