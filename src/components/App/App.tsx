import { useEffect, useState } from "react";
import { SearchBar } from "../SearchBar/SearchBar";
import { MovieGrid } from "../MovieGrid/MovieGrid";
import { Loader } from "../Loader/Loader";
import { ErrorMessage } from "../ErrorMessage/ErrorMessage";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import { MovieModal } from "../MovieModal/MovieModal";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import css from "./App.module.css";
import ReactPaginate from "react-paginate";
import toast from "react-hot-toast";
/*
import toast from "react-hot-toast";
if (movies.length === 0) {
    toast.error("No movies found for your request.");
  }
*/

function App() {
  const [selectMovie, setSelectMovie] = useState<Movie | null>(null);
  const [userQuery, setUserQuery] = useState("");
  const [userPage, setUserPage] = useState(1);

  const handleClick = (mov: Movie) => {
    setSelectMovie(mov);
  };

  const closeModal = () => {
    setSelectMovie(null);
  };

  const handleSearch = (query: string) => {
    setUserQuery(query);
    setUserPage(1);
  };

  const moviesQuery = useQuery({
    queryKey: ["moviesQuery", { userQuery, userPage }],
    queryFn: () => fetchMovies(userQuery, userPage),
    enabled: userQuery !== "" && userPage > 0,
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (
      moviesQuery.isSuccess &&
      !moviesQuery.isFetching &&
      moviesQuery.data?.results.length === 0
    ) {
      toast.error("No movies found for your request.");
    }
  });

  const totalPages = moviesQuery.data?.total_pages || 1;
  const movies = moviesQuery.data?.results || [];
  const isLoader = moviesQuery.isLoading;
  const isError = moviesQuery.isError;

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setUserPage(selected + 1)}
          forcePage={userPage - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      <MovieGrid movies={movies} onSelect={handleClick} />
      {isLoader && <Loader />}
      {isError && <ErrorMessage />}
      {selectMovie && (
        <MovieModal onClose={closeModal} movie={selectMovie as Movie} />
      )}
    </div>
  );
}

export default App;
