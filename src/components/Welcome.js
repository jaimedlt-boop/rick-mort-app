import React from "react";
import "../css/Welcome.css";
// Importa la imagen directamente desde la misma carpeta actual
import portalImg from "./portal.jpg"; 

function Welcome({ onEnter }) {
  return (
    <div className="welcome-container">
      {/* Usa la imagen importada */}
      <img
        src={portalImg} 
        alt="Portal"
        className="welcome-image"
      />

      {/* Mensaje de bienvenida */}
      <h1 className="welcome-title">Bienvenido a la Pagina de Ricky and Morty</h1>

      {/* Botón ingresar con estilos y funcionalidad */}
      <button
        className="welcome-button"
        onClick={onEnter}
      >
        Ingresar
      </button>
    </div>
  );
}

export default Welcome;





