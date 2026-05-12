import axios from 'axios'
import Link from 'next/link'

async function getMovies() {
  try {
    const response = await axios.get(
      'https://www.omdbapi.com/?apikey=f1def80d&s=marvel'
    )
    return response.data.Search || []
  } catch (error) {
    console.error('Error fetching movies:', error)
    return []
  }
}

export default async function Home() {
  const movies = await getMovies()

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-red-500/30">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-[#050505] z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale" />
        
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            CINEMA WORLD
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 font-light tracking-wide">
            Explora las tendencias actuales con renderizado de ultra-velocidad.
          </p>
          <Link
            href="/movie-search"
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-red-600 font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600 hover:bg-red-700 shadow-lg shadow-red-600/20"
          >
            Ir al Buscador Interactivo
          </Link>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 -mt-20 relative z-30 pb-20">
        {/* SSR Justification Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-600/20 rounded-2xl">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12l4-4m-4 4l4 4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold">¿Por qué usamos SSR aquí?</h2>
          </div>
          <p className="text-gray-400 leading-relaxed max-w-3xl">
            Esta página utiliza <strong>Server-Side Rendering (SSR)</strong> para garantizar que el contenido principal 
            esté disponible inmediatamente para el usuario y los motores de búsqueda (SEO). Al renderizar en el servidor, 
            reducimos el tiempo de primera pintura (FCP) y evitamos saltos de contenido, ofreciendo una experiencia 
            sólida y profesional desde el primer segundo.
          </p>
        </div>

        <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
          <span className="w-2 h-8 bg-red-600 rounded-full" />
          Películas Populares
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {movies.map((movie: any) => (
            <div
              key={movie.imdbID}
              className="group bg-[#111] rounded-3xl overflow-hidden border border-white/5 hover:border-red-600/50 transition-all duration-500 hover:-translate-y-2 shadow-2xl"
            >
              <div className="relative aspect-[2/3] overflow-hidden">
                <img
                  src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
                  alt={movie.Title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <span className="text-red-500 text-xs font-bold uppercase tracking-widest mb-2 block">
                  {movie.Type}
                </span>
                <h4 className="font-bold text-xl mb-1 line-clamp-1 group-hover:text-red-500 transition-colors">
                  {movie.Title}
                </h4>
                <p className="text-gray-500 font-medium">
                  {movie.Year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}