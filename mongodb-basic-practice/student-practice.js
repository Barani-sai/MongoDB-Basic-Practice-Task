// Run with: mongosh < student-practice.js
// This is a practice script. It recreates studentDB and ends by clearing students.

db = db.getSiblingDB('studentDB');
db.dropDatabase();
print('Using database: ' + db.getName());

// 1. DATABASE & COLLECTION SETUP
db.createCollection('students');
const students = db.students;
print('\n1. Collection created: students');

// 2. INSERT OPERATIONS
students.insertOne({
  name: 'Aarav Sharma', age: 21, course: 'MERN Stack', status: 'enrolled', email: 'aarav@example.com', attendance: 92
});

students.insertMany([
  { name: 'Meera Nair', age: 24, course: 'Python', status: 'enrolled', email: 'meera@example.com', attendance: 88 },
  { name: 'Rohan Das', age: 19, course: 'MERN Stack', status: 'enrolled', email: 'rohan@example.com', attendance: 75 },
  { name: 'Isha Patel', age: 26, course: 'Data Science', status: 'completed', email: 'isha@example.com' },
  { name: 'Kabir Khan', age: 22, course: 'Java', status: 'enrolled', email: 'kabir@example.com', attendance: 81 }
]);
print('\n2. Inserted one student and four additional students.');

// 3. READ OPERATIONS
print('\n3a. All students:');
printjson(students.find().toArray());
print('\n3b. Students enrolled in MERN Stack:');
printjson(students.find({ course: 'MERN Stack' }).toArray());

// 4. UPDATE OPERATIONS
students.updateOne({ name: 'Rohan Das' }, { $set: { status: 'completed', completedOn: new Date() } });
students.updateMany({ status: 'enrolled' }, { $set: { learningMode: 'online' } });
print('\n4. Updated Rohan to completed and set online mode for all enrolled students:');
printjson(students.find({}, { _id: 0, name: 1, status: 1, learningMode: 1 }).toArray());

// 5. DELETE OPERATIONS
students.deleteOne({ name: 'Kabir Khan' });
print('\n5a. Deleted one student (Kabir Khan). Remaining count: ' + students.countDocuments());

// 6. QUERY OPERATORS
print('\n6a. $gt: students older than 21');
printjson(students.find({ age: { $gt: 21 } }, { _id: 0, name: 1, age: 1 }).toArray());
print('\n6b. $lt: students younger than 22');
printjson(students.find({ age: { $lt: 22 } }, { _id: 0, name: 1, age: 1 }).toArray());
print('\n6c. $in: students taking MERN Stack or Python');
printjson(students.find({ course: { $in: ['MERN Stack', 'Python'] } }, { _id: 0, name: 1, course: 1 }).toArray());
print('\n6d. $and: enrolled students who are at least 21');
printjson(students.find({ $and: [{ status: 'enrolled' }, { age: { $gte: 21 } }] }, { _id: 0, name: 1, status: 1, age: 1 }).toArray());
print('\n6e. $or: completed students or students with attendance below 80');
printjson(students.find({ $or: [{ status: 'completed' }, { attendance: { $lt: 80 } }] }, { _id: 0, name: 1, status: 1, attendance: 1 }).toArray());
print('\n6f. $exists: students that have an attendance field');
printjson(students.find({ attendance: { $exists: true } }, { _id: 0, name: 1, attendance: 1 }).toArray());

// 7. REAL-WORLD USE CASE: LIBRARY SYSTEM
const books = db.books;
books.insertMany([
  { title: 'Atomic Habits', author: 'James Clear', genre: 'Self Help', available: true, copies: 4, shelf: 'A-12' },
  { title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', available: true, copies: 2, shelf: 'B-03' },
  { title: 'Clean Code', author: 'Robert C. Martin', genre: 'Technology', available: false, copies: 0, format: 'e-book' }
]);
books.updateOne({ title: 'The Hobbit' }, { $inc: { copies: -1 }, $set: { available: true, lastBorrowedBy: 'Member-104' } });
print('\n7. Library search: available Fantasy or Technology books:');
printjson(books.find({ available: true, genre: { $in: ['Fantasy', 'Technology'] } }, { _id: 0, title: 1, genre: 1, copies: 1 }).toArray());

// Final delete practice — this clears every document from the students collection.
students.deleteMany({});
print('\n5b. deleteMany({}) completed. Students remaining: ' + students.countDocuments());
print('Practice complete. The books collection remains available as the library use-case example.');
