const Corpo = (props) => {
    return (
        <div>
            <h2>Corpo da Página</h2>
            <h4>Props: {props.texto}</h4>

            <button onClick={() => props.mensagemAlerta('Mensagem do componente Corpo!')}>
                Mensagem Alerta
            </button>
            {props.dados.map((item) => (
                <li key={item}>{item}</li>
            ))}

            <p>Valores recebidos por props: {JSON.stringify(props)}</p>
        </div>
    );
}

export default Corpo;