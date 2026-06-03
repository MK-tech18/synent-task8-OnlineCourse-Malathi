import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import courseService from '../services/courseService';

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    level: '',
    search: '',
  });
  
  const navigate = useNavigate();
  const { token } = useAuth();

  useEffect(() => {
    fetchCourses();
  }, [filters]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await courseService.getAllCourses(filters);
      setCourses(data.courses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewCourse = (courseId) => {
    navigate(`/courses/${courseId}`);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const renderCourseGrid = (coursesToRender) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {coursesToRender.map((course) => (
        <div
          key={course._id}
          className="glass-dark rounded-2xl shadow-xl overflow-hidden hover:scale-[1.02] transition-all duration-300 border border-white/5"
        >
          {course.thumbnail && (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-48 object-cover opacity-80"
            />
          )}
          <div className="p-6">
            <span className="inline-block bg-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded mb-3">
              {course.category}
            </span>
            <h3 className="text-lg font-bold mb-2 text-white">{course.title}</h3>
            <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">
              {course.description}
            </p>
            <div className="flex justify-between items-center mb-6">
              <span className="text-2xl font-black text-blue-400">₹{course.price}</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{course.level}</span>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-500 mb-6 font-medium">
              <span>{course.enrollments} Students</span>
              <span className="flex items-center gap-1 text-amber-400">★ {course.rating?.toFixed(1) || '0.0'}</span>
            </div>
            <button
              onClick={() => handleViewCourse(course._id)}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-500/20 active:scale-[0.98]"
            >
              View Course
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const groupedCourses = {
    Beginner: courses.filter(c => c.level === 'Beginner'),
    Intermediate: courses.filter(c => c.level === 'Intermediate'),
    Advanced: courses.filter(c => c.level === 'Advanced'),
  };

  return (
    <div className="container mx-auto py-12 px-4 relative z-10">
      <h1 className="text-5xl font-black mb-4 text-white tracking-tighter italic">EXPLORE<span className="text-blue-500">COURSES</span></h1>
      <p className="text-gray-400 mb-12 text-lg font-medium">Master your future with professional online learning.</p>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16 glass p-8 rounded-2xl border border-white/10 shadow-2xl">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Search</label>
          <input
            type="text"
            name="search"
            placeholder="Search courses..."
            value={filters.search}
            onChange={handleFilterChange}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition placeholder:text-gray-600"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Category</label>
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition appearance-none"
          >
            <option value="" className="bg-slate-900">All Categories</option>
            <option value="Programming" className="bg-slate-900">Programming</option>
            <option value="Design" className="bg-slate-900">Design</option>
            <option value="Business" className="bg-slate-900">Business</option>
            <option value="Marketing" className="bg-slate-900">Marketing</option>
            <option value="Data Science" className="bg-slate-900">Data Science</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Level</label>
          <select
            name="level"
            value={filters.level}
            onChange={handleFilterChange}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition appearance-none"
          >
            <option value="" className="bg-slate-900">All Levels</option>
            <option value="Beginner" className="bg-slate-900">Beginner</option>
            <option value="Intermediate" className="bg-slate-900">Intermediate</option>
            <option value="Advanced" className="bg-slate-900">Advanced</option>
          </select>
        </div>
      </div>

      {/* Courses Grid */}
      {loading ? (
        <div className="text-center py-32">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-6 text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Knowledge Base...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-32 glass rounded-2xl border border-white/10">
          <p className="text-gray-500 font-bold uppercase tracking-widest">No matching courses found</p>
        </div>
      ) : filters.level || filters.search || filters.category ? (
        renderCourseGrid(courses)
      ) : (
        <div className="space-y-24">
          {Object.entries(groupedCourses).map(([level, levelCourses]) => levelCourses.length > 0 && (
            <div key={level}>
              <div className="flex items-center gap-6 mb-12">
                <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">{level} <span className="text-blue-500">Tracks</span></h2>
                <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent flex-grow"></div>
              </div>
              {renderCourseGrid(levelCourses)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
