import apiClient from './apiClient';

const courseService = {
  getAllCourses: async (filters = {}) => {
    const response = await apiClient.get('/courses', { params: filters });
    return response.data;
  },

  getCourseById: async (courseId) => {
    const response = await apiClient.get(`/courses/${courseId}`);
    return response.data;
  },

  createCourse: async (courseData) => {
    const response = await apiClient.post('/courses', courseData);
    return response.data.course;
  },

  updateCourse: async (courseId, updateData) => {
    const response = await apiClient.put(`/courses/${courseId}`, updateData);
    return response.data.course;
  },

  deleteCourse: async (courseId) => {
    const response = await apiClient.delete(`/courses/${courseId}`);
    return response.data;
  },

  getInstructorCourses: async () => {
    const response = await apiClient.get('/courses/instructor/my-courses');
    return response.data.courses;
  },

  publishCourse: async (courseId) => {
    const response = await apiClient.post(`/courses/${courseId}/publish`);
    return response.data.course;
  },

  addReview: async (courseId, reviewData) => {
    const response = await apiClient.post(`/courses/${courseId}/reviews`, reviewData);
    return response.data.review;
  },
};

export default courseService;
