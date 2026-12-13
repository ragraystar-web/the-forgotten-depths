
import { Link } from 'react-router-dom';
import cavernBg from '../assets/forgotten-cavern.png';

function Home() {
  return (
    <main>
      <section
        className="hero"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(5, 8, 10, 0.35),
              rgba(5, 8, 10, 0.55)
            ),
            url(${cavernBg})
          `
        }}
      >
        <p className="hero-label">AN ARCHIVE BEYOND TIME</p>

        <h1>The Forgotten Depths</h1>

        <p className="hero-description">
          Where forgotten knowledge is rediscovered.
          <br />
          Explore the books, legends, and secrets buried beneath the ages.
        </p>

        <Link to="/catalog" className="explore-button">
          Explore the Collection
        </Link>
      </section>
    </main>
  );
}

export default Home;
