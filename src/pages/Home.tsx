import { useEffect, useState } from 'react'
import { movieApi, Movie } from '../services/api'
import MovieGrid from '../components/MovieGrid'
import './Home.css'

const Home = () => {
  const [trending, setTrending] = useState<Movie[]>([])
  const [popular, setPopular] = useState<Movie[]>([])
  const [topRated, setTopRated] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true)
        const [trendingData, popularData, topRatedData] = await Promise.all([
          movieApi.getTrending(),
          movieApi.getPopular(),
          movieApi.getTopRated(),
        ])

        setTrending(trendingData.results || [])
        setPopular(popularData.results || [])
        setTopRated(topRatedData.results || [])
        setError(null)
      } catch (err) {
        console.error('Error fetching movies:', err)
        setError('Failed to load movies. Please check your API configuration.')
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading movies...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <p className="error-hint">
          Make sure you've set up your .env file with a valid TMDb API key.
        </p>
      </div>
    )
  }

  return (
    <div className="home container">
      <div className="hero">
        <h1>Welcome to Your Movie Platform</h1>
        <p>Stream unlimited movies and TV shows</p>
      </div>

      <MovieGrid movies={trending.slice(0, 12)} title="Trending Now" />
      <MovieGrid movies={popular.slice(0, 12)} title="Popular Movies" />
      <MovieGrid movies={topRated.slice(0, 12)} title="Top Rated" />
    </div>
  )
}

export default Home
