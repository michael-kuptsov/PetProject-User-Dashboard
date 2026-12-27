import MovieCard from "../components/movies/MovieCard";
import type { Movie } from "../types/movie";

function MoviePage({
  movie,
  handleBack,
  isFavorite,
  handleAddOrDeleteFromFavorites,
}: {
  movie: Movie;
  handleBack: () => void;
  isFavorite: boolean;
  handleAddOrDeleteFromFavorites: (movieId: number) => void;
}) {

  return (
    <article className="movie-page">
      <MovieCard movie={movie} />
      <p className="movie-info">Actors: {movie.actors.join(", ")}</p>
      <p className="movie-info">Genre: {movie.genre.join(", ")}</p>
      <p className="movie-info">Rating: {movie.rating}</p>
      {isFavorite ? (
        <button className="btn" onClick={() => handleAddOrDeleteFromFavorites(movie.id)}>Remove from favorites</button>
      ) : (
        <button className="btn" onClick={() => handleAddOrDeleteFromFavorites(movie.id)}>Add to favorites</button>
      )}
      <button className="btn" onClick={() => handleBack()}>Back to catalog</button>
    </article>
  );
}

export default MoviePage;
