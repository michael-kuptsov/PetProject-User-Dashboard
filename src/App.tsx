import MovieList from "./components/movies/MovieList";
import movies from "./data/movies";

function App() {
  return (
    <main>
      <h1>Home Cinema</h1>
      <p>
        Welcome to the Home Cinema app!Here we will give you the best experience for managing and
        enjoying your home cinema setup.
      </p>
      <MovieList movies={movies} />
    </main>
  );
}

export default App;
