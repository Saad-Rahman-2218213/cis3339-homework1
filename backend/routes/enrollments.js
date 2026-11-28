const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const { sendError } = require('../errors');

const router = express.Router();
const isId = (value) => typeof value === 'string' && mongoose.isValidObjectId(value);

// GET /api/enrollments?course=<courseObjectId> -> enrollments with student details
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.course !== undefined) {
      if (!isId(req.query.course)) return res.status(400).json({ error: 'Invalid course id' });
      filter.course = req.query.course;
    }
    const enrollments = await Enrollment.find(filter).populate('student').populate('course');
    // Skip any enrollment whose references no longer resolve.
    const valid = enrollments.filter((e) => e.student && e.course);
    valid.sort((a, b) => a.student.name.localeCompare(b.student.name));
    res.json(valid);
  } catch (err) {
    sendError(res, err);
  }
});

router.post('/', async (req, res) => {
  try {
    const { student, course } = req.body || {};
    if (!student || !course) {
      return res.status(400).json({ error: 'Both a student and a course are required' });
    }
    if (!isId(student) || !isId(course)) {
      return res.status(400).json({ error: 'Invalid student or course id' });
    }
    const [studentDoc, courseDoc] = await Promise.all([Student.findById(student), Course.findById(course)]);
    if (!studentDoc) return res.status(404).json({ error: 'Student not found' });
    if (!courseDoc) return res.status(404).json({ error: 'Course not found' });

    const enrollment = await Enrollment.create({ student, course });
    res.status(201).json({
      message: `${studentDoc.name} enrolled in ${courseDoc.courseId}`,
      enrollment
    });
  } catch (err) {
    sendError(res, err, 'That student is already enrolled in this course');
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const enrollment = await Enrollment.findByIdAndDelete(req.params.id);
    if (!enrollment) return res.status(404).json({ error: 'Enrollment not found' });
    res.json({ message: 'Enrollment removed successfully' });
  } catch (err) {
    sendError(res, err);
  }
});

module.exports = router;
