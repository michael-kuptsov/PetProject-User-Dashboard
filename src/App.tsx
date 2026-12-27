import MoviePage from "./pages/MoviePage";
import { Fragment, useState } from "react";
import CatalogPage from "./pages/CatalogPage";
import type { Movie } from "./types/movie";
import Movies from "./data/movies";

function App() {
  function handleSelectedMovie(movie: Movie) {
    setSelectedMovie(movie);
  }
  function handleBack() {
    setSelectedMovie(null);
  }
  function handleAddOrDeleteFromFavorites(movieId: number) {
    setFavoriteMovies((prev) => {
      if (prev.includes(movieId)) {
        return prev.filter((id) => id !== movieId);
      } else {
        return [...prev, movieId];
      }
    });
  }

  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedGenre, setSelectedGenre] = useState("All genres");
  const [favoriteMovies, setFavoriteMovies] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearchTerm, setSubmittedSearchTerm] = useState("");
  if (selectedMovie !== null) {
    const isFavorite = favoriteMovies.includes(selectedMovie.id);
    return <MoviePage movie={selectedMovie} handleBack={handleBack} isFavorite={isFavorite} handleAddOrDeleteFromFavorites={handleAddOrDeleteFromFavorites} />;
  } else {
    return (
      <main>
        <h1>Home Cinema</h1>
        <p>
          Welcome to the Home Cinema app!Here we will give you the best
          experience for managing and enjoying your home cinema setup.
        </p>
        <CatalogPage onSelectMovie={handleSelectedMovie} selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} searchTerm={searchTerm} setSearchTerm={setSearchTerm} submittedSearchTerm={submittedSearchTerm} setSubmittedSearchTerm={setSubmittedSearchTerm} />
      </main>
    );
  }
}

export default App;
