import { Link } from 'react-router-dom'
import { Movie, getTMDbImageUrl } from '../services/api'
import './MovieCard.css'

interface MovieCardProps {
  movie: Movie
}

const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-card-image">
        <img
          src={getTMDbImageUrl(movie.poster_path, 'w342')}
          alt={movie.title}
          loading="lazy"
        />
        <div className="movie-card-overlay">
          <div className="movie-card-rating">
            ⭐ {movie.vote_average.toFixed(1)}
          </div>
          <button className="play-button">▶ Play</button>
        </div>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.title}</h3>
        <p className="movie-card-year">
          {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
        </p>
      </div>
    </Link>
  )
}

export default MovieCard
