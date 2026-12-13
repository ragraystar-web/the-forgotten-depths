
function BookGrid({ books, universe, onSelectBook, onAddToCart }) {
  const filteredBooks = books.filter(
    (book) => book.universe === universe
  );

  return (
    <div className="book-grid">
      {filteredBooks.map((book) => (
        <div
          className="book-card"
          key={book.id}
          onClick={() => onSelectBook(book)}
        >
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
            type="button"
            className="add-to-cart-button"
            disabled={book.stock === 0}
            onClick={() => onAddToCart(book)}
          >
            {book.stock === 0 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookGrid;
