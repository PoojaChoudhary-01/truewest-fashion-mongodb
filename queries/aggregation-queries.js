const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function runAggregationQueries() {
    try {
        await client.connect();

        const db = client.db("truewest_fashion");

        const products = db.collection("products");
        const orders = db.collection("orders");
        const reviews = db.collection("reviews");

        // =====================================
        // QUERY 1: Total number of products
        // =====================================

        console.log("\n--- TOTAL PRODUCTS ---");

        const totalProducts = await products.countDocuments();

        console.log("Total Products:", totalProducts);


        // =====================================
        // QUERY 2: Average product price
        // =====================================

        console.log("\n--- AVERAGE PRODUCT PRICE ---");

        const averagePrice = await products.aggregate([
            {
                $group: {
                    _id: null,
                    averagePrice: { $avg: "$price" }
                }
            }
        ]).toArray();

        console.log(averagePrice);


        // =====================================
        // QUERY 3: Products grouped by category
        // =====================================

        console.log("\n--- PRODUCTS BY CATEGORY ---");

        const productsByCategory = await products.aggregate([
            {
                $group: {
                    _id: "$categoryId",
                    productCount: { $sum: 1 }
                }
            }
        ]).toArray();

        console.log(productsByCategory);


        // =====================================
        // QUERY 4: Total sales
        // =====================================

        console.log("\n--- TOTAL SALES ---");

        const totalSales = await orders.aggregate([
            {
                $group: {
                    _id: null,
                    totalSales: { $sum: "$totalAmount" }
                }
            }
        ]).toArray();

        console.log(totalSales);


        // =====================================
        // QUERY 5: Orders by status
        // =====================================

        console.log("\n--- ORDERS BY STATUS ---");

        const ordersByStatus = await orders.aggregate([
            {
                $group: {
                    _id: "$orderStatus",
                    orderCount: { $sum: 1 }
                }
            }
        ]).toArray();

        console.log(ordersByStatus);


        // =====================================
        // QUERY 6: Average product rating
        // =====================================

        console.log("\n--- AVERAGE PRODUCT RATING ---");

        const averageRating = await reviews.aggregate([
            {
                $group: {
                    _id: "$productId",
                    averageRating: { $avg: "$rating" },
                    reviewCount: { $sum: 1 }
                }
            }
        ]).toArray();

        console.log(averageRating);


        // =====================================
        // QUERY 7: Join products with categories
        // =====================================

        console.log("\n--- PRODUCTS WITH CATEGORY NAMES ---");

        const productsWithCategories = await products.aggregate([
            {
                $lookup: {
                    from: "categories",
                    localField: "categoryId",
                    foreignField: "_id",
                    as: "category"
                }
            },
            {
                $unwind: "$category"
            },
            {
                $project: {
                    _id: 0,
                    productName: "$name",
                    price: 1,
                    category: "$category.name"
                }
            }
        ]).toArray();

        console.log(productsWithCategories);

    } catch (error) {

        console.error("Aggregation error:", error);

    } finally {

        await client.close();

    }
}

runAggregationQueries();