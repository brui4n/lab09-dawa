import axios from 'axios'
import MovieSearch from './MovieSearch'
import Link from 'next/link'
import MoviePoster from './MoviePoster'

interface Movie {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

const API_KEY = 'ecee6a0e'

async function getFeaturedMovies() {
  try {
    // Buscamos películas de Marvel para la página principal
    const response = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=marvel&type=movie`)
    return response.data.Search as Movie[]
  } catch (error) {
    console.error('Error fetching movies:', error)
    return []
  }
}

export default async function MoviesPage() {
  const featuredMovies = await getFeaturedMovies()

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[0%] right-[0%] w-[30%] h-[30%] bg-purple-600/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header / Hero */}
        <header className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
            CINE<span className="text-blue-500">LAB</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-medium">
            Descubre las mejores películas y series con tecnología híbrida. 
            SSR para velocidad inicial y CSR para interactividad fluida.
          </p>
        </header>

        {/* CSR Section: Search */}
        <section className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            <h2 className="text-2xl font-bold tracking-tight">Explorador Interactivo (CSR)</h2>
          </div>
          <MovieSearch />
        </section>

        <hr className="border-white/10 mb-20" />

        {/* SSR Section: Featured */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <h2 className="text-2xl font-bold tracking-tight">Tendencias Populares (SSR)</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {featuredMovies.map((movie) => (
              <div 
                key={movie.imdbID}
                className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-blue-500/50 transition-all shadow-lg"
              >
                <div className="aspect-[2/3] relative">
                  <MoviePoster
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80"></div>
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <span className="text-blue-400 text-[10px] font-black uppercase tracking-widest mb-1">{movie.Type}</span>
                    <h3 className="text-white font-bold text-sm leading-tight group-hover:text-blue-400 transition-colors">
                      {movie.Title}
                    </h3>
                    <p className="text-gray-400 text-xs mt-1">{movie.Year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 p-6 bg-blue-900/20 border border-blue-500/30 rounded-2xl">
            <h4 className="text-blue-400 font-bold mb-2">💡 ¿Por qué es SSR esta sección?</h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              Esta lista se genera en el servidor al momento de la petición. Esto permite que los motores de búsqueda (SEO) indexen 
              el contenido y que los usuarios vean las películas instantáneamente, incluso antes de que el JavaScript de búsqueda 
              se termine de cargar en el navegador.
            </p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-12 mt-20 text-center text-gray-500 text-sm">
        <p>© 2026 CineLab - Proyecto de Desarrollo Web Avanzado</p>
      </footer>
    </div>
  )
}
