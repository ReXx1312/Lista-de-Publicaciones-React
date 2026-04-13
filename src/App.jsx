// src/App.jsx
import PostsList from './components/PostList'

function App() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold">📰 Posts Explorer</h1>
        <p className="text-muted lead">Publicaciones desde JSONPlaceholder API</p>
      </div>
      <PostsList />
    </div>
  )
}

export default App