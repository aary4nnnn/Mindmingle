import axiosClient from './axiosClient';

export const signup = async ({ name, email, password }) => {
  const response = await axiosClient.post('/auth/signup', {
    name,
    email,
    password,
  });
  return response.data;
};

export const login = async ({ email, password }) => {
  const response = await axiosClient.post('/auth/login', {
    email,
    password,
  });
  return response.data;
};
