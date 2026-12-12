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
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  if (selectedMovie !== null) {
    return <MoviePage movie={selectedMovie} handleBack={handleBack} />;
  } else {
    return (
      <main>
        {" "}
        <h1>Home Cinema</h1>
        <p>
          Welcome to the Home Cinema app!Here we will give you the best
          experience for managing and enjoying your home cinema setup.
        </p>
        <CatalogPage onSelectMovie={handleSelectedMovie} />
        <button onClick={handleBack}>Back to catalog</button>
      </main>
    );
  }

  // return (

  //
  //     <CatalogPage />
  //     <MoviePage />
  //   </main>
  // );
}

export default App;
