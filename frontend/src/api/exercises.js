import axiosClient from './axiosClient';

export const getExercises = async () => {
  const response = await axiosClient.get('/mindfulness-exercises');
  return response.data;
};
