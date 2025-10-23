import Bemvindo from "../components/Bemvindo";
import Contador from "../components/Contador";
import Tarefa from "../components/Tarefa";

interface homeProps {
  titulo: string;
  texto: string;
}
export default function Home(props: homeProps) {
  return (
    <div>
      <h1>{props.titulo}</h1>
      <p>{props.texto}</p>
      <Contador />
      <Tarefa />
      <Bemvindo nome="Vinicius" />
    </div>
  );
}
