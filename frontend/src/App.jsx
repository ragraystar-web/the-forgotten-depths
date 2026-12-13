
import { useState, useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Search from "./pages/Search";
import ElderScrolls from './pages/ElderScrolls';
import Warhammer from './pages/Warhammer';
import OrderHistory from './pages/OrderHistory';
import ChangelogModal from "./components/ChangelogModal";


import './App.css';


function App() {
  const [books, setBooks] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [cartMessage, setCartMessage] = useState("");
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutCompleted, setCheckoutCompleted] = useState(false);
  const [completedOrderTotal, setCompletedOrderTotal] = useState(null);
  const checkoutLock = useRef(false);
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);
  
  useEffect(() => {
    fetch("/api/books")
    .then((response) => response.json())
    .then((data) => setBooks(data))
    .catch((error) => console.error("Error fetching books:", error));
  }, []);

  // Detect backend restarts and display the changelog
  useEffect(() => {
    let isMounted = true;

    const checkServerSession = async () => {
      try {
        const response = await fetch("/api/session");

        if (!response.ok) {
          throw new Error("Unable to check server session.");
        }

        const data = await response.json();
        const previousSession = localStorage.getItem(
          "forgottenDepthsServerSession"
        );

        if (!isMounted) return;

        if (previousSession !== data.sessionId) {
          localStorage.setItem(
            "forgottenDepthsServerSession",
            data.sessionId
          );

          setIsChangelogOpen(true);
        }
      } catch (error) {
        // The next check will retry if the backend is restarting.
        console.log("Waiting for backend session:", error.message);
      }
    };

  checkServerSession();

  const interval = setInterval(checkServerSession, 5000);

  return () => {
    isMounted = false;
    clearInterval(interval);
  };
}, []);

  const fetchOrders = async () => {
    setOrdersLoading(true);
    setOrdersError("");

    try {
      const response = await fetch("/api/orders");

      if (!response.ok) {
        throw new Error("Unable to retrieve order history.");
      }

      const data = await response.json();
      setOrders(data);
    } catch (error) {
      setOrdersError(error.message);
    } finally {
      setOrdersLoading(false);
    }
  };


  const addToCart = (bookToAdd) => {
    setCheckoutCompleted(false);
    setCheckoutMessage("");

   setCartItems((currentItems) => {
    const existingItem = currentItems.find(
      (item) => item.id === bookToAdd.id
    );

    if (existingItem) {
      if (existingItem.quantity >= bookToAdd.stock) {
        setCartMessage(`Maximum stock reached for "${bookToAdd.title}".`);

        return currentItems;
      }
      
      setCartMessage("");

      return currentItems.map((item) =>
        item.id === bookToAdd.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    if (bookToAdd.stock <= 0) {
      return currentItems;
    }
    
    return [...currentItems, { ...bookToAdd, quantity: 1 }];

  });

  };

  const updateQuantity = (bookId, change) => {
  const existingItem = cartItems.find(
    (item) => item.id === bookId
  );

  if (change > 0 && existingItem && existingItem.quantity >= existingItem.stock) {
    setCartMessage(
      `Maximum stock reached for "${existingItem.title}".`
    );
    return;
  }

  setCartMessage("");

  setCartItems((currentItems) =>
    currentItems
      .map((item) =>
        item.id === bookId
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
  };



const validateCheckout = async () => {

  if (checkoutLock.current) {
    return false;
  }

  if (checkoutCompleted) {
    setCheckoutMessage("This order has already been completed.");
    return false;
  }

  if (cartItems.length === 0) {
    setCheckoutMessage("Your cart is empty. Add books before proceeding.");
    return false;
  }

const invalidItem = cartItems.find(
  (item) => !books.some((book) => book.id === item.id)
);

if (invalidItem) {
  setCheckoutMessage(`Invalid book ID: ${invalidItem.id}`);
  return false;
}

const invalidQuantity = cartItems.find(
  (item) => !Number.isInteger(item.quantity) || item.quantity <= 0
);

if (invalidQuantity) {
  setCheckoutMessage(
    `Invalid quantity for "${invalidQuantity.title}".`
  );
  return false;
}

const insufficientStock = cartItems.find(
  (item) => item.quantity > item.stock
);

if (insufficientStock) {
  setCheckoutMessage(
    `Insufficient stock for "${insufficientStock.title}". Available: ${insufficientStock.stock}.`
  );
  return false;
}

const invalidPrice = cartItems.find((item) => {
  const catalogBook = books.find((book) => book.id === item.id);

  return item.price !== catalogBook.price;
});

if (invalidPrice) {
  setCheckoutMessage(
    `Invalid price for "${invalidPrice.title}".`
  );
  return false;
}

const expectedTotal = cartItems.reduce((total, item) => {
  const catalogBook = books.find((book) => book.id === item.id);

  return total + catalogBook.price * item.quantity;
}, 0);

if (cartTotal !== expectedTotal) {
  setCheckoutMessage("Order total does not match the expected total.");
  return false;
}

    try {

    checkoutLock.current = true;
    setCheckoutLoading(true);  

    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        items: cartItems.map((item) => ({
          id: item.id,
          quantity: item.quantity
        }))
      })
    });

    const data = await response.json();

    if (!response.ok) {
      setCheckoutMessage(data.error || "Checkout failed.");
      return false;
    }

    setCompletedOrderTotal(data.order.total);
    setCheckoutCompleted(true);

    setCartItems([]);

    fetch("/api/books")
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error("Error refreshing books:", error));

    setCheckoutMessage(
      `Order validated successfully! Total: ₱${data.order.total.toLocaleString("en-PH")}`
    );

return true;

  } catch (error) {
      setCheckoutMessage("Unable to connect to the server. Please try again.");
      return false;
    } finally {
      checkoutLock.current = false;
      setCheckoutLoading(false);
      }
};           



  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  
  return (
    <>
      {/* Shared Navigation */}
      <Navbar
        cartCount={cartItems.reduce(
          (total, item) => total + item.quantity,
          0
        )}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />

      {/* Site Changelog */}
      {isChangelogOpen && (
        <ChangelogModal
          onClose={() => setIsChangelogOpen(false)}
        />
      )}

      {/* Shopping Cart */}
      
      {/* Shopping Cart Drawer */}
      {/* Shopping Cart */}
      {isCartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setIsCartOpen(false)}
        >
        <div
          className="cart-panel"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="cart-header">
            <div>
              <p className="cart-eyebrow">THE ARCHIVES</p>
              <h2>Your Cart</h2>
            </div>

            <button
              className="cart-close-button"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close shopping cart"
            >
              ×
            </button>
          </div>

          {cartMessage && (
            <p className="cart-message">{cartMessage}</p>
          )}

          <div className="cart-items">
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <span>✦</span>
                <p>Your archive is currently empty.</p>
                <small>Discover a volume worth preserving.</small>
              </div>
            ) : (
              cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-info">
                    <h3>{item.title}</h3>
                    <p>{item.author}</p>
                    <span>
                      ₱{item.price.toLocaleString("en-PH")} each
                    </span>
                  </div>

                  <div className="cart-item-bottom">
                    <div className="quantity-controls">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease ${item.title} quantity`}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase ${item.title} quantity`}
                      >
                        +
                      </button>
                    </div>

                    <strong>
                      ₱{(item.price * item.quantity).toLocaleString("en-PH", {
                        minimumFractionDigits: 2,
                      })}
                    </strong>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="cart-footer">
            <div className="cart-total">
              <span>Order Total</span>
              <strong>
                ₱{cartTotal.toLocaleString("en-PH", {
                  minimumFractionDigits: 2,
                })}
              </strong>
            </div>

            <button
              className="cart-clear-button"
              disabled={cartItems.length === 0}
              onClick={() => {
                const confirmed = window.confirm(
                  "Are you sure you want to remove all items from your cart?"
                );

              if (confirmed) {
                setCartItems([]);
              }
              }}
            >
              Empty Cart
            </button>


            <button
              className="checkout-button"
              disabled={cartItems.length === 0}
              onClick={() => {
                setIsCheckoutOpen(true);
                setIsCartOpen(false);
              }}
            >
              Proceed to Checkout
            </button>

            <p className="cart-footer-note">
              Every volume holds a story worth remembering.
            </p>
          </div>
        </div>
        </div>
      )}
      


      {/* Checkout */}
      
      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="checkout-panel">
          <section
            className="checkout-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            <div className="checkout-header">
              <div className="archive-divider" aria-hidden="true">
                <span>✦</span>
              </div>

              <p className="section-label">THE ARCHIVES ARE OPEN</p>
              <h2 id="checkout-title">The Archive Checkout</h2>
              <p>Review your selected volumes before confirming your order.</p>
            </div>

            <div className="checkout-items">
              {cartItems.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <div className="checkout-item-info">
                    <h3>{item.title}</h3>
                    <p>{item.author}</p>
                    <span>
                      Quantity: {item.quantity} × ₱
                      {item.price.toLocaleString("en-PH")}
                    </span>
                  </div>

                  <strong>
                    ₱
                    {(item.price * item.quantity).toLocaleString("en-PH", {
                      minimumFractionDigits: 2,
                    })}
                  </strong>
                </div>
              ))}
            </div>

            <div className="checkout-summary">
              <span>Order Total</span>
              <strong>
                ₱
                {(checkoutCompleted
                  ? completedOrderTotal
                  : cartTotal
                ).toLocaleString("en-PH", {
                  minimumFractionDigits: 2,
                })}
              </strong>
            </div>

            {checkoutMessage && (
              <p className="checkout-message">{checkoutMessage}</p>
            )}

            <div className="checkout-actions">
              <button
                className="validate-order-button"
                onClick={validateCheckout}
                disabled={checkoutLoading || checkoutCompleted}
              >
                {checkoutLoading
                  ? "Processing Order..."
                  : checkoutCompleted
                    ? "Order Completed"
                    : "Validate Order"}
              </button>

              <button
                className="back-to-store-button"
                onClick={() => setIsCheckoutOpen(false)}
              >
                Back to Store
              </button>
            </div>

            <p className="checkout-footer">
              Your transaction will be recorded in the Order Archives.
            </p>
          </section>
        </div>
      )}


      {/* Application Pages */}
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/catalog" element={<Catalog />} />

        <Route
          path="/search"
           element={
          <Search
            books={books}
            onSelectBook={setSelectedBook}
          />
            }
        />

        <Route
          path="/elder-scrolls"
          element={
            <ElderScrolls
              books={books}
              onSelectBook={setSelectedBook}
              onAddToCart={addToCart}
            />
          }
        />

        <Route
          path="/warhammer"
          element={
            <Warhammer
              books={books}
              onSelectBook={setSelectedBook}
              onAddToCart={addToCart}
            />
          }
        />

        <Route
          path="/orders"
          element={
            <OrderHistory
              orders={orders}
              ordersLoading={ordersLoading}
              ordersError={ordersError}
              selectedOrder={selectedOrder}
              setSelectedOrder={setSelectedOrder}
              fetchOrders={fetchOrders}
            />
          }
        />
      </Routes>

      {/* Book Details Modal */}
      {selectedBook && (
        <div
          className="book-details-overlay"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="book-details-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-details-button"
              onClick={() => setSelectedBook(null)}
            >
              ✕
            </button>

            <div className="book-details-content">
              {selectedBook.cover && (
                <img
                  className="book-details-cover"
                  src={selectedBook.cover}
                  alt={selectedBook.title}
                />
              )}

              <div className="book-details-info">
                <h2>{selectedBook.title}</h2>
                <p>{selectedBook.author}</p>
                <p>Category: {selectedBook.category}</p>
                <p>{selectedBook.description}</p>
                <p>
                  ₱{selectedBook.price.toLocaleString('en-PH', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
                  })}
                </p>
                <p>Stock Available: {selectedBook.stock}</p>

                <p
                  className={`stock-status ${
                    selectedBook.stock === 0
                      ? "out-of-stock"
                      : selectedBook.stock <= 3
                        ? "low-stock"
                        : "in-stock"
                  }`}
                >
                  {selectedBook.stock === 0
                    ? "Out of Stock"
                    : selectedBook.stock <= 3
                      ? "Low Stock"
                      : "In Stock"}
                </p>

                <button
                  disabled={selectedBook.stock === 0}
                  onClick={() => addToCart(selectedBook)}
                >
                  {selectedBook.stock === 0
                    ? "Out of Stock"
                    : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );


}

export default App