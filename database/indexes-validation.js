const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function setupIndexes() {
    try {
        await client.connect();

        const db = client.db("truewest_fashion");

        // =====================================
        // CUSTOMER INDEX
        // =====================================

        await db.collection("customers").createIndex(
            { email: 1 },
            { unique: true }
        );

        console.log("Customer email index created");


        // =====================================
        // PRODUCT INDEXES
        // =====================================

        await db.collection("products").createIndex(
            { price: 1 }
        );

        await db.collection("products").createIndex(
            { categoryId: 1 }
        );

        console.log("Product indexes created");


        // =====================================
        // ORDER INDEX
        // =====================================

        await db.collection("orders").createIndex(
            { customerId: 1 }
        );

        console.log("Order customer index created");


        // =====================================
        // REVIEW INDEX
        // =====================================

        await db.collection("reviews").createIndex(
            { productId: 1 }
        );

        console.log("Review product index created");


        // =====================================
        // DISPLAY INDEXES
        // =====================================

        console.log("\n--- CUSTOMER INDEXES ---");

        console.log(
            await db.collection("customers").indexes()
        );


        console.log("\n--- PRODUCT INDEXES ---");

        console.log(
            await db.collection("products").indexes()
        );


        console.log("\n--- ORDER INDEXES ---");

        console.log(
            await db.collection("orders").indexes()
        );

        console.log("\nIndexes setup completed successfully!");

    } catch (error) {

        console.error("Index setup error:", error);

    } finally {

        await client.close();

    }
}

setupIndexes();