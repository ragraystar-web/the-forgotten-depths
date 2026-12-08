
const fs = require("fs");
const path = require("path");

const INVENTORY_FILE = path.join(__dirname, "data", "inventory.json");

// Save the current inventory to a JSON file
function saveInventory(books) {
    const inventory = {};

    for (const book of books) {
        inventory[book.id] = book.stock;
    }

    fs.mkdirSync(path.dirname(INVENTORY_FILE), { recursive: true });

    fs.writeFileSync(
        INVENTORY_FILE,
        JSON.stringify(inventory, null, 4),
        "utf8"
    );
}

// Load saved inventory when the backend starts
function loadInventory(books) {
    if (!fs.existsSync(INVENTORY_FILE)) {
        saveInventory(books);
        return;
    }

    const data = fs.readFileSync(INVENTORY_FILE, "utf8");
    const inventory = JSON.parse(data);

    for (const book of books) {
        if (Number.isInteger(inventory[book.id]) && inventory[book.id] >= 0) {
            book.stock = inventory[book.id];
        } else {
            inventory[book.id] = book.stock;
        }
    }

    fs.writeFileSync(
        INVENTORY_FILE,
        JSON.stringify(inventory, null, 4),
        "utf8"
    );
}

module.exports = {
    loadInventory,
    saveInventory
};
