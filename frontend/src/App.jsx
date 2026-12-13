
import { useState, useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ElderScrolls from './pages/ElderScrolls';
import Warhammer from './pages/Warhammer';
import OrderHistory from './pages/OrderHistory';

import logo from './assets/forgotten-depths-logo.webp';
import cavernBg from './assets/forgotten-cavern.png';

import './App.css';


function App() {
  const [books, setBooks] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [cartMessage, setCartMessage] = useState("");
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutCompleted, setCheckoutCompleted] = useState(false);
  const [completedOrderTotal, setCompletedOrderTotal] = useState(null);
  const checkoutLock = useRef(false);
  
  useEffect(() => {
    fetch("/api/books")
    .then((response) => response.json())
    .then((data) => setBooks(data))
    .catch((error) => console.error("Error fetching books:", error));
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

    {isOrderHistoryOpen && (
      <section className="order-history">
        <div className="order-history-header">
          <div className="order-history-title">
            <h2>THE ORDER ARCHIVES</h2>
            <p>A record of every transaction preserved in the archives.</p>
          </div>

          <button onClick={() => setIsOrderHistoryOpen(false)}>
          ⌂ Home
          </button>
        </div>

        {ordersLoading && <p>Loading order history...</p>}

        {ordersError && <p className="error-message">{ordersError}</p>}

        {!ordersLoading && !ordersError && orders.length === 0 && (
          <p>No orders have been recorded yet.</p>
        )}

{!ordersLoading && !ordersError && orders.length > 0 && (
  <div className="order-list">
    {orders.map((order) => (
      <div className="order-card" key={order.orderId}>
        <h3>{order.orderId}</h3>

        <p>
          Date: {new Date(order.date).toLocaleString('en-PH')}
        </p>

        <p>
          Total: ₱{order.total.toLocaleString('en-PH', {
            minimumFractionDigits: 2
          })}
        </p>

        <button onClick={() => setSelectedOrder(order)}>
          View Details
        </button>
      </div>
    ))}
  </div>
)}

{selectedOrder && (
  <div className="order-details">
    <h3>Order Details</h3>

    <p>Order ID: {selectedOrder.orderId}</p>

    <h4>Purchased Books</h4>

    {selectedOrder.items.map((item) => (
      <div className="order-detail-item" key={item.id}>
        <p><strong>{item.title}</strong></p>
        <p>Quantity: {item.quantity}</p>
        <p>
          Unit Price: ₱{item.unitPrice.toLocaleString('en-PH')}
        </p>
        <p>
          Subtotal: ₱{item.subtotal.toLocaleString('en-PH')}
        </p>
      </div>
    ))}

    <h3>
      Total: ₱{selectedOrder.total.toLocaleString('en-PH')}
    </h3>

    <button onClick={() => setSelectedOrder(null)}>
      Close Details
    </button>
  </div>
)}

        </section>
      )}
      {!isOrderHistoryOpen && (

        <>

      <header className="site-header">
        <div className="brand">
          <img src={logo} alt="The Forgotten Depths Bookstore" />
        </div>

        <nav className="navigation">
          <a href="#">Home</a>
          <a href="#catalog">Catalog</a>
          <a href="#elder-scrolls">Elder Scrolls</a>
          <a href="#warhammer">Warhammer 40K</a>
          <button
            onClick={() => {
              setIsOrderHistoryOpen(true);
              setSelectedOrder(null);
            fetchOrders();
            }}
          >
            Order History
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="cart-button"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})
          </button>
        </div>
      </header>

      {isCartOpen && (
        <div className="cart-panel">
        <h2>Your Cart</h2>
        {cartMessage && <p className="cart-message">{cartMessage}</p>}

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
        cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <h3>{item.title}</h3>
          <div className="quantity-controls">
              <button onClick={() => updateQuantity(item.id, -1)}>
              −
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => updateQuantity(item.id, 1)}>
              +
              </button>
          </div>
          <p>Price: ₱{item.price.toLocaleString('en-PH')}</p>
          <p>
            Subtotal: ₱{(item.price * item.quantity).toLocaleString('en-PH')}
          </p>
          </div>
              ))
            )}
            <p className="cart-total">
            Total: ₱{cartTotal.toLocaleString('en-PH')}
            </p>
            <button className="checkout-button" disabled={cartItems.length === 0} onClick={() => 
              {setIsCheckoutOpen(true);
              setIsCartOpen(false);
              }}>
              Proceed to Checkout
            </button>
          </div>
      )}

      {isCheckoutOpen && (
        <div className="checkout-panel">
          <h2>Checkout</h2>
          <p>Review your order before proceeding.</p>
            <div className="checkout-items">
              {cartItems.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <h3>{item.title}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <p>
                  Unit Price: ₱{item.price.toLocaleString('en-PH')}</p>
                  <p>
                  Subtotal: ₱{(item.price * item.quantity).toLocaleString('en-PH')}</p>
        </div>
      ))}

    </div>

    <p>
      Order Total: ₱{(checkoutCompleted ? completedOrderTotal : cartTotal).toLocaleString('en-PH')}
    </p>
    
   

    <button
      onClick={validateCheckout}
      disabled={checkoutLoading || checkoutCompleted}
    >
      {checkoutLoading
        ? "Processing Order..."
        : checkoutCompleted
        ? "Order Completed"
        : "Validate Order"}
    </button>
    
    {checkoutMessage && (
      <p className="checkout-message">{checkoutMessage}</p>
      )}
      
      <button onClick={() => setIsCheckoutOpen(false)}>
        Back to Store
      </button>

  </div>

)}

      <main>
        <section 
          className="hero"
          style={{
            backgroundImage: `
              linear-gradient(
                rgba(5, 8, 10, 0.35),
                rgba(5, 8, 10, 0.55)
                ),
                url(${cavernBg})`
          }}>
          <p className="hero-label">AN ARCHIVE BEYOND TIME</p>

          <h1>The Forgotten Depths</h1>

          <p className="hero-description">
            Where forgotten knowledge is rediscovered.
            <br />
            Explore the books, legends, and secrets buried beneath the ages.
          </p>

          <a href="#catalog" className="explore-button">
            Explore the Collection
          </a>
        </section>

        
