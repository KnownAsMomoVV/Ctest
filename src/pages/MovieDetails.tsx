import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { movieApi, Movie, getTMDbImageUrl, getStreamingUrl } from '../services/api'
import VideoPlayer from '../components/VideoPlayer'
import MovieGrid from '../components/MovieGrid'
import './MovieDetails.css'

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [similar, setSimilar] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [showPlayer, setShowPlayer] = useState(false)

  useEffect(() => {
    const fetchMovieDetails = async () => {
      if (!id) return

      try {
        setLoading(true)
        const [movieData, similarData] = await Promise.all([
          movieApi.getDetails(Number(id)),
          movieApi.getSimilar(Number(id)),
        ])

        setMovie(movieData)
        setSimilar(similarData.results || [])
      } catch (err) {
        console.error('Error fetching movie details:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchMovieDetails()
    setShowPlayer(false)
  }, [id])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading movie details...</p>
      </div>
    )
  }

  if (!movie) {
    return (
      <div className="error-container">
        <p>Movie not found</p>
      </div>
    )
  }

  return (
    <div className="movie-details">
      {showPlayer ? (
        <div className="player-container">
          <button className="close-player" onClick={() => setShowPlayer(false)}>
            ✕ Close Player
          </button>
          <VideoPlayer
            url={getStreamingUrl(movie.id, 'movie')}
            title={movie.title}
          />
        </div>
      ) : (
        <>
          <div
            className="movie-backdrop"
            style={{
              backgroundImage: `url(${getTMDbImageUrl(movie.backdrop_path, 'original')})`,
            }}
          >
            <div className="backdrop-overlay" />
          </div>

          <div className="movie-content container">
            <div className="movie-info-section">
              <div className="movie-poster">
                <img
                  src={getTMDbImageUrl(movie.poster_path, 'w500')}
                  alt={movie.title}
                />
              </div>

              <div className="movie-info">
                <h1 className="movie-title">{movie.title}</h1>
                {movie.tagline && (
                  <p className="movie-tagline">"{movie.tagline}"</p>
                )}

                <div className="movie-meta">
                  <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
                  <span className="year">
                    {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                  </span>
                  {movie.runtime && <span className="runtime">{movie.runtime} min</span>}
                </div>

                {movie.genres && movie.genres.length > 0 && (
                  <div className="genres">
                    {movie.genres.map((genre) => (
                      <span key={genre.id} className="genre-tag">
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                <p className="movie-overview">{movie.overview}</p>

                <button
                  className="play-button-large"
                  onClick={() => setShowPlayer(true)}
                >
                  ▶ Play Now
                </button>
              </div>
            </div>

            {similar.length > 0 && (
              <div className="similar-section">
                <MovieGrid movies={similar.slice(0, 12)} title="Similar Movies" />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default MovieDetails
