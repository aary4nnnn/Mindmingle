import axiosClient from './axiosClient';

export const createReminder = async ({ exercise, frequency, time }) => {
  const response = await axiosClient.post('/reminders', {
    exercise,
    frequency,
    time,
  });
  return response.data;
};

export const getReminders = async () => {
  const response = await axiosClient.get('/reminders');
  return response.data;
};
