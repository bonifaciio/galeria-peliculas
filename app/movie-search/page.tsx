'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

export default function MovieSearch() {
    const [search, setSearch] = useState('Batman')
    const [movies, setMovies] = useState<any[]>([])
    const [selectedMovie, setSelectedMovie] = useState<any>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        const timer = setTimeout(() => {
            if (search.trim()) {
                fetchMovies()
            }
        }, 500)

        return () => clearTimeout(timer)
    }, [search])

    const fetchMovies = async () => {
        setLoading(true)
        setError('')
        try {
            const response = await axios.get(
                `https://www.omdbapi.com/?apikey=f1def80d&s=${search}`
            )
            if (response.data.Response === 'True') {
                setMovies(response.data.Search)
            } else {
                setMovies([])
                setError(response.data.Error)
            }
        } catch (err) {
            setError('Error al conectar con la API')
        } finally {
            setLoading(false)
        }
    }

    const getMovieDetails = async (id: string) => {
        try {
            const response = await axios.get(
                `https://www.omdbapi.com/?apikey=f1def80d&i=${id}`
            )
            setSelectedMovie(response.data)
        } catch (err) {
            console.error('Error fetching details:', err)
        }
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl md:text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-400">
                        Buscador Pro
                    </h1>
                    
                    {/* CSR Justification */}
                    <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-2xl mb-8">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="flex h-3 w-3 rounded-full bg-blue-500 animate-pulse" />
                            <h2 className="font-bold text-blue-400 uppercase tracking-widest text-sm">¿Por qué usamos CSR aquí?</h2>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Esta sección utiliza <strong>Client-Side Rendering (CSR)</strong> para proporcionar una búsqueda 
                            reactiva e instantánea. Al manejar el estado en el cliente (navegador), podemos filtrar y 
                            actualizar los resultados sin recargar la página, ofreciendo una fluidez que el SSR no podría 
                            igualar en este contexto interactivo.
                        </p>
                    </div>

                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="Escribe el nombre de una película..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl text-xl focus:outline-none focus:border-red-500/50 transition-all placeholder:text-gray-600 group-hover:bg-white/10"
                        />
                        {loading && (
                            <div className="absolute right-6 top-1/2 -translate-y-1/2">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-500" />
                            </div>
                        )}
                    </div>
                </header>

                {error && (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-2xl font-light italic">"{error}"</p>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {movies.map((movie) => (
                        <div
                            key={movie.imdbID}
                            className="group cursor-pointer"
                            onClick={() => getMovieDetails(movie.imdbID)}
                        >
                            <div className="relative aspect-[2/3] rounded-3xl overflow-hidden mb-4 border border-white/5 group-hover:border-red-500/30 transition-colors">
                                <img
                                    src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
                                    alt={movie.Title}
                                    className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                                    <button className="w-full bg-red-600 py-3 rounded-xl font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                        Ver Detalles
                                    </button>
                                </div>
                            </div>
                            <h2 className="font-bold text-lg line-clamp-1">{movie.Title}</h2>
                            <p className="text-gray-500">{movie.Year}</p>
                        </div>
                    ))}
                </div>

                {selectedMovie && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div 
                            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                            onClick={() => setSelectedMovie(null)}
                        />
                        <div className="bg-[#111] border border-white/10 rounded-[2.5rem] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl animate-in fade-in zoom-in duration-300">
                            <button
                                onClick={() => setSelectedMovie(null)}
                                className="absolute top-6 right-6 z-20 bg-white/10 hover:bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                            >
                                ✕
                            </button>

                            <div className="flex flex-col md:flex-row">
                                <div className="md:w-2/5 p-8">
                                    <img
                                        src={selectedMovie.Poster !== 'N/A' ? selectedMovie.Poster : 'https://via.placeholder.com/400x600?text=No+Poster'}
                                        alt={selectedMovie.Title}
                                        className="w-full rounded-2xl shadow-2xl border border-white/5"
                                    />
                                </div>
                                <div className="md:w-3/5 p-8 md:pl-0">
                                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/10 text-red-500 text-xs font-bold mb-4">
                                        {selectedMovie.Type.toUpperCase()} • {selectedMovie.Rated}
                                    </div>
                                    <h2 className="text-4xl font-black mb-2">{selectedMovie.Title}</h2>
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6">
                                        <span>{selectedMovie.Year}</span>
                                        <span>•</span>
                                        <span>{selectedMovie.Runtime}</span>
                                        <span>•</span>
                                        <span className="text-orange-400 font-bold">⭐ {selectedMovie.imdbRating}</span>
                                    </div>
                                    
                                    <div className="space-y-4 mb-8">
                                        <p className="text-gray-300 text-lg leading-relaxed">
                                            {selectedMovie.Plot}
                                        </p>
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-1">Director</p>
                                                <p>{selectedMovie.Director}</p>
                                            </div>
                                            <div>
                                                <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-1">Género</p>
                                                <p>{selectedMovie.Genre}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-1">Elenco</p>
                                            <p className="text-gray-300">{selectedMovie.Actors}</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        {selectedMovie.Ratings?.map((r: any) => (
                                            <div key={r.Source} className="bg-white/5 px-4 py-3 rounded-2xl border border-white/5">
                                                <p className="text-[10px] text-gray-500 font-bold truncate">{r.Source}</p>
                                                <p className="font-bold text-sm">{r.Value}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}