import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Book } from '../types/Book';
import { API_BASE } from '../config/api';

const emptyForm: Book = {
  bookId: 0,
  title: '',
  author: '',
  publisher: '',
  isbn: '',
  classification: '',
  category: '',
  pageCount: 0,
  price: 0,
};

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/books/all`);
      if (!res.ok) throw new Error(`Failed to load books (${res.status})`);
      const data: Book[] = await res.json();
      setBooks(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setStatus(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatus(null);

    const isEdit = editingId !== null;
    const url = isEdit ? `${API_BASE}/books/${editingId}` : `${API_BASE}/books`;
    const method = isEdit ? 'PUT' : 'POST';

    const body: Book = {
      bookId: isEdit ? editingId : 0,
      title: form.title.trim(),
      author: form.author.trim(),
      publisher: form.publisher.trim(),
      isbn: form.isbn.trim(),
      classification: form.classification.trim(),
      category: form.category.trim(),
      pageCount: Number(form.pageCount),
      price: Number(form.price),
    };

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Save failed (${res.status})`);
      }
      setStatus(isEdit ? 'Book updated.' : 'Book added.');
      resetForm();
      await loadBooks();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const startEdit = (book: Book) => {
    setEditingId(book.bookId);
    setForm({
      bookId: book.bookId,
      title: book.title,
      author: book.author,
      publisher: book.publisher,
      isbn: book.isbn,
      classification: book.classification,
      category: book.category,
      pageCount: book.pageCount,
      price: book.price,
    });
    setStatus(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (book: Book) => {
    if (!window.confirm(`Delete “${book.title}”? This cannot be undone.`)) return;
    setError(null);
    setStatus(null);
    try {
      const res = await fetch(`${API_BASE}/books/${book.bookId}`, { method: 'DELETE' });
      if (res.status === 404) throw new Error('Book was not found.');
      if (!res.ok) throw new Error(`Delete failed (${res.status})`);
      if (editingId === book.bookId) resetForm();
      setStatus('Book deleted.');
      await loadBooks();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const textField = (field: 'title' | 'author' | 'publisher' | 'isbn' | 'classification' | 'category') => (
    <input
      className="form-control"
      id={field}
      value={form[field]}
      onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
      required
    />
  );

  return (
    <div className="container-fluid py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <h1 className="h3 mb-0">Admin — Books</h1>
        <Link className="btn btn-outline-primary" to="/">
          ← Back to store
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      {status && (
        <div className="alert alert-success" role="alert">
          {status}
        </div>
      )}

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-dark text-white">
          {editingId === null ? 'Add new book' : `Edit book #${editingId}`}
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label" htmlFor="title">
                Title
              </label>
              {textField('title')}
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="author">
                Author
              </label>
              {textField('author')}
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="publisher">
                Publisher
              </label>
              {textField('publisher')}
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="isbn">
                ISBN
              </label>
              {textField('isbn')}
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="classification">
                Classification
              </label>
              {textField('classification')}
            </div>
            <div className="col-md-6">
              <label className="form-label" htmlFor="category">
                Category
              </label>
              {textField('category')}
            </div>
            <div className="col-md-3">
              <label className="form-label" htmlFor="pageCount">
                Page count
              </label>
              <input
                className="form-control"
                id="pageCount"
                type="number"
                min={1}
                value={form.pageCount}
                onChange={(e) =>
                  setForm((f) => ({ ...f, pageCount: parseInt(e.target.value, 10) || 0 }))
                }
                required
              />
            </div>
            <div className="col-md-3">
              <label className="form-label" htmlFor="price">
                Price
              </label>
              <input
                className="form-control"
                id="price"
                type="number"
                min={0}
                step="0.01"
                value={form.price}
                onChange={(e) =>
                  setForm((f) => ({ ...f, price: parseFloat(e.target.value) || 0 }))
                }
                required
              />
            </div>
            <div className="col-12 d-flex flex-wrap gap-2">
              <button type="submit" className="btn btn-primary">
                {editingId === null ? 'Add book' : 'Save changes'}
              </button>
              {editingId !== null && (
                <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
                  Cancel edit
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header bg-secondary text-white">All books ({books.length})</div>
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th className="text-end">Price</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center text-muted py-4">
                        No books in the database.
                      </td>
                    </tr>
                  ) : (
                    books.map((b) => (
                      <tr key={b.bookId}>
                        <td className="text-muted small">{b.bookId}</td>
                        <td className="fw-semibold">{b.title}</td>
                        <td>{b.author}</td>
                        <td>
                          <span className="badge bg-secondary">{b.category}</span>
                        </td>
                        <td className="text-end">${b.price.toFixed(2)}</td>
                        <td className="text-end text-nowrap">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary me-1"
                            onClick={() => startEdit(b)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(b)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
