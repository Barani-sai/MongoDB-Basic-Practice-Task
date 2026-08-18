# MongoDB Basic Practice Task

## What is MongoDB?

MongoDB is a NoSQL database that stores data as flexible, JSON-like documents (BSON), rather than rows in fixed tables. A **database** contains **collections**, and collections contain **documents**. This makes MongoDB especially useful when records can have different shapes or evolve over time.

In this exercise, `studentDB` is the database and `students` is its collection. Each student document contains a name, age, course, status, email, and optional attendance field.

## How to run

1. Install MongoDB Community Server and MongoDB Shell (`mongosh`).
2. From a terminal in this folder, run: `mongosh < student-practice.js`
3. Read the printed output after each section.

The script deletes and recreates `studentDB` at the beginning so it can be run repeatedly. Its final delete practice also removes every document in the `students` collection, as required. Re-run the script whenever you want to see the sample data again.

## Real-world use case: Library System

A library can use a `books` collection where each document contains a title, author, genre, availability, copies, and tags. MongoDB is useful here because different books may have additional fields—an e-book may have a download URL while a physical book has a shelf location.

The final section in `student-practice.js` shows how to insert books, mark a book as borrowed, and search by genre/availability. The same patterns scale to e-commerce product listings, student portals, and inventory systems.

## Key commands demonstrated

| Task | MongoDB command |
| --- | --- |
| Insert one / many | `insertOne()`, `insertMany()` |
| Read | `find()`, `findOne()` |
| Update | `updateOne()`, `updateMany()` |
| Delete | `deleteOne()`, `deleteMany()` |
| Operators | `$gt`, `$lt`, `$in`, `$and`, `$or`, `$exists` |
