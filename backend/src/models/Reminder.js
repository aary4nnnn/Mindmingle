const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  exercise: {
    type: String,
    required: [true, 'Exercise is required'],
    trim: true
  },
  frequency: {
    type: String,
    required: [true, 'Frequency is required'],
    enum: {
      values: ['Daily', 'Weekly', 'Weekdays', 'Weekends'],
      message: '{VALUE} is not a valid frequency'
    }
  },
  time: {
    type: String,
    required: [true, 'Time is required'],
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Reminder = mongoose.model('Reminder', reminderSchema);

module.exports = Reminder;
