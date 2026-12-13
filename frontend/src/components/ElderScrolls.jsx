
import BookGrid from '../components/BookGrid';

function ElderScrolls({ books, onSelectBook, onAddToCart }) {
  return (
    <main className="archive-page">
      <div className="archive-page-header">
        <div className="archive-divider" aria-hidden="true">
          <span>✦</span>
        </div>

        <p className="section-label">ARCHIVE I</p>

        <h1>The Elder Scrolls Archive</h1>

        <p>
          Chronicles, histories, and forgotten knowledge of Tamriel.
        </p>
      </div>

      <BookGrid
        books={books}
        universe="elder-scrolls"
        onSelectBook={onSelectBook}
        onAddToCart={onAddToCart}
      />
    </main>
  );
}

export default ElderScrolls;
