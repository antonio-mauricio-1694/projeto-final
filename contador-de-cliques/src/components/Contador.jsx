import React, { useState } from "react";

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount(count + 1);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.texto}>Contador: {count}</h1>
      <button style={styles.botao} onClick={incrementarContador}>
        Clique aqui
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#0f172a",
    color: "#f1f5f9",
    fontFamily: "Arial, sans-serif",
  },
  texto: {
    fontSize: "2rem",
    marginBottom: "1rem",
  },
  botao: {
    padding: "0.75rem 1.5rem",
    fontSize: "1rem",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#2563eb",
    color: "#fff",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default Contador;
