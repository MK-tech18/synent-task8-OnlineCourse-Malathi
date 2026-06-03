import apiClient from './apiClient';

const enrollmentService = {
  enrollCourse: async (courseId, enrollmentData = {}) => {
    const response = await apiClient.post('/enrollments', {
      courseId,
      ...enrollmentData,
    });
    return response.data.enrollment;
  },

  getEnrollments: async () => {
    const response = await apiClient.get('/enrollments');
    return response.data.enrollments;
  },

  getEnrollmentDetails: async (enrollmentId) => {
    const response = await apiClient.get(`/enrollments/${enrollmentId}`);
    return response.data.enrollment;
  },

  markLessonComplete: async (enrollmentId, lessonId) => {
    const response = await apiClient.post('/enrollments/mark-complete', {
      enrollmentId,
      lessonId,
    });
    return response.data.enrollment;
  },

  cancelEnrollment: async (enrollmentId) => {
    const response = await apiClient.delete(`/enrollments/${enrollmentId}`);
    return response.data;
  },
};

export default enrollmentService;
