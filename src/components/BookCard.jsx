import React from "react";
import { Badge, Button } from "react-bootstrap";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function BookCard({
  book,
  onOpen,
  onEdit,
  onDelete,
  onToggleFav,
}) {
  const tags = (book.tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div className="book-card" role="button" onClick={onOpen}>
      <div className="cover-wrapper">
        {book.cover ? (
          <img className="cover-image" src={book.cover} alt={book.title} />
        ) : (
          <div className="cover-placeholder">No Cover</div>
        )}
        <div
          className={`status-badge status-${book.status
            .replace(" ", "-")
            .toLowerCase()}`}
        >
          {book.status}
        </div>
      </div>

      <div className="card-body" onClick={(e) => e.stopPropagation()}>
        <h5 className="book-title">{book.title}</h5>
        <div className="book-author">{book.author || "Unknown Author"}</div>

        <div className="card-meta">
          <div className="stars-inline" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`star ${i < (book.rating || 0) ? "on" : ""}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <div className="card-actions">
          <Button size="sm" className="btn-edit" onClick={onEdit}>
            Edit
          </Button>
          <Button
            size="sm"
            className="btn-delete"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(book.id);
            }}
          >
            Delete
          </Button>

          <button
            className={`btn-fav ${book.favorite ? "fav-on" : ""}`}
            onClick={() => onToggleFav(book.id)}
            title="Toggle favorite"
          >
            {book.favorite ? <FaHeart /> : <FaRegHeart />}
          </button>
        </div>
      </div>
    </div>
  );
}
