import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import adminService from '../services/adminService';
import {
  FaBook,
  FaUsers,
  FaGraduationCap,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheck,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaPlay,
  FaLayerGroup,
  FaPlusCircle,
} from 'react-icons/fa';

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('courses');
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseForm, setCourseForm] = useState({
    title: '',
    description: '',
    category: 'Programming',
    price: 0,
    duration: 0,
    level: 'Beginner',
    thumbnail: '',
  });

  const [showContentModal, setShowContentModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [expandedSection, setExpandedSection] = useState(null);

  const { user } = useAuth();

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  useEffect(() => {
    if (editingCourse) {
      setCourseForm({
        title: editingCourse.title,
        description: editingCourse.description,
        category: editingCourse.category,
        price: editingCourse.price,
        duration: editingCourse.duration,
        level: editingCourse.level,
        thumbnail: editingCourse.thumbnail || '',
      });
    } else {
      setCourseForm({
        title: '',
        description: '',
        category: 'Programming',
        price: 0,
        duration: 0,
        level: 'Beginner',
        thumbnail: '',
      });
    }
  }, [editingCourse]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'courses') {
        const data = await adminService.getAllCourses();
        setCourses(data);
      } else if (activeTab === 'users') {
        const data = await adminService.getAllUsers();
        setUsers(data);
      } else if (activeTab === 'enrollments') {
        const data = await adminService.getAllEnrollments();
        setEnrollments(data);
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCourse) {
        await adminService.updateCourse(editingCourse._id, courseForm);
      } else {
        await adminService.createCourse(courseForm);
      }
      setShowCourseModal(false);
      fetchData();
    } catch (error) {
      alert('Error saving course');
    }
  };

  const handleAddSection = async () => {
    const title = prompt('Enter section title:');
    if (title && selectedCourse) {
      try {
        await adminService.createSection(selectedCourse._id, {
          title,
          order: selectedCourse.sections.length + 1,
        });
        // Refresh course data
        const updatedCourse = await adminService
          .getAllCourses()
          .then((res) => res.find((c) => c._id === selectedCourse._id));
        setSelectedCourse(updatedCourse);
      } catch (error) {
        alert('Error adding section');
      }
    }
  };

  const handleAddLesson = async (sectionId) => {
    const title = prompt('Enter lesson title:');
    if (title) {
      const videoUrl = prompt(
        'Enter YouTube embed URL (optional):',
        'https://www.youtube.com/embed/rfscVS0vtbw'
      );
      try {
        await adminService.createLesson(sectionId, {
          title,
          videoUrl,
          order: 1, // In a real app, calculate order
        });
        // Refresh course data
        const updatedCourse = await adminService
          .getAllCourses()
          .then((res) => res.find((c) => c._id === selectedCourse._id));
        setSelectedCourse(updatedCourse);
      } catch (error) {
        alert('Error adding lesson');
      }
    }
  };

  const handleDeleteCourse = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await adminService.deleteCourse(id);
        fetchData();
      } catch (error) {
        alert('Error deleting course');
      }
    }
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminService.deleteUser(id);
        fetchData();
      } catch (error) {
        alert('Error deleting user');
      }
    }
  };

  return (
    <div className="container mx-auto py-12 px-4 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <h1 className="text-5xl font-black text-white tracking-tighter italic">
          ADMIN<span className="text-blue-500"> PANEL</span>
        </h1>

        <div className="flex bg-slate-900/50 p-1 rounded-2xl border border-white/5 glass">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-2 ${activeTab === 'courses' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
            <FaBook /> Courses
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-2 ${activeTab === 'users' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
            <FaUsers /> Users
          </button>
          <button
            onClick={() => setActiveTab('enrollments')}
            className={`px-6 py-2.5 rounded-xl font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-2 ${activeTab === 'enrollments' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
            <FaGraduationCap /> Enrollments
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-24">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500 mx-auto"></div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-500">
          {activeTab === 'courses' && (
            <>
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setEditingCourse(null);
                    setShowCourseModal(true);
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 transition-all shadow-xl shadow-blue-500/20 active:scale-95 italic"
                >
                  <FaPlus /> Create New Track
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {courses.map((course) => (
                  <div
                    key={course._id}
                    className="glass rounded-2xl border border-white/5 p-6 flex flex-col md:flex-row items-center gap-6 group hover:border-blue-500/30 transition-all"
                  >
                    <div className="w-full md:w-48 h-28 rounded-xl bg-slate-900 overflow-hidden border border-white/5">
                      {course.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-blue-500/20">
                          <FaPlay size={32} />
                        </div>
                      )}
                    </div>

                    <div className="flex-grow text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                        <span className="text-[10px] font-black text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded uppercase tracking-tighter border border-blue-500/20">
                          {course.category}
                        </span>
                        <span className="text-[10px] font-black text-gray-400 bg-white/5 px-2 py-0.5 rounded uppercase tracking-tighter border border-white/10">
                          {course.level}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-white uppercase italic tracking-tight">
                        {course.title}
                      </h3>
                      <p className="text-gray-500 text-xs font-bold mt-1">
                        {course.duration} HOURS • {course.enrollments} STUDENTS
                        • ₹{course.price}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedCourse(course);
                          setShowContentModal(true);
                        }}
                        className="p-3 rounded-xl bg-white/5 text-purple-400 hover:bg-purple-500/20 border border-white/5 hover:border-purple-500/30 transition"
                        title="Manage Content"
                      >
                        <FaLayerGroup />
                      </button>
                      <button
                        onClick={() => {
                          setEditingCourse(course);
                          setShowCourseModal(true);
                        }}
                        className="p-3 rounded-xl bg-white/5 text-blue-400 hover:bg-blue-500/20 border border-white/5 hover:border-blue-500/30 transition"
                        title="Edit Course"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course._id)}
                        className="p-3 rounded-xl bg-white/5 text-red-400 hover:bg-red-500/20 border border-white/5 hover:border-red-500/30 transition"
                        title="Delete Course"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'users' && (
            <div className="glass rounded-3xl overflow-hidden border border-white/10">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/5 border-b border-white/5">
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      User
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      Role
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      Joined
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((u) => (
                    <tr key={u._id} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4">
                        <div className="font-bold text-white">
                          {u.firstName} {u.lastName}
                        </div>
                        <div className="text-xs text-gray-500">{u.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter border ${
                            u.role === 'admin'
                              ? 'text-red-400 bg-red-500/10 border-red-500/20'
                              : u.role === 'instructor'
                                ? 'text-blue-400 bg-blue-500/10 border-blue-500/20'
                                : 'text-green-400 bg-green-500/10 border-green-500/20'
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-400 font-bold">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="text-red-400 hover:text-red-300 transition"
                          disabled={u._id === user.id}
                        >
                          <FaTrash size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'enrollments' && (
            <div className="glass rounded-3xl overflow-hidden border border-white/10">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/5 border-b border-white/5">
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      Student
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      Track
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      Date
                    </th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {enrollments.map((e) => (
                    <tr key={e._id} className="hover:bg-white/5 transition">
                      <td className="px-6 py-4">
                        <div className="font-bold text-white">
                          {e.student?.firstName} {e.student?.lastName}
                        </div>
                        <div className="text-xs text-gray-500">
                          {e.student?.email}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-white uppercase text-xs tracking-tight italic">
                          {e.course?.title}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-gray-400 font-bold">
                        {new Date(e.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-black text-white italic">
                        ₹{e.course?.price || 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Course Modal */}
      {showCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="glass-dark w-full max-w-2xl rounded-3xl border border-white/10 p-8 relative animate-in zoom-in duration-300 my-8">
            <button
              onClick={() => setShowCourseModal(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition"
            >
              <FaTimes size={20} />
            </button>
            <h2 className="text-2xl font-black text-white uppercase italic mb-8">
              {editingCourse ? 'Edit' : 'Create'}{' '}
              <span className="text-blue-500">Track</span>
            </h2>

            <form onSubmit={handleCourseSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Track Title
                  </label>
                  <input
                    type="text"
                    value={courseForm.title}
                    onChange={(e) =>
                      setCourseForm({ ...courseForm, title: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Category
                  </label>
                  <select
                    value={courseForm.category}
                    onChange={(e) =>
                      setCourseForm({ ...courseForm, category: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Business">Business</option>
                    <option value="Data Science">Data Science</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                  Description
                </label>
                <textarea
                  value={courseForm.description}
                  onChange={(e) =>
                    setCourseForm({
                      ...courseForm,
                      description: e.target.value,
                    })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition h-32"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    value={courseForm.price}
                    onChange={(e) =>
                      setCourseForm({
                        ...courseForm,
                        price: parseInt(e.target.value),
                      })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Duration (Hrs)
                  </label>
                  <input
                    type="number"
                    value={courseForm.duration}
                    onChange={(e) =>
                      setCourseForm({
                        ...courseForm,
                        duration: parseInt(e.target.value),
                      })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                    Level
                  </label>
                  <select
                    value={courseForm.level}
                    onChange={(e) =>
                      setCourseForm({ ...courseForm, level: e.target.value })
                    }
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                  Thumbnail URL
                </label>
                <input
                  type="text"
                  value={courseForm.thumbnail}
                  onChange={(e) =>
                    setCourseForm({ ...courseForm, thumbnail: e.target.value })
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-black uppercase tracking-widest italic hover:bg-blue-500 transition shadow-xl shadow-blue-500/20 active:scale-95"
              >
                {editingCourse ? 'Update Track' : 'Launch Track'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Content Management Modal */}
      {showContentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass-dark w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 p-8 relative animate-in zoom-in duration-300">
            <button
              onClick={() => setShowContentModal(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition"
            >
              <FaTimes size={20} />
            </button>
            <h2 className="text-2xl font-black text-white uppercase italic mb-4">
              Manage <span className="text-blue-500">Content</span>
            </h2>
            <p className="text-blue-400 font-bold uppercase text-xs tracking-widest mb-8">
              {selectedCourse?.title}
            </p>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-white font-bold uppercase tracking-widest text-xs">
                  Modules & Lessons
                </h3>
                <button
                  onClick={handleAddSection}
                  className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 transition"
                >
                  <FaPlusCircle className="inline mr-2" /> Add Module
                </button>
              </div>

              <div className="space-y-4">
                {selectedCourse?.sections?.map((section, idx) => (
                  <div
                    key={section._id}
                    className="bg-white/5 rounded-2xl border border-white/5 overflow-hidden"
                  >
                    <div className="p-4 flex items-center justify-between border-b border-white/5">
                      <div className="flex items-center gap-3">
                        <span className="text-blue-500 font-black italic">
                          M{idx + 1}
                        </span>
                        <h4 className="text-white font-bold uppercase text-xs tracking-tight">
                          {section.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => handleAddLesson(section._id)}
                        className="text-[10px] font-black text-blue-400 hover:text-blue-300 uppercase tracking-widest"
                      >
                        + Add Lesson
                      </button>
                    </div>
                    <div className="p-4 space-y-2">
                      {section.lessons?.map((lesson, lIdx) => (
                        <div
                          key={lesson._id}
                          className="flex items-center justify-between bg-slate-950/50 p-3 rounded-xl border border-white/5 group"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-gray-500 text-[10px] font-bold">
                              L{lIdx + 1}
                            </span>
                            <span className="text-gray-300 text-xs font-medium">
                              {lesson.title}
                            </span>
                          </div>
                          <FaPlay size={10} className="text-gray-600" />
                        </div>
                      ))}
                      {(!section.lessons || section.lessons.length === 0) && (
                        <p className="text-gray-600 text-[10px] uppercase font-bold text-center py-2">
                          No lessons in this module
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                {(!selectedCourse?.sections ||
                  selectedCourse.sections.length === 0) && (
                  <div className="text-center py-12 bg-white/5 rounded-2xl border border-dashed border-white/10">
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">
                      No modules added yet
                    </p>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setShowContentModal(false)}
              className="w-full mt-12 py-4 bg-slate-800 text-white rounded-xl font-black uppercase tracking-widest italic hover:bg-slate-700 transition"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
