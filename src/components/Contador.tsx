import { useState } from "react";

export default function Contador() {
  const [contagem, setContagem] = useState(0);
  return (
    <div>
      <div>O valor atual é :{contagem}</div>
      <button
        onClick={() => {
          setContagem(contagem + 1);
        }}
      >
        Adicionar +1
      </button>
    </div>
  );
}
