
function BookGrid({ books, universe, onSelectBook }) {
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

          <p className="book-price">
            ₱{book.price.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
            })}
          </p>

          <button
            type="button"
            className="add-to-cart-button"
            onClick={(event) => {
              event.stopPropagation();
              onSelectBook(book);
            }}
          >
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}

export default BookGrid;
