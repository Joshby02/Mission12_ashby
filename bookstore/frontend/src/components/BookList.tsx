import { useEffect, useState } from 'react';
import type { Book, BooksResponse } from '../types/Book';

const API_BASE = 'http://localhost:5000/api';

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `${API_BASE}/books?page=${currentPage}&pageSize=${pageSize}&sortBy=title&sortDir=${sortDir}`
        );
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        const data: BooksResponse = await res.json();
        setBooks(data.books);
        setTotalPages(data.totalPages);
        setTotalCount(data.totalCount);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [currentPage, pageSize, sortDir]);

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  const toggleSort = () => {
    setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    setCurrentPage(1);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h2 className="mb-0">
          📚 Bookstore{' '}
          <span className="fs-6 text-muted fw-normal">({totalCount} books)</span>
        </h2>

        <div className="d-flex align-items-center gap-3">
          {/* Sort toggle */}
          <button className="btn btn-outline-secondary btn-sm" onClick={toggleSort}>
            Sort by Title{' '}
            <span>{sortDir === 'asc' ? '▲' : '▼'}</span>
          </button>

          {/* Page size selector */}
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="pageSizeSelect" className="mb-0 text-muted small">
              Per page:
            </label>
            <select
              id="pageSizeSelect"
              className="form-select form-select-sm"
              style={{ width: 'auto' }}
              value={pageSize}
              onChange={handlePageSizeChange}
            >
              {[5, 10, 25, 50].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="alert alert-danger" role="alert">
          Failed to load books: {error}
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <>
          {/* Table */}
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Publisher</th>
                  <th>ISBN</th>
                  <th>Category</th>
                  <th className="text-end">Pages</th>
                  <th className="text-end">Price</th>
                </tr>
              </thead>
              <tbody>
                {books.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center text-muted py-4">
                      No books found.
                    </td>
                  </tr>
                ) : (
                  books.map((book) => (
                    <tr key={book.bookId}>
                      <td className="fw-semibold">{book.title}</td>
                      <td>{book.author}</td>
                      <td>{book.publisher}</td>
                      <td>
                        <span className="text-monospace small">{book.isbn}</span>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{book.category}</span>
                      </td>
                      <td className="text-end">{book.pageCount.toLocaleString()}</td>
                      <td className="text-end">${book.price.toFixed(2)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="mt-3" aria-label="Book pagination">
              <ul className="pagination justify-content-center flex-wrap">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage((p) => p - 1)}>
                    &laquo; Prev
                  </button>
                </li>

                {pageNumbers.map((n) => (
                  <li key={n} className={`page-item ${currentPage === n ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(n)}>
                      {n}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage((p) => p + 1)}>
                    Next &raquo;
                  </button>
                </li>
              </ul>
            </nav>
          )}

          <p className="text-center text-muted small">
            Page {currentPage} of {totalPages}
          </p>
        </>
      )}
    </div>
  );
}
