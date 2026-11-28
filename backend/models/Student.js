const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true, maxlength: 100 },
    studentId: { type: String, required: [true, 'Student ID is required'], trim: true, maxlength: 20 },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      match: [/^[\d\s().+-]{7,20}$/, 'Phone number is not valid']
    },
    zip: {
      type: String,
      required: [true, 'ZIP code is required'],
      trim: true,
      match: [/^\d{5}(-\d{4})?$/, 'ZIP code must be 5 digits (or ZIP+4)']
    }
  },
  { timestamps: true }
);

// Duplicate student IDs are rejected by the database itself.
studentSchema.index({ studentId: 1 }, { unique: true });

module.exports = mongoose.model('Student', studentSchema);
