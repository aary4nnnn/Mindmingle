import axiosClient from './axiosClient';

export const recordMood = async ({ mood, notes }) => {
  const response = await axiosClient.post('/mood-tracking', {
    mood,
    notes,
  });
  return response.data;
};

export const getMoodHistory = async () => {
  const response = await axiosClient.get('/mood-history');
  return response.data;
};
