import apiClient from './apiClient';

const adminService = {
  // Course Management
  getAllCourses: async () => {
    const response = await apiClient.get('/courses');
    return response.data.courses;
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

  // Module & Lesson Management
  createSection: async (courseId, sectionData) => {
    const response = await apiClient.post(`/content/${courseId}/sections`, sectionData);
    return response.data.section;
  },

  updateSection: async (sectionId, sectionData) => {
    const response = await apiClient.put(`/content/sections/${sectionId}`, sectionData);
    return response.data.section;
  },

  deleteSection: async (sectionId) => {
    const response = await apiClient.delete(`/content/sections/${sectionId}`);
    return response.data;
  },

  createLesson: async (sectionId, lessonData) => {
    const response = await apiClient.post(`/content/sections/${sectionId}/lessons`, lessonData);
    return response.data.lesson;
  },

  updateLesson: async (lessonId, lessonData) => {
    const response = await apiClient.put(`/content/lessons/${lessonId}`, lessonData);
    return response.data.lesson;
  },

  deleteLesson: async (lessonId) => {
    const response = await apiClient.delete(`/content/lessons/${lessonId}`);
    return response.data;
  },

  // User & Enrollment Monitoring (Future implementation on backend if needed)
  getAllUsers: async () => {
    const response = await apiClient.get('/auth/users'); // Needs backend implementation
    return response.data.users;
  },

  getAllEnrollments: async () => {
    const response = await apiClient.get('/enrollments/admin/all'); // Needs backend implementation
    return response.data.enrollments;
  },
};

export default adminService;
