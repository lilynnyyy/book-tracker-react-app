import React, { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import BookCard from "./components/BookCard";
import BookModal from "./components/BookModal";
import AddEditModal from "./components/AddEditModal";
import ConfirmModal from "./components/ConfirmModal";
import { Button } from "react-bootstrap";
import API from "./api";

export default function App() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [sidebarFilter, setSidebarFilter] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [detailBook, setDetailBook] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ show: false, id: null });

  useEffect(() => {
    API.getBooks().then((res) => setBooks(res.data));
  }, []);

  const stats = useMemo(
    () => ({
      total: books.length,
      completed: books.filter((b) => b.status === "Completed").length,
      reading: books.filter((b) => b.status === "Reading").length,
      toread: books.filter((b) => b.status === "To Read").length,
      favorites: books.filter((b) => b.favorite).length,
    }),
    [books]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books
      .filter((b) => {
        if (sidebarFilter === "favorites") return !!b.favorite;
        if (sidebarFilter === "reading") return b.status === "Reading";
        if (sidebarFilter === "completed") return b.status === "Completed";
        if (sidebarFilter === "toread") return b.status === "To Read";
        return true;
      })
      .filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          (b.author || "").toLowerCase().includes(q) ||
          (b.tags || "").toLowerCase().includes(q)
      )
      .sort((a, b) =>
        sortBy === "title"
          ? a.title.localeCompare(b.title)
          : sortBy === "rating"
          ? (b.rating || 0) - (a.rating || 0)
          : new Date(b.dateAdded) - new Date(a.dateAdded)
      );
  }, [books, query, sortBy, sidebarFilter]);

  const addBook = async (book) => {
    const res = await API.addBook(book);
    setBooks([{ ...book, id: res.data.id }, ...books]);
  };

  const updateBook = async (id, patch) => {
    await API.updateBook(id, patch);
    setBooks(books.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  };

  const deleteBook = async (id) => {
    await API.deleteBook(id);
    setBooks(books.filter((b) => b.id !== id));
    setDetailBook(null);
    setConfirmDelete({ show: false, id: null });
  };

  const toggleFavorite = async (id) => {
    const book = books.find((b) => b.id === id);
    const updated = { ...book, favorite: !book.favorite };
    await API.updateBook(id, updated);
    setBooks(books.map((b) => (b.id === id ? updated : b)));
  };

  return (
    <div className="app-shell">
      <Sidebar
        stats={stats}
        onFilter={setSidebarFilter}
        active={sidebarFilter}
      />
      <main className="main-area">
        <header className="top-row">
          <h1>My Personal Library</h1>
          <div className="top-actions">
            <input
              className="search-input"
              placeholder="Search title, author, tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Sort: Newest</option>
              <option value="title">Sort: Title</option>
              <option value="rating">Sort: Rating</option>
            </select>
            <Button
              className="btn-add"
              onClick={() => {
                setEditingBook(null);
                setShowAdd(true);
              }}
            >
              + Add Book
            </Button>
          </div>
        </header>

        <section className="cards-grid">
          {filtered.length === 0 ? (
            <div className="empty-placeholder">No books match — add some!</div>
          ) : (
            filtered.map((b) => (
              <BookCard
                key={b.id}
                book={b}
                onOpen={() => setDetailBook(b)}
                onEdit={() => {
                  setEditingBook(b);
                  setShowAdd(true);
                }}
                onDelete={(id) => setConfirmDelete({ show: true, id })}
                onToggleFav={() => toggleFavorite(b.id)}
              />
            ))
          )}
        </section>
      </main>

      <AddEditModal
        show={showAdd}
        onClose={() => setShowAdd(false)}
        onSave={(values) => {
          if (editingBook) updateBook(editingBook.id, values);
          else addBook(values);
          setShowAdd(false);
        }}
        editing={editingBook}
      />

      <BookModal
        book={detailBook}
        onClose={() => setDetailBook(null)}
        onEdit={(b) => {
          setEditingBook(b);
          setShowAdd(true);
          setDetailBook(null);
        }}
        onDelete={(id) => setConfirmDelete({ show: true, id })}
      />

      <ConfirmModal
        show={confirmDelete.show}
        message="Are you sure you want to delete this book?"
        onClose={() => setConfirmDelete({ show: false, id: null })}
        onConfirm={() => deleteBook(confirmDelete.id)}
      />
    </div>
  );
}
