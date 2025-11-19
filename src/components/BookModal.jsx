import React, { useState } from "react";
import { Modal, Button, Badge } from "react-bootstrap";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function BookModal({ book, onClose, onEdit, onDelete }) {
  if (!book) return null;

  const [isFav, setIsFav] = useState(book.favorite || false);

  const handleToggleFavorite = () => {
    setIsFav((prev) => !prev);
  };

  const tags = (book.tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <Modal show={!!book} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton></Modal.Header>

      <Modal.Body>
        <div className="book-detail-container">
          <div className="book-detail-cover">
            {book.cover ? (
              <img
                src={book.cover}
                alt={book.title}
                className="book-detail-img"
              />
            ) : (
              <div className="cover-placeholder">No Cover</div>
            )}
          </div>

          <div className="book-detail-info">
            <h2 className="book-detail-title">{book.title}</h2>
            <p className="book-detail-author">by {book.author || "Unknown"}</p>

            <div className="book-rating">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`star ${i < (book.rating || 0) ? "on" : ""}`}
                >
                  ★
                </span>
              ))}
            </div>

            <p className="book-notes">{book.notes || "No notes available."}</p>

            <div className="book-meta-inline">
              <div className="meta-item">
                <strong>Status:</strong>{" "}
                <Badge pill className="tag-badge">
                  {book.status}
                </Badge>
              </div>
              <div className="meta-item">
                <strong>Tags:</strong>{" "}
                {tags.length > 0
                  ? tags.map((t, i) => (
                      <Badge key={i} pill className="tag-badge me-1">
                        {t}
                      </Badge>
                    ))
                  : "—"}
              </div>
            </div>

            <div className="fav-section">
              <button
                className={`btn-fav ${isFav ? "fav-on" : ""}`}
                title="Favorite"
                onClick={handleToggleFavorite}
              >
                {isFav ? <FaHeart /> : <FaRegHeart />}
                <span className="fav-text">
                  {isFav ? "Added to Favorites" : "Add to Favorites"}
                </span>
              </button>
            </div>

            <div className="book-actions">
              <div className="edit-delete-row">
                <Button
                  size="sm"
                  onClick={() => onEdit(book)}
                  className="btn-edit-small"
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  onClick={() => onDelete(book.id)}
                  className="btn-delete-small"
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
}
