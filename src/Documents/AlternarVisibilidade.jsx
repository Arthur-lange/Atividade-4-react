import { useState } from "react";

function AlternarVisibilidade() {
  const [visivel, setVisivel] = useState(true);

  const alternar = () => {
    setVisivel(!visivel);
  };

  return (
    <>
      {visivel && <p>Este parágrafo pode ser alternado!</p>}
      <button onClick={alternar}>Alternar Visibilidade</button>
    </>
  );
}

export default AlternarVisibilidade;
