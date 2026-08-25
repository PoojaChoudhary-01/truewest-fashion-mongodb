# TrueWest Fashion — MongoDB E-Commerce Database

## 📌 Project Overview

TrueWest Fashion is an independent academic/demo project that demonstrates the design and implementation of a MongoDB database for a fashion e-commerce application.

The project focuses on MongoDB schema design, relationships, embedding and referencing, CRUD operations, aggregation pipelines, and indexing.

> **Disclaimer:** This is an independent academic/demo project created for educational purposes. It is not affiliated with, sponsored by, or an official database of TrueWest Fashion.

---

## 👩‍💻 Student

**Name:** Pooja Choudhary  
**Roll No:** BCA2302127

---

## 🛠️ Technologies Used

- MongoDB
- MongoDB Compass
- Node.js
- MongoDB Node.js Driver
- JavaScript

---

## 🗄️ Database

**Database Name:**

`truewest_fashion`

### Collections

The database contains the following collections:

1. `customers`
2. `categories`
3. `collections`
4. `products`
5. `carts`
6. `orders`
7. `payments`
8. `reviews`
9. `returns`

---

## 🏗️ Database Architecture

The database follows a combination of **embedding** and **referencing** based on how the data is accessed and related.

### Embedded Data

The following information is embedded inside documents:

- Product details
- Product variants
- Cart items
- Order items
- Shipping address
- Order status history

### Referenced Data

References are used for relationships between independent entities such as:

- Customers
- Products
- Categories
- Collections
- Orders
- Payments

MongoDB `ObjectId` values are used for these relationships.

---

## 📦 Product Schema

Each product contains:

- `_id`
- `name`
- `categoryId`
- `collectionId`
- `price`
- `details`
  - material
  - fit
  - color
- `variants`
  - size
  - stock

### Sample Products

- Untamed Leopard Print Mini Dress
- Disrupt Black Leather Corset Top
- Command Mocha Brown Tapered Trousers
- Charcoal Edit Co-ord Set

---

## 🛒 Cart Schema

A cart is associated with a customer using `customerId`.

Cart items are embedded inside the cart document and contain:

- `productId`
- `size`
- `color`
- `quantity`

---

## 📦 Order Schema

Orders contain:

- `customerId`
- `items`
- `shippingAddress`
- `totalAmount`
- `paymentStatus`
- `orderStatus`
- `statusHistory`
- `createdAt`

Order items are embedded so that the order maintains its own purchase information.

The shipping address is also embedded as a historical snapshot.

---

## 💳 Payment Schema

Payments are stored separately from orders.

Payment information includes:

- `orderId`
- `method`
- `amount`
- `status`
- `transactionId`
- `paidAt`

---

## ⭐ Review Schema

Reviews are stored separately because reviews can grow independently from product documents.

Each review contains:

- `customerId`
- `productId`
- `rating`
- `comment`
- `createdAt`

---

## 🔄 Return Schema

Returns are maintained separately from orders.

They can reference:

- Customer
- Order
- Product

This allows return information to be managed independently.

---

## 🔍 MongoDB Queries

The project contains basic MongoDB queries for operations such as:

- Finding products
- Filtering products by price
- Filtering products by category
- Sorting products
- Projection
- Counting documents
- Finding customer orders

Query files are available inside:

`queries/`

### Query Files

- `basic-queries.js`
- `aggregation-queries.js`

---

## 📊 Aggregation

Aggregation pipelines are used to generate useful business insights.

Implemented aggregation operations include:

- `$group`
- `$sum`
- `$avg`
- `$lookup`
- `$unwind`
- `$project`

### Sample Results

| Analysis | Result |
|---|---:|
| Total Products | 4 |
| Average Product Price | ₹2373.75 |
| Total Sales | ₹7596 |
| Total Orders | 2 |
| Reviews | 2 |

The aggregation queries also calculate:

- Products by category
- Orders by status
- Average product rating
- Products with category names

---

## ⚡ Indexing

Indexes were implemented to improve query performance.

### Products

- `price`
- `categoryId`

### Customers

- `email` — unique index

### Orders

- `customerId`

### Reviews

- `productId`

Indexes were selected for fields that are frequently used for searching, filtering, and relationships.

---

## 📁 Project Structure

```text
TrueWestFashion/
│
├── database/
│   ├── setup.js
│   └── seed.js
│
├── queries/
│   ├── basic-queries.js
│   └── aggregation-queries.js
│
├── schema/
│   └── schema-design.md
│
├── screenshots/
│
├── presentation/
│
├── package.json
├── package-lock.json
├── .gitignore
└── README.md