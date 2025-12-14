import axios from 'axios'

const VIDKING_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://www.vidking.net/api'
const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3'
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || ''

export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  genre_ids?: number[]
  genres?: Array<{ id: number; name: string }>
  runtime?: number
  tagline?: string
}

export interface TVShow {
  id: number
  name: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  first_air_date: string
  vote_average: number
  vote_count: number
  popularity: number
  genre_ids?: number[]
  genres?: Array<{ id: number; name: string }>
  number_of_seasons?: number
  number_of_episodes?: number
}

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
})

export const getTMDbImageUrl = (path: string | null, size: string = 'w500') => {
  if (!path) return '/placeholder.jpg'
  return `https://image.tmdb.org/t/p/${size}${path}`
}

export const movieApi = {
  getTrending: async (page: number = 1) => {
    const response = await tmdbApi.get('/trending/movie/week', {
      params: { page },
    })
    return response.data
  },

  getPopular: async (page: number = 1) => {
    const response = await tmdbApi.get('/movie/popular', {
      params: { page },
    })
    return response.data
  },

  getTopRated: async (page: number = 1) => {
    const response = await tmdbApi.get('/movie/top_rated', {
      params: { page },
    })
    return response.data
  },

  getUpcoming: async (page: number = 1) => {
    const response = await tmdbApi.get('/movie/upcoming', {
      params: { page },
    })
    return response.data
  },

  getDetails: async (id: number) => {
    const response = await tmdbApi.get(`/movie/${id}`)
    return response.data
  },

  search: async (query: string, page: number = 1) => {
    const response = await tmdbApi.get('/search/movie', {
      params: { query, page },
    })
    return response.data
  },

  getSimilar: async (id: number) => {
    const response = await tmdbApi.get(`/movie/${id}/similar`)
    return response.data
  },
}

export const tvApi = {
  getTrending: async (page: number = 1) => {
    const response = await tmdbApi.get('/trending/tv/week', {
      params: { page },
    })
    return response.data
  },

  getPopular: async (page: number = 1) => {
    const response = await tmdbApi.get('/tv/popular', {
      params: { page },
    })
    return response.data
  },

  getDetails: async (id: number) => {
    const response = await tmdbApi.get(`/tv/${id}`)
    return response.data
  },

  search: async (query: string, page: number = 1) => {
    const response = await tmdbApi.get('/search/tv', {
      params: { query, page },
    })
    return response.data
  },

  getSeasonDetails: async (tvId: number, seasonNumber: number) => {
    const response = await tmdbApi.get(`/tv/${tvId}/season/${seasonNumber}`)
    return response.data
  },
}

export const getStreamingUrl = (tmdbId: number, type: 'movie' | 'tv', season?: number, episode?: number) => {
  if (type === 'movie') {
    return `${VIDKING_BASE_URL}/embed/movie/${tmdbId}`
  } else {
    return `${VIDKING_BASE_URL}/embed/tv/${tmdbId}/${season}/${episode}`
  }
}
