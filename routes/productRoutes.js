// const express = require("express");
// const router = express.Router();

// const {
//     createProduct,
//     getAllProducts,
//     getProductById,
//     updateProduct,
//     deleteProduct,
//     searchProduct,
//     getByCategory
// } = require("../controllers/productController");

// // Add Product
// router.post("/products", createProduct);

// // Get All Products
// router.get("/products", getAllProducts);

// // Get Product by ID
// router.get("/products/:id", getProductById);

// // Update Product
// router.put("/products/:id", updateProduct);

// // Delete Product
// router.delete("/products/:id", deleteProduct);

// // Search Product by Name
// router.get("/products/search", searchProduct);

// // Filter by Category
// router.get("/products/category", getByCategory);

// module.exports = router;

const express = require("express");
const router = express.Router();

const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProduct,
    getByCategory
} = require("../controllers/productController");

// Add Product
router.post("/products", createProduct);

// Get All Products
router.get("/products", getAllProducts);

// Search Product by Name
router.get("/products/search", searchProduct);

// Filter by Category
router.get("/products/category", getByCategory);

// Get Product by ID
router.get("/products/:id", getProductById);

// Update Product
router.put("/products/:id", updateProduct);

// Delete Product
router.delete("/products/:id", deleteProduct);

module.exports = router;