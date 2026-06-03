import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import enrollmentService from '../services/enrollmentService';
import {
  FaPlay,
  FaCheckCircle,
  FaLock,
  FaChevronRight,
  FaChevronLeft,
  FaBars,
  FaTimes,
} from 'react-icons/fa';

const LearnPage = () => {
  const { enrollmentId } = useParams();
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentLesson, setCurrentLesson] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const fetchEnrollment = useCallback(async () => {
    try {
      setLoading(true);
      const data = await enrollmentService.getEnrollmentDetails(enrollmentId);
      setEnrollment(data);

      // Set initial lesson if not set
      if (!currentLesson && data.course.sections.length > 0) {
        const firstSection = data.course.sections[0];
        if (firstSection.lessons.length > 0) {
          setCurrentLesson(firstSection.lessons[0]);
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load course content');
    } finally {
      setLoading(false);
    }
  }, [enrollmentId, currentLesson]);

  useEffect(() => {
    fetchEnrollment();
  }, [fetchEnrollment]);

  const handleMarkComplete = async (lessonId) => {
    try {
      const updatedEnrollment = await enrollmentService.markLessonComplete(
        enrollmentId,
        lessonId
      );
      setEnrollment(updatedEnrollment);
    } catch (err) {
      console.error('Error marking lesson complete:', err);
    }
  };

  if (loading && !enrollment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !enrollment) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-4">
        <div className="glass p-8 rounded-2xl border border-white/10 max-w-md">
          <p className="text-red-400 font-bold mb-4">
            {error || 'Enrollment not found'}
          </p>
          <Link
            to="/dashboard"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-500 transition"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const { course } = enrollment;

  return (
    <div className="min-h-screen flex flex-col relative z-10">
      {/* Header */}
      <header className="glass border-b border-white/5 px-6 py-4 flex items-center justify-between sticky top-0 z-[60]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white transition lg:hidden"
          >
            {sidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
          <Link
            to="/dashboard"
            className="text-gray-500 hover:text-white transition"
          >
            <FaChevronLeft size={18} />
          </Link>
          <h1 className="text-lg font-bold text-white tracking-tight line-clamp-1">
            {course.title}
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
              Your Progress
            </span>
            <span className="text-blue-400 font-black">
              {enrollment.progress}%
            </span>
          </div>
          <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden hidden sm:block">
            <div
              className="h-full bg-blue-500 transition-all duration-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
              style={{ width: `${enrollment.progress}%` }}
            />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 scrollbar-hide">
          <div className="max-w-5xl mx-auto space-y-8">
            {currentLesson ? (
              <>
                {/* Video Player */}
                <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative group">
                  {currentLesson.videoUrl ? (
                    <iframe
                      src={currentLesson.videoUrl}
                      title={currentLesson.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/40 group-hover:bg-slate-900/20 transition-colors">
                      <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.5)] cursor-pointer hover:scale-110 transition-transform">
                        <FaPlay className="text-white ml-1" size={28} />
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">
                        {currentLesson.title}
                      </h2>
                      <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mt-1">
                        Lesson {currentLesson.order}
                      </p>
                    </div>
                    <button
                      onClick={() => handleMarkComplete(currentLesson._id)}
                      disabled={enrollment.completedLessons.includes(
                        currentLesson._id
                      )}
                      className={`flex items-center gap-3 px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                        enrollment.completedLessons.includes(currentLesson._id)
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-blue-600 text-white hover:bg-blue-500 shadow-xl shadow-blue-500/20 active:scale-95'
                      }`}
                    >
                      {enrollment.completedLessons.includes(
                        currentLesson._id
                      ) ? (
                        <>
                          <FaCheckCircle /> Completed
                        </>
                      ) : (
                        'Mark as Complete'
                      )}
                    </button>
                  </div>

                  <div className="glass p-8 rounded-3xl border border-white/5 space-y-4">
                    <h3 className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                      Lesson Content
                    </h3>
                    <div className="text-gray-300 leading-relaxed text-lg">
                      {currentLesson.content ||
                        'No content available for this lesson.'}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center">
                <p className="text-gray-500 font-bold uppercase tracking-widest">
                  Select a lesson to begin learning
                </p>
              </div>
            )}
          </div>
        </main>

        {/* Sidebar Curriculum */}
        <aside
          className={`fixed inset-0 z-50 lg:relative lg:block glass-dark border-l border-white/5 w-80 flex-shrink-0 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}
        >
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="font-black text-white uppercase tracking-tighter italic">
                Course <span className="text-blue-500">Modules</span>
              </h2>
              <button
                className="lg:hidden text-gray-500"
                onClick={() => setSidebarOpen(false)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
              {course.sections.map((section, sIdx) => (
                <div key={section._id} className="space-y-3">
                  <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] px-2">
                    Module {sIdx + 1}: {section.title}
                  </h3>
                  <div className="space-y-1">
                    {section.lessons.map((lesson) => {
                      const isCompleted = enrollment.completedLessons.includes(
                        lesson._id
                      );
                      const isActive = currentLesson?._id === lesson._id;

                      return (
                        <button
                          key={lesson._id}
                          onClick={() => {
                            setCurrentLesson(lesson);
                            if (window.innerWidth < 1024) setSidebarOpen(false);
                          }}
                          className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all border ${
                            isActive
                              ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20 scale-[1.02]'
                              : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              isCompleted
                                ? 'bg-green-500/20 text-green-400'
                                : isActive
                                  ? 'bg-white/20 text-white'
                                  : 'bg-white/5 text-gray-600'
                            }`}
                          >
                            {isCompleted ? (
                              <FaCheckCircle size={14} />
                            ) : (
                              <FaPlay size={10} />
                            )}
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-xs font-bold leading-tight uppercase tracking-tight">
                              {lesson.title}
                            </p>
                            <p className="text-[10px] opacity-60 font-medium mt-0.5 uppercase">
                              15:00 MIN
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default LearnPage;
