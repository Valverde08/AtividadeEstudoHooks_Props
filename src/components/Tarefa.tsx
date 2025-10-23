import { useEffect, useState } from "react";

export default function Tarefa() {
  const [completed, setCompleted] = useState(false);
  const [tarefa, setTarefa] = useState("");
  useEffect(() => {
    if (completed) setTarefa("Você completou a tarefa");
  }, [completed]);
  return (
    <div>
      <h1>Componente Tarefa</h1>
      <h3>{tarefa}</h3>
      <p>Conclua a tarefa</p>
      <button onClick={() => setCompleted(true)}>Concluiur Tarefa</button>
    </div>
  );
}
