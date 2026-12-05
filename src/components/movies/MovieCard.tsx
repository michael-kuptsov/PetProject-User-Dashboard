import type { Movie } from "../../types/movie";

type MovieCardProps = {
  movie: Movie;
};
function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <img src={movie.posterUrl} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>Year: {movie.year}</p>
    </article>
  );
}

export default MovieCard;
