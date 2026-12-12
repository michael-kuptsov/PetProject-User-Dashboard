import MovieCard from "../components/movies/MovieCard";
import type { Movie } from "../types/movie";

function MoviePage({
  movie,
  handleBack,
}: {
  movie: Movie;
  handleBack: () => void;
}) {
  return (
    <article className={"catalog-page"}>
      <MovieCard movie={movie} />
      <p>Actors: {movie.actors.join(", ")}</p>
      <p>Genre: {movie.genre.join(", ")}</p>
      <p>Rating: {movie.rating}</p>
      <button onClick={() => handleBack()}>Back to catalog</button>
    </article>
  );
}

export default MoviePage;
