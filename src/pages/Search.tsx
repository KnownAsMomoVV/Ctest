import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { movieApi, Movie } from '../services/api'
import MovieGrid from '../components/MovieGrid'
import './Search.css'

const Search = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const searchMovies = async () => {
      if (!query) {
        setMovies([])
        return
      }

      try {
        setLoading(true)
        const data = await movieApi.search(query)
        setMovies(data.results || [])
      } catch (err) {
        console.error('Error searching movies:', err)
        setMovies([])
      } finally {
        setLoading(false)
      }
    }

    searchMovies()
  }, [query])

  return (
    <div className="search-page container">
      <div className="search-header">
        {query ? (
          <h1>Search Results for "{query}"</h1>
        ) : (
          <h1>Browse Movies</h1>
        )}
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Searching...</p>
        </div>
      ) : (
        <MovieGrid movies={movies} />
      )}
    </div>
  )
}

export default Search
