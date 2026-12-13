
import { Link, useSearchParams } from "react-router-dom";

function Search({ books, onSelectBook }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const normalizedQuery = query.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const searchableText = [
      book.title,
      book.author,
      book.description,
      book.category,
      book.universe,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return normalizedQuery &&
      searchableText.includes(normalizedQuery);
  });

  return (
    <main className="search-page">
      <section className="search-container">
        <p className="section-label">THE ARCHIVES</p>

        <h1>Search the Archives</h1>

        <p className="search-description">
          Seek out forgotten histories, legendary figures,
          and knowledge buried beneath the ages.
        </p>

        <div className="archive-search-box">
          <span className="search-symbol">⌕</span>

          <input
            type="text"
            placeholder="Search books, authors, or keywords..."
            value={query}
            onChange={(event) =>
              setSearchParams(
                event.target.value
                  ? { q: event.target.value }
                  : {}
              )
            }
            autoFocus
          />

          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setSearchParams({})}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="search-results-header">
          <h2>Search Results</h2>

          {normalizedQuery && (
            <span>
              {filteredBooks.length} result(s)
            </span>
          )}
        </div>

        {!normalizedQuery ? (
          <p className="search-placeholder">
            Enter a title, author, or keyword to explore the archives.
          </p>
        ) : filteredBooks.length === 0 ? (
          <div className="search-no-results">
            <span>✦</span>
            <h3>No records found</h3>
            <p>
              No books matched your search. Try another title,
              author, or keyword.
            </p>
          </div>
        ) : (
          <div className="search-results-grid">
            {filteredBooks.map((book) => (
              <article className="search-result-card" key={book.id}>
                <div className="search-result-cover">
                  {book.cover ? (
                    <img src={book.cover} alt={book.title} />
                  ) : (
                    <span>BOOK COVER</span>
                  )}
                </div>

                <div className="search-result-info">
                  <p className="search-result-universe">
                    {book.universe === "elder-scrolls"
                      ? "ARCHIVE I · THE ELDER SCROLLS"
                      : "ARCHIVE II · WARHAMMER 40K"}
                  </p>

                  <h3>{book.title}</h3>
                  <p className="search-result-author">
                    {book.author}
                  </p>

                  <strong>
                    ₱{book.price.toLocaleString("en-PH")}
                  </strong>

                  <button
                    type="button"
                    className="add-to-cart-button"
                    onClick={() => onSelectBook(book)}
                  >
                    View Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <Link to="/" className="search-back-home">
          ← Return to Home
        </Link>
      </section>
    </main>
  );
}

export default Search;
