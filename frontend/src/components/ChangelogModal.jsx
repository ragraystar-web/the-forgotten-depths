
function ChangelogModal({ onClose }) {
  const updates = [
    {
      date: "December 13, 2026",
      title: "Consistent Currency Formatting",
      description:
        "Standardized Philippine peso displays across book catalogs, book details, and order history with two decimal places."
    },

    {
      date: "December 13, 2026",
      title: "Shopping Cart Interaction",
      description:
        "Added click-outside functionality to close the shopping cart drawer, with improved backdrop interaction."
    },

    {
      date: "December 13, 2026",
      title: "Archive Search",
      description:
        "Introduced a dedicated search page with book, author, and keyword search."
    },
    {
      date: "December 13, 2026",
      title: "Catalog Redesign",
      description:
        "Simplified book cards to display covers, titles, authors, prices, and View Details."
    },
    {
      date: "December 13, 2026",
      title: "Shopping Cart Improvements",
      description:
        "Added Empty Cart functionality and refined the shopping cart layout."
    },
    {
      date: "December 13, 2026",
      title: "Checkout Interface",
      description:
        "Improved the checkout presentation and book details experience."
    }
  ];

  return (
    <div className="changelog-overlay">
      <section
        className="changelog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="changelog-title"
      >
        <button
          className="changelog-close"
          onClick={onClose}
          aria-label="Close changelog"
        >
          ×
        </button>

        <p className="changelog-eyebrow">
          THE FORGOTTEN DEPTHS
        </p>

        <h2 id="changelog-title">
          The Archives Have Been Updated
        </h2>

        <p className="changelog-intro">
          New discoveries have been added to the archives.
          Here's what's changed since your last visit.
        </p>

        <div className="changelog-list">
          {updates.map((update, index) => (
            <article className="changelog-entry" key={index}>
              <span className="changelog-date">
                {update.date}
              </span>

              <h3>{update.title}</h3>

              <p>{update.description}</p>
            </article>
          ))}
        </div>

        <button
          className="changelog-continue"
          onClick={onClose}
        >
          Enter the Archives
        </button>

        <p className="changelog-footer">
          Every discovery begins with a forgotten story.
        </p>
      </section>
    </div>
  );
}

export default ChangelogModal;
