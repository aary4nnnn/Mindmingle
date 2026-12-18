const Reminder = require('../models/Reminder');

const createReminder = async (req, res, next) => {
  try {
    const { exercise, frequency, time } = req.body;

    const reminder = new Reminder({
      userId: req.userId,
      exercise: (exercise || '').trim(),
      frequency,
      time: (time || '').trim()
    });

    await reminder.save();

    return res.status(201).json({
      message: 'Reminder created successfully',
      reminder: {
        id: reminder._id.toString(),
        exercise: reminder.exercise,
        frequency: reminder.frequency,
        time: reminder.time
      }
    });
  } catch (error) {
    next(error);
  }
};

const getReminders = async (req, res, next) => {
  try {
    const reminders = await Reminder.find({ userId: req.userId }).sort({ createdAt: -1 });

    const formattedReminders = reminders.map((item) => ({
      id: item._id.toString(),
      exercise: item.exercise,
      frequency: item.frequency,
      time: item.time
    }));

    return res.status(200).json({
      reminders: formattedReminders
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createReminder,
  getReminders
};
