import MovieCard from "../components/movies/MovieCard";
import movies from "../data/movies";
import type { Movie } from "../types/movie";
import { useParams } from "react-router";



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
  const { id } = useParams();
  const movieId = id ? parseInt(id, 10) : null;
  const findMovieById = movies.find(movie => movie.id === movieId);
  if (!findMovieById) {
    return <p>Movie not found</p>;
  }
  return (
    <article className="movie-page">
      <MovieCard movie={findMovieById} />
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
