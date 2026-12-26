
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware: allows Express to read JSON request bodies
app.use(express.json());

// In-memory product storage
let products = [];
let nextId = 1;

// 1. CREATE A PRODUCT
app.post("/api/products", (req, res) => {
    const { name, price, description = "" } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof price !== "number" ||
        !Number.isFinite(price) ||
        price < 0 ||
        typeof description !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Valid name and non-negative price are required."
        });
    }

    const newProduct = {
        id: nextId++,
        name: name.trim(),
        price,
        description: description.trim()
    };

    products.push(newProduct);

    res.status(201).json({
        success: true,
        message: "Product created successfully",
        product: newProduct
    });
});

// 2. GET ALL PRODUCTS
app.get("/api/products", (req, res) => {
    res.status(200).json({
        success: true,
        count: products.length,
        products: products
    });
});

// 3. GET A PRODUCT BY ID
app.get("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    res.status(200).json({
        success: true,
        product: product
    });
});

// 4. UPDATE A PRODUCT
app.put("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (
        (name !== undefined &&
            (typeof name !== "string" || !name.trim())) ||
        (price !== undefined &&
            (typeof price !== "number" ||
             !Number.isFinite(price) || price < 0)) ||
        (description !== undefined &&
            typeof description !== "string")
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid product information"
        });
    }

    if (name !== undefined) product.name = name.trim();
    if (price !== undefined) product.price = price;
    if (description !== undefined) {
        product.description = description.trim();
    }

    res.status(200).json({
        success: true,
        message: "Product updated successfully",
        product: product
    });
});

// 5. DELETE A PRODUCT
app.delete("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }

    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(index, 1)[0];

    res.status(200).json({
        success: true,
        message: "Product deleted successfully",
        product: deletedProduct
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
