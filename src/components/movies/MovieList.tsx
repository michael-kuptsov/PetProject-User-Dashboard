import type { Movie } from "../../types/movie";
import MovieCard from "./MovieCard";
type MovieListProps = {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
};

function MovieList({ movies, onSelectMovie }: MovieListProps) {
  return (
    movies.length === 0 ? (
      <p>No movies available</p>
    ) : (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onSelectMovie={onSelectMovie} />
      ))}
    </div>
    )
  );
}

export default MovieList;
