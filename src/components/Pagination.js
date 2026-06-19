import React from "react";
import "../css/Pagination.css";

function Pagination({ page, setPage }) {
  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        Previous
      </button>
      <span>Página {page}</span>
      <button onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}

export default Pagination;
