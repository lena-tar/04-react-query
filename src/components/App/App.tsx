// import { useState } from "react";
// import type { Movie } from "../../types/movie";
// import { fetchMovies } from "../../services/movieService";
// import SearchBar from "../../components/SearchBar/SearchBar";
// import MovieGrid from "../../components/MovieGrid/MovieGrid";
// import Loader from "../../components/Loader/Loader";
// import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
// import MovieModal from "../../components/MovieModal/MovieModal";
// import toast, { Toaster } from "react-hot-toast";

// export default function App() {
//   const [movies, setMovies] = useState<Movie[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);
//   const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

//   function PaginatedItems({ itemsPerPage }) {
//     const [itemOffset, setItemOffset] = useState(0);

//     const endOffset = itemOffset + itemsPerPage;
//     console.log(`Loading items from ${itemOffset} to ${endOffset}`);
//     const currentItems = items.slice(itemOffset, endOffset);
//     const pageCount = Math.ceil(items.length / itemsPerPage);

//     // Invoke when user click to request another page.
//     const handlePageClick = (event) => {
//       const newOffset = (event.selected * itemsPerPage) % items.length;
//       console.log(
//         `User requested page number ${event.selected}, which is offset ${newOffset}`,
//       );
//       setItemOffset(newOffset);
//     };

//     const handleSearch = async (query: string) => {
//       try {
//         setMovies([]);
//         setError(false);
//         setLoading(true);

//         const data = await fetchMovies(query);

//         if (data.length === 0) {
//           toast.error("No movies found for your request.");
//         }

//         setMovies(data);
//       } catch {
//         setError(true);
//       } finally {
//         setLoading(false);
//       }
//     };

//     return (
//       <>
//         <SearchBar onSubmit={handleSearch} />
//         <Toaster />

//         {loading && <Loader />}

//         {error && !loading && <ErrorMessage />}

//         {!loading && !error && movies.length > 0 && (
//           <MovieGrid movies={movies} onSelect={setSelectedMovie} />
//         )}

//         {selectedMovie && (
//           <MovieModal
//             movie={selectedMovie}
//             onClose={() => setSelectedMovie(null)}
//           />
//         )}
//       </>
//     );
//   }
// }

import { useState } from "react";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";
import SearchBar from "../../components/SearchBar/SearchBar";
import MovieGrid from "../../components/MovieGrid/MovieGrid";
import Loader from "../../components/Loader/Loader";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import MovieModal from "../../components/MovieModal/MovieModal";
import toast, { Toaster } from "react-hot-toast";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearch = async (query: string) => {
    try {
      setMovies([]);
      setError(false);
      setLoading(true);

      const data = await fetchMovies(query);

      if (data.length === 0) {
        toast.error("No movies found for your request.");
      }

      setMovies(data);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SearchBar onSubmit={handleSearch} />
      <Toaster />

      {loading && <Loader />}

      {error && !loading && <ErrorMessage />}

      {!loading && !error && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={setSelectedMovie} />
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
}
