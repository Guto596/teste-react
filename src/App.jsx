import Corpo from "./Corpo";
import Titulo from "./Titulo";

const mensagemAlerta = (mensagem) => {
  alert(mensagem);
}

function App() {

  return(
    <div>
      <h1>Olá Mundo!</h1>
      <Titulo texto="Esse é o props" />
      <Corpo 
      texto="Mais um props"
      mensagemAlerta={mensagemAlerta}
      dados={['React', 'NPM', 'JSX']}/>
    </div>
  );
}

export default App;