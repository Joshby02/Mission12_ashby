import { useCallback, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import BookList from './components/BookList';
import CartPage from './components/CartPage';
import AdminBooksPage from './components/AdminBooksPage';
import { CartProvider, useCart } from './context/CartContext';

type Page = 'books' | 'cart';

function BookstoreShell() {
  const [currentPage, setCurrentPage] = useState<Page>('books');
  const [savedPage, setSavedPage] = useState<number>(1);
  const [savedCategory, setSavedCategory] = useState<string>('All');
  const [listPage, setListPage] = useState(1);
  const [listCategory, setListCategory] = useState('All');
  const { totalItems } = useCart();

  const goToCart = (page: number, category: string) => {
    setSavedPage(page);
    setSavedCategory(category);
    setCurrentPage('cart');
  };

  const goBackToBooks = () => {
    setCurrentPage('books');
  };

  const handleBrowsingState = useCallback((page: number, category: string) => {
    setListPage(page);
    setListCategory(category);
  }, []);

  const openCartFromNav = () => {
    if (currentPage === 'cart') {
      setCurrentPage('books');
      return;
    }
    goToCart(listPage, listCategory);
  };

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark px-3 sticky-top shadow">
        <span className="navbar-brand mb-0 h1">📖 Online Bookstore</span>
        <div className="d-flex align-items-center gap-2">
          <Link className="btn btn-outline-light btn-sm" to="/adminbooks">
            Admin
          </Link>
          <button
            className="btn btn-outline-light btn-sm position-relative"
            onClick={openCartFromNav}
          >
            🛒 Cart
            {totalItems > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {currentPage === 'books' ? (
        <BookList
          returnPage={savedPage}
          returnCategory={savedCategory}
          onBrowsingStateChange={handleBrowsingState}
          onViewCart={goToCart}
        />
      ) : (
        <CartPage onContinueShopping={goBackToBooks} />
      )}
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/adminbooks" element={<AdminBooksPage />} />
        <Route path="/*" element={<BookstoreShell />} />
      </Routes>
    </CartProvider>
  );
}

export default App;
