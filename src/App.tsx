import MoviePage from "./pages/MoviePage";
import { Fragment, useState } from "react";
import CatalogPage from "./pages/CatalogPage";
import type { Movie } from "./types/movie";
import Movies from "./data/movies";

function App() {
  function handleSelectedMovie(movie: Movie) {
    setSelectedMovie(movie);
  }
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  if (selectedMovie !== null) {
    return <MoviePage movie={selectedMovie} />;
  } else {
    return (
      <Fragment>
        <CatalogPage onSelectMovie={handleSelectedMovie} />
        <button onClick={() => setSelectedMovie(Movies[0])}>
          Select First Movie
        </button>
      </Fragment>
    );
  }

  // return (
  //   <main>
  //     <h1>Home Cinema</h1>
  //     <p>
  //       Welcome to the Home Cinema app!Here we will give you the best experience
  //       for managing and enjoying your home cinema setup.
  //     </p>
  //
  //     <CatalogPage />
  //     <MoviePage />
  //   </main>
  // );
}

export default App;
