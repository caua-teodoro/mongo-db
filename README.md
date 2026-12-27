# mongo-db

## What is MongoDB?

MongoDB is a **NoSQL document database** that stores data in flexible, JSON-like
documents instead of rows and tables. MongoDB documents use BSON (Binary JSON),
which supports a richer set of data types, including dates and binary data.

Documents are usually grouped into **collections**, and collections belong to a
**database**. MongoDB is designed for applications that need flexible data
models, horizontal scalability, and high availability.

Example document:

```json
{
  "name": "Caua",
  "age": 23,
  "skills": ["MongoDB", "JavaScript"]
}
```

## SQL vs. NoSQL

| SQL databases | NoSQL databases |
| --- | --- |
| Store data in tables with rows and columns | Store data in documents, key-value pairs, graphs, or columns |
| Use a predefined and usually rigid schema | Use flexible or schema-less document structures |
| Use SQL (Structured Query Language) | Use APIs or database-specific query languages |
| Relationships are commonly modeled with tables and joins | Data is often embedded or referenced between documents |
| Scale vertically more commonly; some support horizontal scaling | Designed to scale horizontally more easily |
| Provide strong support for transactions and complex joins | Transaction support varies, but modern databases such as MongoDB support ACID transactions |

MongoDB is a good choice when the data structure may change or when related
information can be stored together in documents. SQL databases are often chosen
for applications that require strict schemas, complex relationships, or
transactional consistency across many tables.
