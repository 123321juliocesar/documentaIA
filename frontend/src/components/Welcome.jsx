import { useState } from "react";

export default function Welcome() {
  const [message, setMessage] = useState("Bienvenido a DocumentaAI");

  return (
    <section>
      <h1>{message}</h1>
      <p>Tu espacio inteligente para gestionar documentos.</p>

      <button onClick={() => setMessage("¡Comencemos a trabajar!")}>
        Comenzar
      </button>
    </section>
  );
}
