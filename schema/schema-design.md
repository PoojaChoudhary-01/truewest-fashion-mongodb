# True West Fashion — MongoDB Schema Design

## 1. Project Overview

This project presents a logical MongoDB schema for a fashion e-commerce application inspired by the publicly observable features of True West Fashion.

The project does not claim access to True West Fashion's private production database. The collections, fields, relationships, and storage decisions are our proposed database design.

---

## 2. Database

Database Name:

truewest_fashion

---

## 3. Collections

The database contains the following collections:

1. customers
2. products
3. categories
4. collections
5. carts
6. orders
7. payments
8. reviews
9. returns

---

## 4. Customer

Collection: customers

Purpose:
Stores customer account and basic profile information.

Example structure:

{
  "_id": "ObjectId",
  "fullName": "String",
  "email": "String",
  "phone": "String",
  "createdAt": "Date"
}

Relationships:

Customer → Cart = Reference
Customer → Orders = Reference
Customer → Reviews = Reference
Customer → Returns = Reference

Reason:

Customer information is maintained independently because it is used across multiple parts of the application.

---

## 5. Product

Collection: products

Purpose:
Stores fashion product information.

Example structure:

{
  "_id": "ObjectId",
  "name": "String",
  "description": "String",
  "categoryId": "ObjectId",
  "collectionId": "ObjectId",
  "price": "Number",
  "images": ["String"],
  "material": "String",
  "fit": "String",
  "variants": [
    {
      "size": "String",
      "color": "String",
      "stock": "Number"
    }
  ],
  "createdAt": "Date"
}

Relationships:

Product → Category = Reference
Product → Collection = Reference
Product → Variants = Embedded

Reason:

A product's size, color and stock information is closely related to that product and is normally accessed together, so variants are embedded.

---

## 6. Category

Collection: categories

Purpose:
Stores the major fashion categories.

Example categories:

- Dresses
- Shirts & Blouses
- Ensembles
- Bottoms

Example structure:

{
  "_id": "ObjectId",
  "name": "String",
  "description": "String"
}

Relationship:

Category → Products = Referenced by Product

Reason:

Many products can belong to the same category, so the category is stored separately.

---

## 7. Collection

Collection: collections

Purpose:
Stores fashion collections released by the brand.

Example structure:

{
  "_id": "ObjectId",
  "name": "String",
  "description": "String",
  "season": "String"
}

Relationship:

Collection → Products = Referenced by Product

Reason:

A collection can contain multiple products and can be managed independently from individual products.

---

## 8. Cart

Collection: carts

Purpose:
Stores products currently selected by a customer.

Example structure:

{
  "_id": "ObjectId",
  "customerId": "ObjectId",
  "items": [
    {
      "productId": "ObjectId",
      "size": "String",
      "color": "String",
      "quantity": "Number"
    }
  ],
  "updatedAt": "Date"
}

Relationships:

Cart → Customer = Reference
Cart Items → Product = Reference

Reason:

Cart items are temporary and are accessed together with the cart, so the item information is embedded inside the cart.

---

## 9. Order

Collection: orders

Purpose:
Stores completed purchase information.

Example structure:

{
  "_id": "ObjectId",
  "customerId": "ObjectId",
  "items": [
    {
      "productId": "ObjectId",
      "productName": "String",
      "size": "String",
      "color": "String",
      "price": "Number",
      "quantity": "Number"
    }
  ],
  "shippingAddress": {
    "name": "String",
    "phone": "String",
    "address": "String",
    "city": "String",
    "state": "String",
    "pincode": "String"
  },
  "totalAmount": "Number",
  "orderStatus": "String",
  "createdAt": "Date"
}

Relationships:

Order → Customer = Reference
Order → Product = Reference
Order Items = Embedded
Shipping Address = Embedded

Reason:

Order items and shipping information are stored as a snapshot so that historical order information does not change if the product or customer profile changes later.

---

## 10. Payment

Collection: payments

Purpose:
Stores payment transaction information associated with an order.

Example structure:

{
  "_id": "ObjectId",
  "orderId": "ObjectId",
  "method": "String",
  "amount": "Number",
  "status": "String",
  "transactionId": "String",
  "paidAt": "Date"
}

Relationship:

Payment → Order = Reference

Reason:

Payment information is a separate transaction record and can be managed independently from the order.

---

## 11. Review

Collection: reviews

Purpose:
Stores customer feedback and ratings for products.

Example structure:

{
  "_id": "ObjectId",
  "customerId": "ObjectId",
  "productId": "ObjectId",
  "rating": "Number",
  "comment": "String",
  "createdAt": "Date"
}

Relationships:

Review → Customer = Reference
Review → Product = Reference

Reason:

A product can receive many reviews over time. Keeping reviews separately prevents the product document from becoming unnecessarily large.

---

## 12. Return

Collection: returns

Purpose:
Stores return and exchange requests.

Example structure:

{
  "_id": "ObjectId",
  "orderId": "ObjectId",
  "customerId": "ObjectId",
  "items": [
    {
      "productId": "ObjectId",
      "reason": "String"
    }
  ],
  "requestType": "String",
  "status": "String",
  "createdAt": "Date"
}

Relationships:

Return → Order = Reference
Return → Customer = Reference
Return Items → Product = Reference

Reason:

Return requests belong to a particular order and customer, while the returned product already exists in the products collection.

---

# 13. Embedding vs Referencing Summary

| Data | Design | Reason |
|------|--------|--------|
| Customer | Separate | Independent entity |
| Product | Separate | Core catalog entity |
| Category | Separate | Shared by many products |
| Collection | Separate | Shared by multiple products |
| Product Variants | Embedded | Closely related to product |
| Cart Items | Embedded | Temporary and accessed with cart |
| Order Items | Embedded | Historical purchase snapshot |
| Shipping Address | Embedded | Preserve address at purchase time |
| Payment | Separate | Independent transaction |
| Reviews | Separate | Can grow continuously |
| Returns | Separate | Independent return workflow |

---

# 14. Main Relationships

Customer
→ Cart

Customer
→ Orders

Customer
→ Reviews

Customer
→ Returns

Product
→ Category

Product
→ Collection

Order
→ Payment

Order
→ Return

Order
→ Product

Review
→ Product

Review
→ Customer

---

# 15. Design Principle

The schema follows two major MongoDB design principles:

1. Embed information that is small, closely related, and normally accessed together.
2. Reference information that is shared, independent, or expected to grow separately.

The final implementation will use MongoDB ObjectId references and embedded documents where appropriate.
