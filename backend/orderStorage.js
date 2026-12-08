
const fs = require("fs");
const path = require("path");

const ORDERS_FILE = path.join(__dirname, "data", "orders.json");

// Create the storage directory and file if they do not exist
if (!fs.existsSync(path.dirname(ORDERS_FILE))) {
    fs.mkdirSync(path.dirname(ORDERS_FILE), { recursive: true });
}

if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, "[]", "utf8");
}

// Read all saved orders
function getOrders() {
    try {
        const data = fs.readFileSync(ORDERS_FILE, "utf8");
        const orders = JSON.parse(data);

        if (!Array.isArray(orders)) {
            throw new Error("Order data must be a JSON array.");
        }

        return orders;
    } catch (error) {
        throw new Error(`Failed to read orders: ${error.message}`);
    }
}

// Save a new order without removing previous records
function saveOrder(order) {
    const orders = getOrders();

    orders.push(order);

    fs.writeFileSync(
        ORDERS_FILE,
        JSON.stringify(orders, null, 4),
        "utf8"
    );

    return order;
}

module.exports = {
    getOrders,
    saveOrder
};
