import movies from "../data/movies";
import MovieList from "../components/movies/MovieList";
import { useState } from "react";
import type { Movie } from "../types/movie";

export type CatalogPageProps = {
  onSelectMovie: (movie: Movie) => void;
  selectedGenre: string;
  setSelectedGenre: (genre: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  submittedSearchTerm: string;
  setSubmittedSearchTerm: (term: string) => void;
};

const filmGenres = Array.from(new Set(movies.flatMap((movie) => movie.genre)));// Проходим мапом по всему убираем повторяюбшиеся и делаем обратно массив
function CatalogPage({ onSelectMovie, selectedGenre, setSelectedGenre, searchTerm, setSearchTerm, submittedSearchTerm, setSubmittedSearchTerm }: CatalogPageProps) {
  
  const filteredMovies = movies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(submittedSearchTerm.toLowerCase()) &&
      (selectedGenre === "All genres" || movie.genre.includes(selectedGenre))
    );
  });

  return (
    <div className="catalog-page">
      <h2>Film Catalog</h2>
      <div>
        {" "}
        <p className="catalog-length">
          {filteredMovies.length > 0 ? filteredMovies.length : "No"} films
          available
        </p>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Search films..."
        value={searchTerm}
        maxLength={50}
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

      <p className="movie-genres">Selected genre: {selectedGenre}</p>
      <select
        name="genre"
        id="genre"
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
      >
        <option value="All genres">All genres</option>
        {filmGenres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>

      <MovieList movies={filteredMovies} onSelectMovie={onSelectMovie} />
    </div>
  );
}

export default CatalogPage;
