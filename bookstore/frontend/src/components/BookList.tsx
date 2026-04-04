import { useEffect, useState } from 'react';
import type { Book, BooksResponse } from '../types/Book';
import { useCart } from '../context/CartContext';
import { API_BASE } from '../config/api';

interface BookListProps {
  returnPage?: number;
  returnCategory?: string;
  onBrowsingStateChange?: (page: number, category: string) => void;
  onViewCart: (page: number, category: string) => void;
}

export default function BookList({
  returnPage,
  returnCategory,
  onBrowsingStateChange,
  onViewCart,
}: BookListProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(returnPage ?? 1);
  const [pageSize, setPageSize] = useState(5);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [selectedCategory, setSelectedCategory] = useState<string>(returnCategory ?? 'All');
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [addedBookId, setAddedBookId] = useState<number | null>(null);

  const { addToCart, totalItems, totalPrice } = useCart();

  // Fetch categories once
  useEffect(() => {
    fetch(`${API_BASE}/books/categories`)
      .then((r) => r.json())
      .then((data: string[]) => setCategories(['All', ...data]))
      .catch(() => {});
  }, []);

  // Fetch books on filter/sort/page changes
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const categoryParam =
          selectedCategory && selectedCategory !== 'All'
            ? `&category=${encodeURIComponent(selectedCategory)}`
            : '';
        const res = await fetch(
          `${API_BASE}/books?page=${currentPage}&pageSize=${pageSize}&sortBy=title&sortDir=${sortDir}${categoryParam}`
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
  }, [currentPage, pageSize, sortDir, selectedCategory]);

  useEffect(() => {
    onBrowsingStateChange?.(currentPage, selectedCategory);
  }, [currentPage, selectedCategory, onBrowsingStateChange]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  const toggleSort = () => {
    setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    setCurrentPage(1);
  };

  const handleAddToCart = (book: Book) => {
    addToCart(book);
    setAddedBookId(book.bookId);
    setTimeout(() => setAddedBookId(null), 1500);
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="container-fluid py-4">
      <div className="row g-4">
        {/* ── Left sidebar: Category filter ── */}
        <div className="col-12 col-md-3 col-lg-2">
          <div className="card shadow-sm">
            <div className="card-header bg-dark text-white fw-semibold">
              Filter by Category
            </div>
            {/* Bootstrap: list-group-flush for borderless sidebar list — used as nav */}
            <ul className="list-group list-group-flush">
              {categories.map((cat) => (
                <li key={cat} className="list-group-item p-0">
                  <button
                    className={`btn btn-light w-100 text-start rounded-0 border-0 py-2 px-3 ${
                      selectedCategory === cat ? 'fw-bold text-primary bg-primary bg-opacity-10' : ''
                    }`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Main content ── */}
        <div className="col-12 col-md-9 col-lg-10">

          {/* Cart Summary Banner */}
          {totalItems > 0 && (
            <div className="alert alert-success d-flex justify-content-between align-items-center mb-3 shadow-sm">
              <span>
                🛒 <strong>{totalItems}</strong> item{totalItems !== 1 ? 's' : ''} in cart —{' '}
                <strong>${totalPrice.toFixed(2)}</strong> total
              </span>
              <button
                className="btn btn-success btn-sm"
                onClick={() => onViewCart(currentPage, selectedCategory)}
              >
                View Cart →
              </button>
            </div>
          )}

          {/* Controls row */}
          <div className="row align-items-center mb-3 g-2">
            <div className="col">
              <h2 className="mb-0 h4">
                📚{' '}
                {selectedCategory !== 'All' ? selectedCategory : 'All Books'}{' '}
                <span className="fs-6 text-muted fw-normal">({totalCount} books)</span>
              </h2>
            </div>
            <div className="col-auto d-flex align-items-center gap-2 flex-wrap">
              <button className="btn btn-outline-secondary btn-sm" onClick={toggleSort}>
                Sort by Title {sortDir === 'asc' ? '▲' : '▼'}
              </button>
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
                      <th className="text-center">Cart</th>
                    </tr>
                  </thead>
                  <tbody>
                    {books.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center text-muted py-4">
                          No books found in this category.
                        </td>
                      </tr>
                    ) : (
                      books.map((book) => (
                        <tr key={book.bookId}>
                          <td className="fw-semibold">{book.title}</td>
                          <td>{book.author}</td>
                          <td>{book.publisher}</td>
                          <td>
                            <span className="small font-monospace">{book.isbn}</span>
                          </td>
                          <td>
                            <span className="badge bg-secondary">{book.category}</span>
                          </td>
                          <td className="text-end">{book.pageCount.toLocaleString()}</td>
                          <td className="text-end">${book.price.toFixed(2)}</td>
                          <td className="text-center">
                            <button
                              className={`btn btn-sm ${
                                addedBookId === book.bookId
                                  ? 'btn-success'
                                  : 'btn-outline-primary'
                              }`}
                              onClick={() => handleAddToCart(book)}
                            >
                              {addedBookId === book.bookId ? '✓ Added' : '+ Cart'}
                            </button>
                          </td>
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
      </div>
    </div>
  );
}

