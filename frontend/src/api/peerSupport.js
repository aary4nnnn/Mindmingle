import axiosClient from './axiosClient';

export const connectPeerSupport = async ({ message } = {}) => {
  const response = await axiosClient.post('/peer-support/connect', {
    message: message || '',
  });
  return response.data;
};
