
import { Link } from 'react-router-dom';

function Catalog() {
  return (
    <main className="catalog-intro">
      <section className="catalog-panel">
        <p className="section-label">THE ARCHIVES ARE OPEN</p>

        <h1>Discover the Collection</h1>

        <p>
          Explore forgotten histories, ancient civilizations,
          legendary figures, and the grim darkness of the far future.
        </p>

        <div className="collection-grid">
          <Link to="/elder-scrolls" className="collection-card">
            <p>ARCHIVE I</p>
            <h2>The Elder Scrolls</h2>
            <span>
              Chronicles, legends, magic, and forgotten history of Tamriel.
            </span>
            <span className="collection-link">Explore Archive →</span>
          </Link>

          <Link to="/warhammer" className="collection-card">
            <p>ARCHIVE II</p>
            <h2>Warhammer 40,000</h2>
            <span>
              Discover the grim darkness of the far future.
            </span>
            <span className="collection-link">Explore Archive →</span>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Catalog;
