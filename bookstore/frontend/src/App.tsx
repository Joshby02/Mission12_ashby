import { useState } from 'react';
import BookList from './components/BookList';
import CartPage from './components/CartPage';
import { CartProvider, useCart } from './context/CartContext';

type Page = 'books' | 'cart';

function AppInner() {
  const [currentPage, setCurrentPage] = useState<Page>('books');
  // Remember where the user was when they navigated to cart
  const [savedPage, setSavedPage] = useState<number>(1);
  const [savedCategory, setSavedCategory] = useState<string>('All');
  const { totalItems } = useCart();

  const goToCart = (page: number, category: string) => {
    setSavedPage(page);
    setSavedCategory(category);
    setCurrentPage('cart');
  };

  const goBackToBooks = () => {
    setCurrentPage('books');
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-3 sticky-top shadow">
        <span className="navbar-brand mb-0 h1">📖 Online Bookstore</span>
        <button
          className="btn btn-outline-light btn-sm position-relative"
          onClick={() => setCurrentPage(currentPage === 'cart' ? 'books' : 'cart')}
        >
          🛒 Cart
          {totalItems > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {totalItems}
            </span>
          )}
        </button>
      </nav>

      {/* Page content */}
      {currentPage === 'books' ? (
        <BookList
          returnPage={savedPage}
          returnCategory={savedCategory}
          onViewCart={() => goToCart(savedPage, savedCategory)}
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
      <AppInner />
    </CartProvider>
  );
}

export default App;

