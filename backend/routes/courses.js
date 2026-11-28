const express = require('express');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { sendError } = require('../errors');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    res.json(await Course.find().collation({ locale: 'en', numericOrdering: true }).sort({ courseId: 1 }));
  } catch (err) {
    sendError(res, err);
  }
});

router.post('/', async (req, res) => {
  try {
    const { courseId, name } = req.body || {};
    const course = await Course.create({ courseId, name });
    res.status(201).json({ message: 'Course added successfully', course });
  } catch (err) {
    sendError(res, err, 'A course with that ID already exists');
  }
});

// Deleting a course also removes that course's enrollments.
router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    const { deletedCount } = await Enrollment.deleteMany({ course: course._id });
    res.json({ message: 'Course deleted successfully', course, enrollmentsRemoved: deletedCount });
  } catch (err) {
    sendError(res, err);
  }
});

module.exports = router;
