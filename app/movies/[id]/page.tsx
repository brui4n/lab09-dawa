import axios from 'axios'
import Link from 'next/link'
import MoviePoster from '../MoviePoster'

interface MovieDetails {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
  Plot: string
  Director: string
  Actors: string
  Genre: string
  Runtime: string
  imdbRating: string
  Released: string
  Awards: string
  Writer: string
}

const API_KEY = 'ecee6a0e'

async function getMovieDetails(id: string) {
  try {
    const response = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`)
    return response.data as MovieDetails
  } catch (error) {
    return null
  }
}

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params
  const movie = await getMovieDetails(id)

  if (!movie || (movie as any).Response === 'False') {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Película no encontrada</h1>
          <Link href="/movies" className="text-blue-500 hover:underline">Volver a la galería</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 pb-20">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-12">
        <Link 
          href="/movies" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-12 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Volver a la galería
        </Link>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Poster Section */}
          <div className="w-full lg:w-1/3 flex-shrink-0">
            <div className="sticky top-12">
              <MoviePoster
                src={movie.Poster}
                alt={movie.Title}
                className="w-full rounded-3xl shadow-[0_0_50px_rgba(59,130,246,0.2)] border-2 border-white/10"
              />
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <p className="text-xs text-white/40 uppercase font-bold mb-1">IMDB Rating</p>
                  <p className="text-2xl font-black text-yellow-500">{movie.imdbRating} <span className="text-sm font-normal text-white/40">/ 10</span></p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                  <p className="text-xs text-white/40 uppercase font-bold mb-1">Duración</p>
                  <p className="text-xl font-bold">{movie.Runtime}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-grow">
            <div className="flex flex-wrap gap-3 mb-6">
              {movie.Genre.split(',').map((g) => (
                <span key={g} className="px-4 py-1.5 bg-blue-600/20 border border-blue-500/30 rounded-full text-blue-400 text-sm font-bold">
                  {g.trim()}
                </span>
              ))}
              <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-gray-400 text-sm font-bold">
                {movie.Year}
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter">
              {movie.Title}
            </h1>

            <div className="space-y-10">
              <div>
                <h3 className="text-blue-500 font-black uppercase tracking-widest text-sm mb-4">Sinopsis Completa</h3>
                <p className="text-xl text-gray-300 leading-relaxed max-w-4xl">
                  {movie.Plot}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 py-8 border-y border-white/10">
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white/40 text-xs uppercase font-bold tracking-widest mb-1">Director</h4>
                    <p className="text-lg text-white font-medium">{movie.Director}</p>
                  </div>
                  <div>
                    <h4 className="text-white/40 text-xs uppercase font-bold tracking-widest mb-1">Escritores</h4>
                    <p className="text-lg text-white font-medium">{movie.Writer}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white/40 text-xs uppercase font-bold tracking-widest mb-1">Reparto Principal</h4>
                    <p className="text-lg text-white font-medium">{movie.Actors}</p>
                  </div>
                  <div>
                    <h4 className="text-white/40 text-xs uppercase font-bold tracking-widest mb-1">Premios</h4>
                    <p className="text-lg text-white font-medium italic">{movie.Awards}</p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 rounded-3xl">
                <h4 className="text-white font-bold mb-2">🚀 Justificación de esta pantalla (SSR)</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Esta página de detalle utiliza **Server-Side Rendering**. Al ser una ruta dinámica (`/movies/[id]`), el servidor obtiene todos los detalles técnicos y la sinopsis completa antes de enviar la página. Esto es crucial para que cada película tenga su propia URL única, permitiendo que sea compartida en redes sociales con previsualizaciones (Open Graph) y sea indexada individualmente por Google.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
