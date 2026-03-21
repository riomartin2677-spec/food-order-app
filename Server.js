const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let orders = [];

// Get all orders
app.get("/orders", (req, res) => {
    res.json(orders);
});

// Add order
app.post("/order", (req, res) => {
    const order = req.body;
    orders.push(order);

    console.log("New Order:", order);

    res.json({ message: "Order received!" });
});

app.listen(3000, () => {
    console.log("✅ Server running on http://localhost:3000");
});