import type { Movie } from "../../types/movie";
import MovieCard from "./MovieCard";
import type { onSelectMovie } from "../../pages/CatalogPage";
type MovieListProps = {
  movies: Movie[];
  onSelectMovie: onSelectMovie;
};

function MovieList({ movies, onSelectMovie }: MovieListProps) {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onSelectMovie={onSelectMovie} />
      ))}
    </div>
  );
}

export default MovieList;
