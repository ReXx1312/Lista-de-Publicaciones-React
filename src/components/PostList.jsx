// src/components/PostsList.jsx
import { useState, useEffect } from 'react'

function PostsList() {
  // useState: estado para las publicaciones, carga y error
  const [posts, setPosts] = useState([])       // arreglo vacío inicial
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  // useEffect: se ejecuta al montar el componente (una sola vez)
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')

        if (!response.ok) {
          throw new Error('Error al obtener las publicaciones')
        }

        const data = await response.json()
        setPosts(data.slice(0, 10)) // solo las primeras 10
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, []) // [] = solo al montar, no se repite

  // Filtrar por búsqueda
  const filtered = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  )

  // Estado: cargando
  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-3 text-muted">Cargando publicaciones...</p>
      </div>
    )
  }

  // Estado: error
  if (error) {
    return (
      <div className="alert alert-danger text-center">
        <strong>Error:</strong> {error}
      </div>
    )
  }

  // Estado: datos listos
  return (
    <div>
      {/* Buscador */}
      <input
        type="text"
        className="form-control mb-4"
        placeholder="Buscar publicaciones..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Contador */}
      <p className="text-muted small mb-3">
        Mostrando {filtered.length} publicaciones
      </p>

      {/* Lista de tarjetas */}
      <div className="row g-3">
        {filtered.map(post => (
          <div key={post.id} className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <span className="badge bg-primary mb-2">#{post.id}</span>
                <h5 className="card-title text-capitalize">{post.title}</h5>
                <p className="card-text text-muted">{post.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PostsList