<section id="catalog" className="catalog-intro">
  <div className="catalog-panel">
  <div className="archive-divider" aria-hidden="true">
  <span>✦</span>
  </div>
  <p className="section-label">THE ARCHIVES ARE OPEN</p>
  <h2>Discover the Collection</h2>
  <p>
    Knowledge from worlds long forgotten, waiting to be rediscovered.
  </p>

  <div className="collection-grid">
    <a href="#elder-scrolls" className="collection-card">
      <span className="collection-number">ARCHIVE I</span>
      <h3>The Elder Scrolls</h3>
      <p>
        Chronicles, legends, magic, and the forgotten history of Tamriel.
      </p>
      <span className="collection-link">ENTER ARCHIVE →</span>
    </a>

    <a href="#warhammer" className="collection-card">
      <span className="collection-number">ARCHIVE II</span>
      <h3>Warhammer 40,000</h3>
      <p>
        The grim darkness of the far future, preserved in the written word.
      </p>
      <span className="collection-link">ENTER ARCHIVE →</span>
    </a>
  </div>
  </div>

  <div className="archive-divider" aria-hidden="true">
  <span>✦</span>
  </div>
  <h2 id="elder-scrolls">The Elder Scrolls Archive</h2>
  <p>Chronicles, histories, and forgotten knowledge of Tamriel.</p>

  <div className="book-grid">
    
  {books
    .filter((book) => book.universe === "elder-scrolls")
    .map((book) => (
      <div className="book-card" key={book.id} onClick={() => setSelectedBook(book)}>
        <div className="book-cover">
          {book.cover ? (
            <img src={book.cover} alt={book.title} />
            ) : (
            <span>BOOK COVER</span>
          )}
        </div>

        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <p>{book.description}</p>
        <p>₱{book.price.toLocaleString('en-PH')}</p>

        <button
          type="button" className="add-to-cart-button" disabled={book.stock === 0}
          onClick={() => addToCart(book)}
        >
        
        {book.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>

      </div>

    ))}

  </div>

  <div className="archive-divider" aria-hidden="true">
  <span>✦</span>
  </div>  
  <h2 id="warhammer">Warhammer 40,000 Archive</h2>
  <p>The grim darkness of the far future, chronicled across the Imperium and beyond.</p>

  <div className="book-grid">
  {books
    .filter((book) => book.universe === "warhammer-40k")
    .map((book) => (
      <div className="book-card" key={book.id} onClick={() => setSelectedBook(book)}>
        <div className="book-cover">
          {book.cover ? (
            <img src={book.cover} alt={book.title} />
            ) : (
            <span>BOOK COVER</span>
          )}
        </div>

        <h3>{book.title}</h3>
        <p>{book.author}</p>
        <p>{book.description}</p>
        <p>₱{book.price.toLocaleString('en-PH')}</p>

        <button
          type="button" className="add-to-cart-button" disabled={book.stock === 0}
          onClick={() => addToCart(book)}
        >
        
        {book.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>

      </div>

    ))}

  </div>

</section>

      </main>

      {selectedBook && (
        <div className="book-details-overlay" onClick={() => setSelectedBook(null)}>
          <div className="book-details-panel" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-details-button"
              onClick={() => setSelectedBook(null)}
            >
              ✕
            </button>

            <div className="book-details-content">
              {selectedBook.cover && ( <img className="book-details-cover" src={selectedBook.cover} alt={selectedBook.title} />
              )}
            <div className="book-details-info">
              <h2>{selectedBook.title}</h2>
              <p>{selectedBook.author}</p>
              <p>Category: {selectedBook.category}</p>
              <p>{selectedBook.description}</p>
              <p>₱{selectedBook.price.toLocaleString('en-PH')}</p>
              <p>Stock Available: {selectedBook.stock}</p>
              <p
                className={`stock-status ${
                  selectedBook.stock === 0
                  ? "out-of-stock": selectedBook.stock <= 3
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
                {selectedBook.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>

              </div>
            </div>
          </div>
        </div>
      )}
      </>
    )}
  </>
  );
}

export default App