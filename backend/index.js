
const express = require("express");
const path = require("path");
const books = require("./books");
const { calculateSubtotal } = require("./cobolCalculator");
const { getOrders, saveOrder } = require("./orderStorage");
const { loadInventory, saveInventory } = require("./inventoryStorage");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 3000;

// Unique identifier generated every time the backend starts
const serverSessionId = randomUUID();

// Restore saved inventory when the backend starts
loadInventory(books);

function generateOrderId() {
    const date = new Date();
    const datePart = date.toISOString().slice(0, 10).replace(/-/g, "");

    const existingOrders = getOrders();

    const todaysOrders = existingOrders.filter((order) =>
        order.orderId.startsWith(`FD-${datePart}-`)
    );

    const nextSequence = todaysOrders.length + 1;
    const sequencePart = String(nextSequence).padStart(4, "0");

    return `FD-${datePart}-${sequencePart}`;
}

app.use(express.json());

app.use(
    "/book-covers",
    express.static(path.join(__dirname, "../frontend/src/assets/book-covers"))
);

app.get("/", (req, res) => {
    res.send("The Forgotten Depths API is running!");
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "online",
        project: "The Forgotten Depths",
        message: "API is healthy!"
    });
});

// Frontend uses this endpoint to detect backend restarts
app.get("/api/session", (req, res) => {
    res.json({
        sessionId: serverSessionId,
        startedAt: new Date().toISOString()
    });
});

app.get("/api/books", (req, res) => {
    res.json(books);
});

app.get("/api/orders", (req, res) => {
    try {
        const orders = getOrders();

        res.json(orders);
    } catch (error) {
        console.error("Failed to retrieve orders:", error.message);

        res.status(500).json({
            error: "Unable to retrieve order history."
        });
    }
});

app.post("/api/checkout", async (req, res) => {

    if (!req.body.items || !Array.isArray(req.body.items) || req.body.items.length === 0) {
        return res.status(400).json({
            error: "Checkout must contain at least one item."
        });
    }

    let total = 0;
    const orderItems = [];
    const requestedQuantities = {};

    for (const item of req.body.items) {
        if (!item || typeof item !== "object" || Array.isArray(item)) {
            return res.status(400).json({
                error: "Each cart item must be a valid object."
            });
        }

        if (typeof item.id !== "string" || item.id.trim() === "") {
            return res.status(400).json({
                error: "Each cart item must have a valid book ID."
            });
        }
        
        const book = books.find((book) => book.id === item.id);

            if (!book) {
                return res.status(400).json({
                    error: `Book with ID ${item.id} does not exist.`
                });
            }

        if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
            return res.status(400).json({
                error: "Quantity must be a positive whole number."
            });
        }

        requestedQuantities[item.id] =
            (requestedQuantities[item.id] || 0) + item.quantity;

        if (requestedQuantities[item.id] > book.stock) {
            return res.status(400).json({
                error: `Insufficient stock for ${book.title}. Available stock: ${book.stock}.`
            });
        }

        const subtotal = await calculateSubtotal(book.price, item.quantity);
        total += subtotal;

        orderItems.push({
            id: book.id,
            title: book.title,
            quantity: item.quantity,
            unitPrice: book.price,
            subtotal: subtotal
        });


}

const order = {
    orderId: generateOrderId(),
    date: new Date().toISOString(),
    items: orderItems,
    total: total
};

try {
    saveOrder(order);
} catch (error) {
    console.error("Failed to save order:", error.message);

    return res.status(500).json({
        error: "Checkout could not be completed because the order could not be recorded."
    });
}

// Deduct inventory only after the order is successfully saved
for (const id in requestedQuantities) {
    const book = books.find((book) => book.id === id);

    book.stock -= requestedQuantities[id];
}

// Persist updated inventory
saveInventory(books);

console.log("Checkout request received:", req.body);

res.json({
    message: "Checkout validated successfully!",
    order: order
});

}); // End of /api/checkout route

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
