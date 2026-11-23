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
        <div>
          <input value={nome} type="text" id="inHabito" placeholder='Escreva Novo Hábito' onChange={(e) => setNome(e.target.value)} onKeyDown={(e) => {
            if (e.key === "Enter") {
              mandarHabito()
            }
          }} />
        </div>
        <div
          className="divBotoes">
          <button
            type="button"
            className="adicionar"
            onClick={mandarHabito}
          >
            <Plus />
          </button>
        </div>
      </section>
    </>
  )
}

export default CriarHabito