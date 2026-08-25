const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function seedDatabase() {
    try {
        await client.connect();

        const db = client.db("truewest_fashion");

        // -----------------------------
        // 1. CATEGORIES
        // -----------------------------
        const categories = db.collection("categories");

        await categories.deleteMany({});

        const categoryData = [
            {
                name: "Dresses",
                description: "Fashion dresses for women"
            },
            {
                name: "Tops",
                description: "Tops, corsets and shirts"
            },
            {
                name: "Trousers",
                description: "Trousers and wide-leg bottoms"
            },
            {
                name: "Skirts",
                description: "Mini and maxi skirts"
            },
            {
                name: "Coord Sets",
                description: "Co-ordinated fashion sets"
            },
            {
                name: "Blazers",
                description: "Blazers and structured jackets"
            }
        ];

        const categoryResult = await categories.insertMany(categoryData);

        console.log(
            `${categoryResult.insertedCount} categories inserted`
        );

        // -----------------------------
        // 2. COLLECTIONS
        // -----------------------------
        const collections = db.collection("collections");

        await collections.deleteMany({});

        const collectionData = [
            {
                name: "Element 2026",
                description: "Contemporary fashion collection",
                season: "2026"
            },
            {
                name: "Whispers of Summer '25",
                description: "Summer fashion collection",
                season: "2025"
            },
            {
                name: "Love",
                description: "Romantic fashion collection",
                season: "2025"
            }
        ];

        const collectionResult =
            await collections.insertMany(collectionData);

        console.log(
            `${collectionResult.insertedCount} collections inserted`
        );

        // -----------------------------
        // 3. CUSTOMERS
        // -----------------------------
        const customers = db.collection("customers");

        await customers.deleteMany({});

        const customerData = [
            {
                fullName: "Aarav Sharma",
                email: "aarav.sharma@example.com",
                phone: "9876543210",
                createdAt: new Date()
            },
            {
                fullName: "Meera Kapoor",
                email: "meera.kapoor@example.com",
                phone: "9123456780",
                createdAt: new Date()
            },
            {
                fullName: "Riya Mehta",
                email: "riya.mehta@example.com",
                phone: "9988776655",
                createdAt: new Date()
            }
        ];

        const customerResult =
            await customers.insertMany(customerData);

        console.log(
            `${customerResult.insertedCount} customers inserted`
        );

        // -----------------------------
        // 4. PRODUCTS
        // -----------------------------
        const products = db.collection("products");

        await products.deleteMany({});

        const elementCollection =
            await collections.findOne({ name: "Element 2026" });

        const summerCollection =
            await collections.findOne({
                name: "Whispers of Summer '25"
            });

        const dressesCategory =
            await categories.findOne({ name: "Dresses" });

        const topsCategory =
            await categories.findOne({ name: "Tops" });

        const trousersCategory =
            await categories.findOne({ name: "Trousers" });

        const coordCategory =
            await categories.findOne({ name: "Coord Sets" });

        const productData = [
            {
                name: "Untamed Leopard Print Mini Dress",
                categoryId: dressesCategory._id,
                collectionId: elementCollection._id,
                price: 2199,
                details: {
                    material: "Printed fabric",
                    fit: "Fitted",
                    color: "Leopard Print"
                },
                variants: [
                    { size: "XS", stock: 5 },
                    { size: "S", stock: 8 },
                    { size: "M", stock: 6 },
                    { size: "L", stock: 3 }
                ]
            },

            {
                name: "Disrupt Black Leather Corset Top",
                categoryId: topsCategory._id,
                collectionId: elementCollection._id,
                price: 1799,
                details: {
                    material: "Faux Leather",
                    fit: "Fitted",
                    color: "Black"
                },
                variants: [
                    { size: "XS", stock: 4 },
                    { size: "S", stock: 7 },
                    { size: "M", stock: 5 },
                    { size: "L", stock: 2 }
                ]
            },

            {
                name: "Command Mocha Brown Tapered Trousers",
                categoryId: trousersCategory._id,
                collectionId: elementCollection._id,
                price: 1799,
                details: {
                    material: "Fabric",
                    fit: "Tapered",
                    color: "Mocha Brown"
                },
                variants: [
                    { size: "XS", stock: 3 },
                    { size: "S", stock: 6 },
                    { size: "M", stock: 8 },
                    { size: "L", stock: 4 }
                ]
            },

            {
                name: "Charcoal Edit Co-ord Set",
                categoryId: coordCategory._id,
                collectionId: summerCollection._id,
                price: 3698,
                details: {
                    material: "Tailored fabric",
                    fit: "Wide-leg",
                    color: "Grey"
                },
                variants: [
                    { size: "XS", stock: 2 },
                    { size: "S", stock: 5 },
                    { size: "M", stock: 6 },
                    { size: "L", stock: 3 }
                ]
            }
        ];

        const productResult =
            await products.insertMany(productData);

        console.log(
            `${productResult.insertedCount} products inserted`
        );

        

        // -----------------------------
        // 5. CARTS
        // -----------------------------
        const carts = db.collection("carts");

        await carts.deleteMany({});

        const customer1 = await customers.findOne({
            email: "aarav.sharma@example.com"
        });

        const customer2 = await customers.findOne({
            email: "meera.kapoor@example.com"
        });

        const product1 = await products.findOne({
            name: "Untamed Leopard Print Mini Dress"
        });

        const product2 = await products.findOne({
            name: "Disrupt Black Leather Corset Top"
        });

        const product3 = await products.findOne({
            name: "Command Mocha Brown Tapered Trousers"
        });

        const cartData = [
            {
                customerId: customer1._id,
                items: [
                    {
                        productId: product1._id,
                        size: "M",
                        color: product1.details.color,
                        quantity: 1
                    },
                    {
                        productId: product2._id,
                        size: "S",
                        color: product2.details.color,
                        quantity: 1
                    }
                ],
                updatedAt: new Date()
            },

            {
                customerId: customer2._id,
                items: [
                    {
                        productId: product3._id,
                        size: "M",
                        color: product3.details.color,
                        quantity: 2
                    }
                ],
                updatedAt: new Date()
            }
        ];

        const cartResult = await carts.insertMany(cartData);

        console.log(
            `${cartResult.insertedCount} carts inserted`
        );

                // -----------------------------
        // 6. ORDERS
        // -----------------------------
        const orders = db.collection("orders");

        await orders.deleteMany({});

        const orderData = [
            {
                customerId: customer1._id,

                items: [
                    {
                        productId: product1._id,
                        productName: product1.name,
                        price: product1.price,
                        size: "M",
                        color: product1.details.color,
                        quantity: 1
                    },
                    {
                        productId: product2._id,
                        productName: product2.name,
                        price: product2.price,
                        size: "S",
                        color: product2.details.color,
                        quantity: 1
                    }
                ],

                shippingAddress: {
                    name: "Aarav Sharma",
                    phone: "9876543210",
                    address: "12 Fashion Street",
                    city: "Pune",
                    state: "Maharashtra",
                    pincode: "411001"
                },

                totalAmount: 3998,

                paymentStatus: "Paid",

                orderStatus: "Shipped",

                statusHistory: [
                    {
                        status: "Placed",
                        at: new Date("2026-08-20")
                    },
                    {
                        status: "Confirmed",
                        at: new Date("2026-08-20")
                    },
                    {
                        status: "Shipped",
                        at: new Date("2026-08-21")
                    }
                ],

                createdAt: new Date("2026-08-20")
            },

            {
                customerId: customer2._id,

                items: [
                    {
                        productId: product3._id,
                        productName: product3.name,
                        price: product3.price,
                        size: "M",
                        color: product3.details.color,
                        quantity: 2
                    }
                ],

                shippingAddress: {
                    name: "Meera Kapoor",
                    phone: "9123456780",
                    address: "45 Green Avenue",
                    city: "Mumbai",
                    state: "Maharashtra",
                    pincode: "400001"
                },

                totalAmount: 3598,

                paymentStatus: "Pending",

                orderStatus: "Placed",

                statusHistory: [
                    {
                        status: "Placed",
                        at: new Date("2026-08-22")
                    }
                ],

                createdAt: new Date("2026-08-22")
            }
        ];

        const orderResult = await orders.insertMany(orderData);

        console.log(
            `${orderResult.insertedCount} orders inserted`
        );

                // -----------------------------
        // 7. PAYMENTS
        // -----------------------------
        const payments = db.collection("payments");

        await payments.deleteMany({});

        const order1 = await orders.findOne({
            customerId: customer1._id
        });

        const order2 = await orders.findOne({
            customerId: customer2._id
        });

        const paymentData = [
            {
                orderId: order1._id,
                method: "UPI",
                amount: order1.totalAmount,
                status: "Paid",
                transactionId: "TWUPI20260820001",
                paidAt: new Date("2026-08-20")
            },
            {
                orderId: order2._id,
                method: "Cash on Delivery",
                amount: order2.totalAmount,
                status: "Pending",
                transactionId: null,
                paidAt: null
            }
        ];

        const paymentResult =
            await payments.insertMany(paymentData);

        console.log(
            `${paymentResult.insertedCount} payments inserted`
        );

        // -----------------------------
// 8. REVIEWS
// -----------------------------
const reviews = db.collection("reviews");

await reviews.deleteMany({});

const reviewData = [
    {
        customerId: customer1._id,
        productId: product1._id,
        rating: 5,
        comment: "Perfect fit and premium quality. Loved the dress!",
        createdAt: new Date("2026-08-22")
    },
    {
        customerId: customer2._id,
        productId: product3._id,
        rating: 4,
        comment: "Very comfortable trousers. Worth the price.",
        createdAt: new Date("2026-08-23")
    }
];

const reviewResult = await reviews.insertMany(reviewData);

console.log(`${reviewResult.insertedCount} reviews inserted`);

                // -----------------------------
        // 9. RETURNS / EXCHANGES
        // -----------------------------
        const returns = db.collection("returns");

        await returns.deleteMany({});

        const returnData = [
            {
                orderId: order1._id,
                customerId: customer1._id,

                items: [
                    {
                        productId: product1._id,
                        reason: "Size does not fit"
                    }
                ],

                requestType: "Exchange",
                status: "Requested",

                createdAt: new Date("2026-08-24")
            },

            {
                orderId: order2._id,
                customerId: customer2._id,

                items: [
                    {
                        productId: product3._id,
                        reason: "Changed my mind"
                    }
                ],

                requestType: "Return",
                status: "Under Review",

                createdAt: new Date("2026-08-25")
            }
        ];

        const returnResult =
            await returns.insertMany(returnData);

        console.log(
            `${returnResult.insertedCount} returns/exchanges inserted`
        );

        console.log("Database seeding completed successfully!");

    } catch (error) {
        console.error("Error while seeding database:", error);
    } finally {
        await client.close();
    }
}

seedDatabase();



       