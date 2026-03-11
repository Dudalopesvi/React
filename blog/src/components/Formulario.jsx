import { useState } from "react";

function Formulario() {
    const [nome, setNome] = useState('')
    const [mensagem, setMensagem] = useState('')


    function handleSubmit() {
        if (nome.trim() === '') {
            setMensagem("Por favor informe o seu nome")
        }
        setMensagem(`olá ${nome} Seja bem vindo`)

    }
    return (
        <div>
            <form action="">
                <h4>Formulario</h4>
                <input type="text" placeholder="Digite seu nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}

                />
                <button onClick={handleSubmit}>Enviar</button>
            </form>
            {mensagem && <p>{mensagem}</p>}
        </div>
    )
}

export default Formulario;