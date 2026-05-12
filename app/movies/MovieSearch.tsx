'use client'

import { useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import MoviePoster from './MoviePoster'

interface Movie {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

interface MovieDetails extends Movie {
  Plot: string
  Director: string
  Actors: string
  Genre: string
  Runtime: string
  imdbRating: string
}

const API_KEY = 'ecee6a0e'

export default function MovieSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null)
  const [error, setError] = useState('')

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
      if (response.data.Response === 'True') {
        setResults(response.data.Search)
      } else {
        setError(response.data.Error || 'No se encontraron resultados')
        setResults([])
      }
    } catch (err) {
      setError('Error al conectar con la API')
    } finally {
      setLoading(false)
    }
  }

  const fetchDetails = async (id: string) => {
    setLoading(true)
    try {
      const response = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
      setSelectedMovie(response.data)
    } catch (err) {
      setError('Error al obtener detalles')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-12">
      {/* Search Bar */}
      <div className="max-w-3xl mx-auto mb-10">
        <form onSubmit={handleSearch} className="relative flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca películas o series (ej: Batman, Inception...)"
            className="w-full px-6 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-full text-white placeholder-white/50 focus:outline-none focus:border-blue-400 transition-all shadow-xl"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold transition-colors disabled:bg-gray-600"
          >
            {loading ? '...' : '🔍 Buscar'}
          </button>
        </form>
        {error && <p className="text-red-400 text-center mt-4 font-semibold">{error}</p>}
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {results.map((movie) => (
              <div
                key={movie.imdbID}
                className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300 shadow-lg"
              >
                <div className="aspect-[2/3] relative">
                  <MoviePoster
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <span className="text-blue-400 text-[10px] font-bold uppercase tracking-widest">{movie.Type}</span>
                    <h3 className="text-white font-bold text-sm leading-tight mb-2">{movie.Title}</h3>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => fetchDetails(movie.imdbID)}
                        className="flex-1 bg-white/20 hover:bg-white/40 text-white text-[10px] font-bold py-1.5 rounded transition-colors"
                      >
                        Vista Rápida
                      </button>
                      <Link 
                        href={`/movies/${movie.imdbID}`}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-[10px] font-bold py-1.5 rounded text-center transition-colors"
                      >
                        Pantalla Detalle
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
      </div>

      {/* Details Modal */}
      {selectedMovie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-white/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button
              onClick={() => setSelectedMovie(null)}
              className="absolute top-4 right-4 text-white/50 hover:text-white text-2xl"
            >
              ✕
            </button>
            
            <div className="flex flex-col md:flex-row p-8 gap-8">
              <div className="w-full md:w-1/3">
                <MoviePoster
                  src={selectedMovie.Poster}
                  alt={selectedMovie.Title}
                  className="w-full rounded-xl shadow-xl border-2 border-white/10"
                />
              </div>
              <div className="w-full md:w-2/3 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-blue-500 rounded text-xs font-bold">{selectedMovie.imdbRating} ⭐</span>
                  <span className="text-white/60 text-sm">{selectedMovie.Year} • {selectedMovie.Runtime}</span>
                </div>
                <h2 className="text-4xl font-black mb-4">{selectedMovie.Title}</h2>
                <p className="text-blue-400 font-semibold mb-6">{selectedMovie.Genre}</p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-white/40 text-xs uppercase font-bold tracking-widest">Sinopsis</h4>
                    <p className="text-gray-300 leading-relaxed">{selectedMovie.Plot}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div>
                      <h4 className="text-white/40 text-xs uppercase font-bold tracking-widest">Director</h4>
                      <p className="text-gray-300">{selectedMovie.Director}</p>
                    </div>
                    <div>
                      <Link 
                        href={`/movies/${selectedMovie.imdbID}`}
                        className="block w-full bg-blue-500 hover:bg-blue-600 text-white text-center font-bold py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20"
                      >
                        Ir a Pantalla Completa →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
