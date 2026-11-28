import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import BookGrid from '../components/BookGrid'

const API_URL = import.meta.env.VITE_API_URL

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [genres, setGenres] = useState([])
  const [sortBy, setSortBy] = useState('')

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`)

        if (!response.ok) {
          throw new Error('Failed to load genres')
        }

        const data = await response.json()

        setGenres(Array.isArray(data) ? data : data.genres || [])
      } catch (error) {
        console.error('Error loading genres:', error)
      }
    }

    fetchGenres()
  }, [])

  return (
    <div className="page-container">
      <header className="site-header">
        <div className="brand">
          <span className="brand-icon">📚</span>
          <span>Library Catalog</span>
        </div>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR READING JOURNEY STARTS HERE</p>
        <h1>Discover Your Next Book</h1>
        <p>
          Explore our collection, search for your favourite authors
          and find books that inspire you.
        </p>
      </section>

      <main className="catalog-container">
        <div className="catalog-toolbar">
          <div className="search-wrapper">
            <SearchBar onSearch={setSearch} />
          </div>

          <select
            className="filter-select"
            value={genreId}
            onChange={(e) => setGenreId(e.target.value)}
          >
            <option value="">All Genres</option>

            {genres.map((genre) => (
              <option key={genre.id} value={genre.id}>
                {genre.name}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="title">Title (A-Z)</option>
            <option value="author">Author (A-Z)</option>
          </select>
        </div>

        <section className="catalog-section">
          <div className="section-heading">
            <h2>Explore Books</h2>
            <p>Browse the collection and find your next read.</p>
          </div>

          <BookGrid
            genreId={genreId}
            search={search}
            sortBy={sortBy}
          />
        </section>
      </main>

      <footer className="site-footer">
        <p>Library Catalog | Discover. Read. Grow.</p>
      </footer>
    </div>
  )
}

export default HomePage