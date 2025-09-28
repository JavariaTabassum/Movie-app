import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="bg-white rounded-2xl shadow hover:shadow-lg transition p-2"
    >
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="rounded-xl"
      />
      <h3 className="mt-2 text-center font-semibold">{movie.title}</h3>
    </Link>
  );
};

export default MovieCard;
