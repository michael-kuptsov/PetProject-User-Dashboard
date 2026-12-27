import MoviePage from "./pages/MoviePage";
import { Fragment, useState } from "react";
import CatalogPage from "./pages/CatalogPage";
import type { Movie } from "./types/movie";
import { Route, Routes, useParams } from "react-router";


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
    return (
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <h1>Home Cinema</h1>
              <p>
                Welcome to the Home Cinema app!Here we will give you the best
                experience for managing and enjoying your home cinema setup.
              </p>
              <CatalogPage onSelectMovie={handleSelectedMovie} selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} searchTerm={searchTerm} setSearchTerm={setSearchTerm} submittedSearchTerm={submittedSearchTerm} setSubmittedSearchTerm={setSubmittedSearchTerm} />
            </main>
          }
        />
        <Route
          path="/favorites"
          element={
            <main>
              <h1>Favorite Movies</h1>
              <CatalogPage onSelectMovie={handleSelectedMovie} selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} searchTerm={searchTerm} setSearchTerm={setSearchTerm} submittedSearchTerm={submittedSearchTerm} setSubmittedSearchTerm={setSubmittedSearchTerm} />
            </main>
          }
        />
        <Route
          path="*"
          element={
            <main>
              <h1>Page Not Found</h1>
              <p>The page you are looking for does not exist.</p>
            </main>
          }
        />
        <Route
          path="/movie/:id"
          element={
            <main>
              <h1>Movie Details</h1>
              <MoviePage
                movie={selectedMovie!}
                handleBack={handleBack}
                isFavorite={favoriteMovies.includes(selectedMovie!.id)}
                handleAddOrDeleteFromFavorites={handleAddOrDeleteFromFavorites}
              />
            </main>
          }
        />
      </Routes>
    );
  }

export default App;
