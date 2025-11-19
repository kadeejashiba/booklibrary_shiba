import React from 'react'
import BookCard from './components/BookCard'
import booksData from './data/books'

export default function App() {
  const genreCounts = booksData.reduce((acc, b) => {
    acc[b.genre] = (acc[b.genre] || 0) + 1
    return acc
  }, {})

  const mostCommonGenre = Object.entries(genreCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'

  return (
    <div className="container">
      <header className="header">
        <h1>My Book Collection</h1>
        <p className="subtitle">Books That Changed My Perspective</p>
      </header>

      <main>
        <section className="books-grid">
          {booksData.map((book, idx) => (
            <BookCard key={book.title + idx} {...book} />
          ))}
        </section>

        <section className="summary">
          <p>Total books: <strong>{booksData.length}</strong></p>
          <p>Most common genre: <strong>{mostCommonGenre}</strong></p>
        </section>
      </main>

      <footer className="footer">
        <p>
          Kadeeja Shiba — <a href="mailto:youremail@example.com">youremail@example.com</a> • © {new Date().getFullYear()} Book Lover
        </p>
      </footer>
    </div>
  )
}
