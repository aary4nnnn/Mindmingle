const MoodEntry = require('../models/MoodEntry');

const recordMood = async (req, res, next) => {
  try {
    const { mood, notes } = req.body;

    const entry = new MoodEntry({
      userId: req.userId,
      mood,
      notes: notes || '',
      date: new Date()
    });

    await entry.save();

    return res.status(201).json({
      message: 'Mood recorded successfully',
      entry: {
        id: entry._id.toString(),
        mood: entry.mood,
        notes: entry.notes,
        date: entry.date.toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
};

const getMoodHistory = async (req, res, next) => {
  try {
    const entries = await MoodEntry.find({ userId: req.userId }).sort({ date: -1 });

    const formattedEntries = entries.map((item) => ({
      id: item._id.toString(),
      mood: item.mood,
      notes: item.notes,
      date: item.date.toISOString()
    }));

    return res.status(200).json({
      entries: formattedEntries
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  recordMood,
  getMoodHistory
};
