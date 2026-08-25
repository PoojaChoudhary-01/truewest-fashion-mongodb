const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function runQueries() {
    try {
        await client.connect();

        const db = client.db("truewest_fashion");

        const products = db.collection("products");

        // =====================================
        // QUERY 1: Display all products
        // =====================================

        console.log("\n--- ALL PRODUCTS ---");

        const allProducts = await products.find({}).toArray();

        console.log(allProducts);


        // =====================================
        // QUERY 2: Find products below ₹2000
        // =====================================

        console.log("\n--- PRODUCTS BELOW ₹2000 ---");

        const affordableProducts =
            await products.find({
                price: { $lt: 2000 }
            }).toArray();

        console.log(affordableProducts);


        // =====================================
        // QUERY 3: Find products with black color
        // =====================================

        console.log("\n--- BLACK PRODUCTS ---");

        const blackProducts =
            await products.find({
                "details.color": "Black"
            }).toArray();

        console.log(blackProducts);


        // =====================================
        // QUERY 4: Sort products by price
        // =====================================

        console.log("\n--- PRODUCTS SORTED BY PRICE ---");

        const sortedProducts =
            await products.find({})
                .sort({ price: -1 })
                .toArray();

        console.log(sortedProducts);


        // =====================================
        // QUERY 5: Display only name and price
        // =====================================

        console.log("\n--- PRODUCT NAME AND PRICE ---");

        const productSummary =
            await products.find(
                {},
                {
                    projection: {
                        _id: 0,
                        name: 1,
                        price: 1
                    }
                }
            ).toArray();

        console.log(productSummary);


    } catch (error) {

        console.error("Query error:", error);

    } finally {

        await client.close();

    }
}

runQueries();