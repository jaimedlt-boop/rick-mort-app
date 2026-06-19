
import React from "react";
import "../css/CharacterCard.css";

function CharacterCard({ character }) {
  return (
    <div className="card">
      <img src={character.image} alt={character.name} />
      <h3>{character.name}</h3>
      <p>Estado: {character.status}</p>
      <p>Especie: {character.species}</p>
      <p>Género: {character.gender}</p>
    </div>
  );
}

export default CharacterCard;
