import movies from "../data/movies";
import MovieList from "../components/movies/MovieList";
import { useState } from "react";
import type { Movie } from "../types/movie";

export type CatalogPageProps = {
  onSelectMovie: (movie: Movie) => void;
};

function CatalogPage({ onSelectMovie }: CatalogPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearchTerm, setSubmittedSearchTerm] = useState("");
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(submittedSearchTerm.toLowerCase()),
  );

  return (
    <div className="catalog-page">
      <h2>Film Catalog</h2>
      <p className="catalog-length">{movies.length} films available</p>

      <input
        className="search-input"
        type="text"
        placeholder="Search films..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setSubmittedSearchTerm(searchTerm);
          }
        }}
      />
      <p className="search-info">
        Type to search for films by title - {submittedSearchTerm}
      </p>

      <MovieList movies={filteredMovies} onSelectMovie={onSelectMovie} />
    </div>
  );
}

export default CatalogPage;
