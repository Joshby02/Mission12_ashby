import { useCart } from '../context/CartContext';

interface CartPageProps {
  onContinueShopping: () => void;
}

export default function CartPage({ onContinueShopping }: CartPageProps) {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="card shadow-sm p-5">
          <div className="display-1 mb-3">🛒</div>
          <h3 className="text-muted mb-4">Your cart is empty</h3>
          <button className="btn btn-primary btn-lg mx-auto" style={{ width: 'fit-content' }} onClick={onContinueShopping}>
            Browse Books
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Header row */}
      <div className="row align-items-center mb-4">
        <div className="col">
          <h2 className="mb-0">🛒 Shopping Cart</h2>
        </div>
        <div className="col-auto">
          {/* Bootstrap: btn-group for grouped actions — NEW Bootstrap feature #1 */}
          <div className="btn-group" role="group" aria-label="Cart actions">
            <button className="btn btn-outline-secondary" onClick={onContinueShopping}>
              ← Continue Shopping
            </button>
            <button className="btn btn-outline-danger" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Cart items table */}
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-dark">
                    <tr>
                      <th>Book</th>
                      <th className="text-center">Qty</th>
                      <th className="text-end">Unit Price</th>
                      <th className="text-end">Subtotal</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => (
                      <tr key={item.book.bookId}>
                        <td>
                          <div className="fw-semibold">{item.book.title}</div>
                          <div className="text-muted small">{item.book.author}</div>
                          {/* Bootstrap badge for category */}
                          <span className="badge bg-secondary mt-1">{item.book.category}</span>
                        </td>
                        <td className="text-center" style={{ minWidth: '120px' }}>
                          <div className="input-group input-group-sm justify-content-center">
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => updateQuantity(item.book.bookId, item.quantity - 1)}
                            >
                              −
                            </button>
                            <input
                              type="number"
                              className="form-control text-center"
                              style={{ width: '50px' }}
                              value={item.quantity}
                              min={1}
                              onChange={(e) =>
                                updateQuantity(item.book.bookId, parseInt(e.target.value) || 1)
                              }
                            />
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => updateQuantity(item.book.bookId, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="text-end">${item.book.price.toFixed(2)}</td>
                        <td className="text-end fw-semibold">
                          ${(item.book.price * item.quantity).toFixed(2)}
                        </td>
                        <td className="text-end">
                          <button
                            className="btn btn-sm btn-outline-danger"
                            title="Remove"
                            onClick={() => removeFromCart(item.book.bookId)}
                          >
                            ✕
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="col-lg-4">
          {/* Bootstrap: sticky-top on the summary card — NEW Bootstrap feature #2 */}
          <div className="card shadow-sm sticky-top" style={{ top: '1rem' }}>
            <div className="card-header bg-dark text-white">
              <h5 className="mb-0">Order Summary</h5>
            </div>
            <div className="card-body">
              <ul className="list-group list-group-flush mb-3">
                {cartItems.map((item) => (
                  <li
                    key={item.book.bookId}
                    className="list-group-item d-flex justify-content-between px-0"
                  >
                    <span className="text-truncate me-2" style={{ maxWidth: '65%' }}>
                      {item.book.title}{' '}
                      <span className="text-muted">× {item.quantity}</span>
                    </span>
                    <span className="fw-semibold">
                      ${(item.book.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <hr />
              <div className="d-flex justify-content-between fs-5 fw-bold">
                <span>Total</span>
                <span className="text-success">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="btn btn-success w-100 mt-3" disabled>
                Checkout (coming soon)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
