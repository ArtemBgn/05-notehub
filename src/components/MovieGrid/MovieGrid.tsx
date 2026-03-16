import type { Movie } from "../../types/movie";
import { BASE_URL_IMG } from "../../services/movieService";
import css from "./MovieGrid.module.css";

interface MovieGridProps {
  onSelect: (mov: Movie) => void;
  movies: Movie[];
}

export function MovieGrid({ onSelect, movies }: MovieGridProps) {
  return (
    <ul className={css.grid}>
      {movies.map(
        ({
          id,
          poster_path,
          backdrop_path,
          title,
          overview,
          release_date,
          vote_average,
        }) => {
          return (
            <li
              key={id}
              onClick={() => {
                onSelect({
                  id,
                  poster_path,
                  backdrop_path,
                  title,
                  overview,
                  release_date,
                  vote_average,
                });
              }}
            >
              <div className={css.card}>
                <img
                  className={css.image}
                  src={BASE_URL_IMG + poster_path}
                  alt={title}
                  loading="lazy"
                />
                <h2 className={css.title}>{title}</h2>
              </div>
            </li>
          );
        },
      )}
    </ul>
  );
}
