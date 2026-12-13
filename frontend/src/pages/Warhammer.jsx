
import BookGrid from '../components/BookGrid';

function Warhammer({ books, onSelectBook, onAddToCart }) {
  return (
    <main className="archive-page">
      <div className="archive-page-header">
        <div className="archive-divider" aria-hidden="true">
          <span>✦</span>
        </div>

        <p className="section-label">ARCHIVE II</p>

        <h1>Warhammer 40,000 Archive</h1>

        <p>
          Chronicles of the Imperium, the grim darkness of the far future,
          and the eternal struggle for humanity.
        </p>
      </div>

      <BookGrid
        books={books}
        universe="warhammer-40k"
        onSelectBook={onSelectBook}
        onAddToCart={onAddToCart}
      />
    </main>
  );
}

export default Warhammer;
