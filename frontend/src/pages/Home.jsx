
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import cavernBg from "../assets/forgotten-cavern.png";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();

    navigate(
      searchQuery.trim()
        ? `/search?q=${encodeURIComponent(searchQuery.trim())}`
        : "/search"
    );
  };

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
          `,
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

        <form className="home-search-form" onSubmit={handleSearch}>
          <span className="search-symbol">⌕</span>

          <input
            type="text"
            placeholder="Search books, authors, or titles..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Search books and authors"
          />

          <button type="submit" aria-label="Submit search">
            →
          </button>
        </form>
      </section>
    </main>
  );
}

export default Home;
