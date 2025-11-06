function Titulo(props) {
    return (
        <div>
            <h1>Olá mundo React! Meu primeiro componente</h1>
            <h2>Usando o prop recebido: {props.texto}</h2>
        </div>
    );
}

export default Titulo;