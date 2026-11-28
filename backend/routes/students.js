const express = require('express');
const Student = require('../models/Student');
const Enrollment = require('../models/Enrollment');
const { sendError } = require('../errors');

const router = express.Router();
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/students?name=jo  -> all students, or those whose name contains the text
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (typeof req.query.name === 'string' && req.query.name.trim()) {
      filter.name = { $regex: escapeRegex(req.query.name.trim()), $options: 'i' };
    }
    res.json(await Student.find(filter).sort({ name: 1 }));
  } catch (err) {
    sendError(res, err);
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, studentId, phone, zip } = req.body || {};
    const student = await Student.create({
      name,
      studentId: studentId == null ? studentId : String(studentId),
      phone,
      zip
    });
    res.status(201).json({ message: 'Student added successfully', student });
  } catch (err) {
    sendError(res, err, 'A student with that ID already exists');
  }
});

// Deleting a student also removes that student's enrollments.
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    const { deletedCount } = await Enrollment.deleteMany({ student: student._id });
    res.json({ message: 'Student deleted successfully', student, enrollmentsRemoved: deletedCount });
  } catch (err) {
    sendError(res, err);
  }
});

module.exports = router;
