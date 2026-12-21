import type { Movie } from "../../types/movie";

type MovieCardProps = {
  movie: Movie;
  onSelectMovie?: (movie: Movie) => void;
};
function MovieCard({ movie, onSelectMovie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <img src={movie.posterUrl} alt={movie.title} />
      <h2>{movie.title}</h2>
      <p>{movie.description}</p>
      <p>Year: {movie.year}</p>
      
      {onSelectMovie && <button className="btn" onClick={() => onSelectMovie?.(movie)}>More about movie</button>}

    </article>
  );
}

export default MovieCard;
