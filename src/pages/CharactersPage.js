import React, { useState, useEffect } from "react";
import "../css/CharactersPage.css";

function CharactersPage() {
  const [characters, setCharacters] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1); // 👈 aquí guardamos el total
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://rickandmortyapi.com/api/character?page=${currentPage}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error en la respuesta de la API");
        }
        return res.json();
      })
      .then((data) => {
        setCharacters(data.results);
        setTotalPages(data.info.pages); // 👈 guardamos el número total de páginas
        setLoading(false);
      })
      .catch((err) => {
        setError("No se pudieron cargar los personajes");
        setLoading(false);
        console.error(err);
      });
  }, [currentPage]);

  return (
    <div className="characters-page">
      <h1>Personajes de Rick and Morty</h1>

      {loading && <p>Cargando personajes...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="characters-grid">
        {characters.map((char) => (
          <div key={char.id} className="character-card">
            <img src={char.image} alt={char.name} />
            <h2>{char.name}</h2>
            <p>Estado: {char.status}</p>
            <p>Especie: {char.species}</p>
            <p>Género: {char.gender}</p>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <span>Página {currentPage} de {totalPages}</span>
        <button
          onClick={() => setCurrentPage((prev) => prev + 1)}
          disabled={currentPage === totalPages} // 👈 se desactiva en la última página
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default CharactersPage;


