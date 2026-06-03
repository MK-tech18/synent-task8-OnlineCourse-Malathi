import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import enrollmentService from '../services/enrollmentService';

const DashboardPage = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const { user } = useAuth();
  const location = useLocation();
  const successMessage = location.state?.message;

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const data = await enrollmentService.getEnrollments();
      setEnrollments(data);
    } catch (error) {
      console.error('Error fetching enrollments:', error);
    } finally {
      setLoading(false);
    }
  };

  const closeReceipt = () => setSelectedEnrollment(null);

  return (
    <div className="container mx-auto py-12 px-4 relative z-10">
      <h1 className="text-5xl font-black mb-12 text-white tracking-tighter italic">
        DASH<span className="text-blue-500">BOARD</span>
      </h1>

      {successMessage && (
        <div className="bg-green-500/20 border border-green-500/50 text-green-400 px-6 py-4 rounded-xl mb-12 flex items-center gap-3 glass">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          {successMessage}
        </div>
      )}

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
        <div className="glass-dark rounded-2xl p-8 border border-white/5 shadow-2xl">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-2">
            Total Enrollments
          </p>
          <p className="text-4xl font-black text-white">{enrollments.length}</p>
        </div>
        <div className="glass-dark rounded-2xl p-8 border border-white/5 shadow-2xl">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-2">
            In Progress
          </p>
          <p className="text-4xl font-black text-blue-400">
            {enrollments.filter((e) => e.status === 'active').length}
          </p>
        </div>
        <div className="glass-dark rounded-2xl p-8 border border-white/5 shadow-2xl">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-2">
            Completed
          </p>
          <p className="text-4xl font-black text-green-400">
            {enrollments.filter((e) => e.status === 'completed').length}
          </p>
        </div>
        <div className="glass-dark rounded-2xl p-8 border border-white/5 shadow-2xl">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-2">
            Learning Hours
          </p>
          <p className="text-4xl font-black text-purple-400">
            {enrollments.reduce((acc, e) => acc + (e.course?.duration || 0), 0)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6 mb-12">
        <h2 className="text-3xl font-black text-white tracking-tighter uppercase italic">
          My <span className="text-blue-500">Courses</span>
        </h2>
        <div className="h-px bg-gradient-to-r from-blue-500/50 to-transparent flex-grow"></div>
      </div>

      {loading ? (
        <div className="text-center py-24">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-blue-500 mx-auto"></div>
        </div>
      ) : enrollments.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center border border-white/10">
          <p className="text-gray-500 font-bold uppercase tracking-widest mb-6">
            You haven't enrolled in any knowledge tracks yet
          </p>
          <a
            href="/courses"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-500/20"
          >
            Explore Courses
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {enrollments.map((enrollment) => (
            <div
              key={enrollment._id}
              className="glass-dark rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-white/5 group hover:scale-[1.02] transition-all duration-300"
            >
              {enrollment.course?.thumbnail && (
                <div className="relative overflow-hidden h-44">
                  <img
                    src={enrollment.course.thumbnail}
                    alt={enrollment.course.title}
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                </div>
              )}
              <div className="p-6 flex-grow">
                <h3 className="font-bold text-lg text-white mb-4 line-clamp-2 leading-tight">
                  {enrollment.course?.title}
                </h3>

                <div className="mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
                  <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                    <span>Progress</span>
                    <span className="text-blue-400">
                      {enrollment.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-1000"
                      style={{ width: `${enrollment.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center mb-6">
                  <span
                    className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                      enrollment.status === 'completed'
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}
                  >
                    {enrollment.status}
                  </span>
                  <button
                    onClick={() => setSelectedEnrollment(enrollment)}
                    className="text-gray-500 text-[10px] font-bold uppercase tracking-widest hover:text-white transition"
                  >
                    View Receipt
                  </button>
                </div>

                <Link
                  to={`/learn/${enrollment._id}`}
                  className="w-full block text-center bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-500 transition font-bold shadow-lg shadow-blue-500/20"
                >
                  Continue Learning
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Receipt Modal */}
      {selectedEnrollment && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
          <div className="glass-dark rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-10 relative border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <button
              onClick={closeReceipt}
              className="absolute top-6 right-6 text-gray-500 hover:text-white text-3xl transition"
            >
              &times;
            </button>

            <div className="text-center mb-10 border-b border-white/5 pb-8">
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">
                Enrollment <span className="text-blue-500">Receipt</span>
              </h2>
              <div className="flex flex-col gap-2 mt-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                <span className="text-gray-400">
                  Transaction Date:{' '}
                  {new Date(selectedEnrollment.createdAt).toLocaleString()}
                </span>
                <span className="font-mono text-blue-400/70">
                  ID:{' '}
                  {selectedEnrollment.payment?._id || selectedEnrollment._id}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
              <div className="space-y-8">
                <div>
                  <h3 className="font-bold text-gray-500 mb-4 border-b border-white/5 pb-2 text-[10px] uppercase tracking-[0.2em]">
                    Customer Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                        Name:
                      </span>
                      <span className="font-bold text-white text-sm">
                        {selectedEnrollment.firstName}{' '}
                        {selectedEnrollment.lastName}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                        Email:
                      </span>
                      <span className="font-bold text-white text-sm">
                        {selectedEnrollment.email}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                        Mobile:
                      </span>
                      <span className="font-bold text-white text-sm">
                        {selectedEnrollment.phone}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-500 mb-4 border-b border-white/5 pb-2 text-[10px] uppercase tracking-[0.2em]">
                    Payment Details
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                        Order ID:
                      </span>
                      <span className="font-mono text-xs font-bold text-blue-400/80">
                        {selectedEnrollment.payment?.razorpayOrderId || 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                        Status:
                      </span>
                      <span className="font-black text-[10px] px-2 py-0.5 rounded bg-green-500/20 text-green-400 border border-green-500/30 uppercase tracking-widest">
                        {selectedEnrollment.payment?.status || 'completed'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                        Method:
                      </span>
                      <span className="font-bold text-white uppercase text-[10px] tracking-widest">
                        {selectedEnrollment.payment?.paymentMethod?.replace(
                          '_',
                          ' '
                        ) || 'FREE'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-500 mb-4 border-b border-white/5 pb-2 text-[10px] uppercase tracking-[0.2em]">
                  Billing Address
                </h3>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                  <p className="text-white font-bold mb-2">
                    {selectedEnrollment.firstName} {selectedEnrollment.lastName}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {selectedEnrollment.address}
                  </p>
                  <p className="text-blue-400 font-black text-sm uppercase tracking-tighter">
                    {selectedEnrollment.city}, {selectedEnrollment.state} -{' '}
                    {selectedEnrollment.pincode}
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-10 bg-blue-600 text-white p-8 rounded-3xl shadow-2xl shadow-blue-500/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>

              <h3 className="font-bold mb-6 border-b border-white/20 pb-2 text-[10px] uppercase tracking-[0.2em]">
                Enrolled Course
              </h3>
              <div className="flex justify-between mb-2 items-center relative z-10">
                <span className="font-black text-2xl tracking-tighter uppercase italic">
                  {selectedEnrollment.course?.title}
                </span>
                <span className="font-black text-3xl">
                  ₹{selectedEnrollment.course?.price}
                </span>
              </div>
              <div className="flex justify-between text-4xl font-black border-t border-white/30 pt-6 mt-6 relative z-10 italic">
                <span className="uppercase tracking-tighter">TOTAL PAID</span>
                <span className="text-blue-200">
                  ₹{selectedEnrollment.course?.price}
                </span>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={closeReceipt}
                className="bg-white/5 text-gray-400 px-10 py-3 rounded-xl font-bold hover:bg-white/10 hover:text-white transition border border-white/5 uppercase tracking-widest text-xs"
              >
                Close Receipt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
