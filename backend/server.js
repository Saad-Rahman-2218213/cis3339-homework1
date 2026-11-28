const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cis3339_homework1';
const DIST_DIR = path.join(__dirname, '..', 'frontend', 'dist');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/students', require('./routes/students'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/enrollments', require('./routes/enrollments'));
app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found' }));

// Serve the production Vue build; unknown paths fall back to index.html so
// refreshing a Vue Router page (e.g. /courses) does not return a 404.
app.use(express.static(DIST_DIR));
app.use((req, res) => {
  const indexFile = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexFile)) {
    return res.status(503).send('Frontend not built yet. Run "npm run build" first.');
  }
  res.sendFile(indexFile);
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON in request body' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
    // Creates collections and indexes automatically on an empty/new database.
    await Promise.all([Student, Course, Enrollment].map((model) => model.createCollection().then(() => model.syncIndexes())));
  } catch (err) {
    console.error(`Could not connect to MongoDB at ${MONGODB_URI}`);
    console.error('Make sure MongoDB Community Edition is running locally.');
    console.error(err.message);
    process.exit(1);
  }
  app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
}

start();
