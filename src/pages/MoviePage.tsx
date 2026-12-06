import MovieCard from "../components/movies/MovieCard";
import type { Movie } from "../types/movie";

function MoviePage({ movie }: { movie: Movie }) {
  return (
    <article className={"catalog-page"}>
      <MovieCard movie={movie} />
    </article>
  );
}

export default MoviePage;
