import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import courseService from '../services/courseService';
import enrollmentService from '../services/enrollmentService';
import {
  FaPlay,
  FaChevronRight,
  FaClock,
  FaUsers,
  FaStar,
  FaUserTie,
  FaArrowLeft,
  FaCheck,
} from 'react-icons/fa';

const CourseDetailPage = () => {
  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [expandedSection, setExpandedSection] = useState(null);

  const { id: courseId } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  useEffect(() => {
    fetchCourseDetails();
    checkEnrollment();
  }, [courseId]);

  const fetchCourseDetails = async () => {
    try {
      setLoading(true);
      const data = await courseService.getCourseById(courseId);
      setCourse(data.course);
      if (data.course.sections.length > 0) {
        setExpandedSection(data.course.sections[0]._id);
      }
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkEnrollment = async () => {
    if (!token) return;

    try {
      const enrollments = await enrollmentService.getEnrollments();
      const enrolled = enrollments.some((e) => e.course._id === courseId);
      setIsEnrolled(enrolled);
    } catch (error) {
      console.error('Error checking enrollment:', error);
    }
  };

  const handleEnroll = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      setEnrolling(true);
      navigate(`/checkout/${courseId}`);
    } catch (error) {
      console.error('Error enrolling:', error);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!course)
    return (
      <div className="container mx-auto py-12 text-white">Course not found</div>
    );

  return (
    <div className="min-h-screen py-12 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-white mb-8 transition group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold uppercase tracking-widest text-xs">
            Back to Courses
          </span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/5 aspect-video group">
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                  <FaPlay size={48} className="text-blue-500/20" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex gap-3 mb-4">
                  <span className="bg-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-blue-500/30">
                    {course.category}
                  </span>
                  <span className="bg-white/5 text-gray-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 backdrop-blur-md">
                    {course.level}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic leading-none">
                  {course.title}
                </h1>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-sm font-black text-gray-500 uppercase tracking-[0.3em]">
                Description
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed font-medium">
                {course.description}
              </p>
            </div>

            <div className="glass rounded-3xl p-8 border border-white/10 space-y-8">
              <div>
                <h2 className="text-xl font-black text-white uppercase tracking-tighter italic mb-6">
                  What you will <span className="text-blue-500">Master</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.learningOutcomes?.map((outcome, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/5"
                    >
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <FaCheck className="text-blue-400" size={10} />
                      </div>
                      <span className="text-gray-300 text-sm font-medium">
                        {outcome}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">
                  Table of <span className="text-blue-500">Content</span>
                </h2>
                <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent flex-grow"></div>
              </div>

              <div className="space-y-4">
                {course.sections?.map((section, sIdx) => (
                  <div
                    key={section._id}
                    className="glass rounded-2xl border border-white/5 overflow-hidden"
                  >
                    <button
                      onClick={() =>
                        setExpandedSection(
                          expandedSection === section._id ? null : section._id
                        )
                      }
                      className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 font-black italic">
                          {sIdx + 1}
                        </div>
                        <div className="text-left">
                          <h3 className="font-bold text-white uppercase tracking-tight">
                            {section.title}
                          </h3>
                          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                            {section.lessons?.length} LESSONS
                          </p>
                        </div>
                      </div>
                      <FaChevronRight
                        className={`text-gray-600 transition-transform duration-300 ${expandedSection === section._id ? 'rotate-90' : ''}`}
                      />
                    </button>

                    {expandedSection === section._id && (
                      <div className="bg-slate-950/50 border-t border-white/5 animate-in slide-in-from-top-2 duration-300">
                        {section.lessons?.map((lesson, lIdx) => (
                          <div
                            key={lesson._id}
                            className="flex items-center gap-4 px-8 py-4 border-b border-white/5 last:border-0 group"
                          >
                            <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-[10px] font-bold text-gray-500 group-hover:text-blue-400 group-hover:bg-blue-400/10 transition">
                              {lIdx + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="text-sm font-bold text-gray-400 group-hover:text-white transition uppercase tracking-tight">
                                {lesson.title}
                              </h4>
                              {lesson.isPreview && (
                                <span className="text-[8px] font-black text-blue-500 border border-blue-500/30 px-1.5 py-0.5 rounded uppercase tracking-tighter">
                                  Preview
                                </span>
                              )}
                            </div>
                            <FaPlay
                              size={10}
                              className="text-gray-600 group-hover:text-blue-500"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            <div className="glass rounded-3xl p-8 border border-white/10 sticky top-28 shadow-2xl">
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl font-black text-white italic">
                  ₹{course.price}
                </span>
                {course.price > 0 && (
                  <span className="text-gray-500 line-through text-sm font-bold uppercase tracking-widest italic opacity-50">
                    ₹{Math.round(course.price * 1.5)}
                  </span>
                )}
              </div>

              <button
                onClick={handleEnroll}
                disabled={isEnrolled || enrolling}
                className={`w-full py-5 rounded-2xl font-black text-lg uppercase tracking-widest transition-all shadow-2xl active:scale-[0.98] italic ${
                  isEnrolled
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-500/40'
                }`}
              >
                {isEnrolled
                  ? 'Access Granted'
                  : enrolling
                    ? 'Verifying...'
                    : course.price > 0
                      ? `GET TRACK FOR ₹${course.price}`
                      : 'START LEARNING NOW'}
              </button>

              <div className="mt-10 space-y-6">
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] border-b border-white/5 pb-2">
                  Track Specs
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-gray-400">
                      <FaClock size={14} className="text-blue-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        Duration
                      </span>
                    </div>
                    <span className="text-xs font-black text-white">
                      {course.duration} HOURS
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-gray-400">
                      <FaUsers size={14} className="text-blue-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        Enrolled
                      </span>
                    </div>
                    <span className="text-xs font-black text-white">
                      {course.enrollments} STUDENTS
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-gray-400">
                      <FaStar size={14} className="text-blue-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        Rating
                      </span>
                    </div>
                    <span className="text-xs font-black text-white">
                      {course.rating.toFixed(1)} / 5.0
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-3 text-gray-400">
                      <FaUserTie size={14} className="text-blue-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        Lead Expert
                      </span>
                    </div>
                    <span className="text-xs font-black text-white">
                      {course.instructor.firstName} {course.instructor.lastName}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
