const books = [
    {
        id: "TES-001",
        title: "The Chronicles of the Forgotten",
        author: "The Archivist",
        cover: "/book-covers/the-lost-ruins.png",
        universe: "elder-scrolls",
        category: "Lore",
        price: 350,
        stock: 10,
        description: "A forgotten volume recovered from the depths of an ancient archive."
    },
    {
        id: "TES-002",
        title: "Echoes Beneath Tamriel",
        author: "The Scribe of the Deep",
        cover: "/book-covers/echoes-beneath-tamriel.png",
        universe: "elder-scrolls",
        category: "History",
        price: 450,
        stock: 10,
        description: "Fragments of history and forgotten stories from across Tamriel."
    },

    {
        id: "TES-003",
        title: "The Last Songs of the Dragon Cult",
        author: "The Nordic Chronicler",
        cover: "/book-covers/the-last-songs-of-the-dragon-cult.png",
        universe: "elder-scrolls",
        category: "History",
        price: 450,
        stock: 10,
        description: "An account of the Dragon Cult, its priesthood, and the ancient traditions that shaped Skyrim."
    },
    {
        id: "TES-004",
        title: "The Brass Secrets of the Dwemer",
        author: "The Discerning Antiquarian",
        cover: "/book-covers/the-brass-secrets-of-the-dwemer.png",
        universe: "elder-scrolls",
        category: "Lore",
        price: 550,
        stock: 10,
        description: "Explore the lost civilization of the Dwemer, their tonal architecture, and mysterious machines."
    },
    {
        id: "TES-005",
        title: "The Oblivion Compendium",
        author: "The Imperial Scholar",
        cover: "/book-covers/the-oblivion-compendium.png",
        universe: "elder-scrolls",
        category: "Reference",
        price: 500,
        stock: 10,
        description: "A study of the Daedric Princes, their realms of Oblivion, and the dangers of forbidden knowledge."
    },
    {
        id: "WH-001",
        title: "The Imperium: A Chronicle of Mankind",
        author: "The Imperial Archivist",
        cover: "/book-covers/the-imperium-chronicle.png",
        universe: "warhammer-40k",
        category: "Lore",
        price: 550,
        stock: 10,
        description: "A chronicle of mankind, its empire, and its endless struggle for survival."
    },
    {
        id: "WH-002",
        title: "Echoes of Betrayal",
        author: "The Remembrancer",
        cover: "/book-covers/Echoes of Betrayal_ War-Torn Imperium-1.png",
        universe: "warhammer-40k",
        category: "History",
        price: 650,
        stock: 10,
        description: "A historical account of the Horus Heresy, the betrayal that plunged the Imperium into an age of endless war."
    },
    {
        id: "WH-003",
        title: "The Omnissiah's Testament",
        author: "The Magos Archivist",
        cover: "/book-covers/Omnissiahs Testament_ Magos Archivist-2.png",
        universe: "warhammer-40k",
        category: "Technology",
        price: 550,
        stock: 10,
        description: "An examination of the Adeptus Mechanicus, the Machine God, sacred technology, and the pursuit of lost knowledge."
    },
    {
        id: "WH-004",
        title: "Inquisitorial Archives: Heresy and Purity",
        author: "Inquisitor-Lord Varn",
        cover: "/book-covers/Inquisitorial Archives_ Varns Gothic Library-3.png",
        universe: "warhammer-40k",
        category: "Reference",
        price: 500,
        stock: 10,
        description: "A classified collection of investigations, forbidden knowledge, heretical movements, and the Emperor's judgment."
    },
    {
        id: "WH-005",
        title: "Angels of Death: The Astartes Codex",
        author: "The Imperial Strategist",
        cover: "/book-covers/Angels of Death_ Astartes Codex-4.png",
        universe: "warhammer-40k",
        category: "Military Lore",
        price: 600,
        stock: 10,
        description: "A study of the Space Marine Chapters, their gene-seed, traditions, doctrines, and role as the Emperor's finest warriors."
    }
];

module.exports = books;