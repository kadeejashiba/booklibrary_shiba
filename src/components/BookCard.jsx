import React from 'react'

export default function BookCard({ title, author, genre, year, description }) {
  return (
    <article className="book-card">
      <div className="book-card-header">
        <h2 className="book-title">{title}</h2>
        <span className="book-year">{year}</span>
      </div>
      <p className="book-author">by {author}</p>
      <p className="book-genre">Genre: <strong>{genre}</strong></p>
      <p className="book-desc">{description}</p>
    </article>
  )
}
