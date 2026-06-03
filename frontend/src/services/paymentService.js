import apiClient from './apiClient';

const paymentService = {
  createPaymentOrder: async (courseId, enrollmentData = {}) => {
    const response = await apiClient.post('/payments/create-order', {
      courseId,
      ...enrollmentData,
    });
    return response.data.data;
  },

  verifyPayment: async (paymentData) => {
    const response = await apiClient.post('/payments/verify', paymentData);
    return response.data.enrollment;
  },

  getPaymentHistory: async () => {
    const response = await apiClient.get('/payments/history');
    return response.data.payments;
  },

  requestRefund: async (paymentId) => {
    const response = await apiClient.post('/payments/refund', { paymentId });
    return response.data;
  },
};

export default paymentService;
