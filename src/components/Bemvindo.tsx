import { useState } from "react";

interface bemVindoProps {
  nome: string;
}

export default function Bemvindo(props: bemVindoProps) {
  const [bemVindo, setBemVindo] = useState(false);
  return (
    <div>
      {bemVindo ? (
        <h1>Bem vindo {props.nome}</h1>
      ) : (
        <button onClick={() => setBemVindo(true)}>Faça seu login</button>
      )}
    </div>
  );
}
