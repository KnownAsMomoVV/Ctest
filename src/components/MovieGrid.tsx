import { Movie } from '../services/api'
import MovieCard from './MovieCard'
import './MovieGrid.css'

interface MovieGridProps {
  movies: Movie[]
  title?: string
}

const MovieGrid = ({ movies, title }: MovieGridProps) => {
  if (!movies || movies.length === 0) {
    return (
      <div className="no-results">
        <p>No movies found</p>
      </div>
    )
  }

  return (
    <div className="movie-grid-section">
      {title && <h2 className="section-title">{title}</h2>}
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default MovieGrid
