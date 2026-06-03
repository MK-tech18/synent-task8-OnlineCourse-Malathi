import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import courseService from '../services/courseService';
import paymentService from '../services/paymentService';
import enrollmentService from '../services/enrollmentService';
import {
  FaCreditCard,
  FaMobileAlt,
  FaUniversity,
  FaArrowLeft,
} from 'react-icons/fa';

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const CheckoutPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [paymentDetails, setPaymentDetails] = useState({
    cardHolderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
    bankName: '',
    accountHolderName: '',
  });

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    alternatePhone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        phone: user.phone || '',
        alternatePhone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
      });
    }
  }, [user]);

  useEffect(() => {
    const init = async () => {
      try {
        const data = await courseService.getCourseById(courseId);
        const courseData = data.course;
        setCourse(courseData);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Failed to load course details'
        );
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [courseId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePaymentDetailsChange = (e) => {
    setPaymentDetails({ ...paymentDetails, [e.target.name]: e.target.value });
  };

  const finishEnrollment = async (paymentPayload) => {
    await paymentService.verifyPayment(paymentPayload);
    navigate('/dashboard', {
      state: { message: `Successfully enrolled in ${course.title}!` },
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setPaying(true);
    setError('');

    try {
      if (course.price <= 0) {
        await enrollmentService.enrollCourse(courseId, formData);
        navigate('/dashboard', {
          state: { message: `Successfully enrolled in ${course.title}!` },
        });
        return;
      }

      const orderData = await paymentService.createPaymentOrder(courseId, {
        ...formData,
        ...paymentDetails,
        paymentMethod:
          paymentMethod === 'card'
            ? 'credit_card'
            : paymentMethod === 'upi'
              ? 'wallet'
              : 'razorpay',
      });

      if (orderData.demoMode) {
        // Simulate payment processing
        setTimeout(async () => {
          try {
            await finishEnrollment({
              paymentId: orderData.paymentId,
              razorpay_order_id: orderData.orderId,
              razorpay_payment_id: `pay_demo_${Date.now()}`,
              razorpay_signature: 'demo_signature',
              demoMode: true,
            });
          } catch (err) {
            setError(
              err.response?.data?.message ||
                err.message ||
                'Demo payment failed'
            );
            setPaying(false);
          }
        }, 1500);
      } else {
        const loaded = await loadRazorpayScript();
        if (!loaded) {
          setError('Could not load Razorpay. Check your internet connection.');
          setPaying(false);
          return;
        }

        const options = {
          key: orderData.keyId,
          amount: orderData.amount,
          currency: orderData.currency || 'INR',
          name: 'Course Planner LMS',
          description: course.title,
          order_id: orderData.orderId,
          handler: async (response) => {
            try {
              await finishEnrollment({
                paymentId: orderData.paymentId,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                demoMode: false,
              });
            } catch (err) {
              setError(
                err.response?.data?.message ||
                  err.message ||
                  'Payment verification failed'
              );
              setPaying(false);
            }
          },
          prefill: {
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            contact: formData.phone,
          },
          theme: { color: '#2563eb' },
          modal: {
            ondismiss: () => setPaying(false),
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', () => {
          setError('Payment was cancelled or failed.');
          setPaying(false);
        });
        rzp.open();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Failed to process enrollment'
      );
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Preparing your checkout...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container mx-auto py-12 text-center">
        <p className="text-red-600 mb-4">{error || 'Course not found'}</p>
        <Link to="/courses" className="text-blue-600 hover:underline">
          Back to courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 relative z-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Column: Form */}
        <div className="glass rounded-3xl shadow-2xl border border-white/10 overflow-hidden">
          <div className="p-8 border-b border-white/5 flex items-center gap-6">
            <Link
              to={`/courses/${courseId}`}
              className="text-gray-500 hover:text-white transition"
            >
              <FaArrowLeft size={20} />
            </Link>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">
              Enrollment <span className="text-blue-500">Details</span>
            </h1>
          </div>

          <form onSubmit={handlePayment} className="p-8 space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  Alt Number
                </label>
                <input
                  type="tel"
                  name="alternatePhone"
                  value={formData.alternatePhone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                Billing Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="2"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition resize-none"
                placeholder="House No, Street, Area"
              ></textarea>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">
                  Pincode
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-500/20 border border-red-500/50 text-red-400 rounded-xl text-xs font-bold uppercase tracking-widest">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={paying}
              className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl shadow-blue-500/40 transition-all active:scale-[0.98] italic"
            >
              {paying ? (
                <span className="flex items-center justify-center gap-3">
                  <div className="animate-spin h-5 w-5 border-2 border-white/30 border-b-white rounded-full"></div>
                  Processing...
                </span>
              ) : course.price <= 0 ? (
                'Confirm Free Enrollment'
              ) : (
                `PAY ₹${course.price} SECURELY`
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Summary & Payment Methods */}
        <div className="space-y-10">
          <div className="glass rounded-3xl shadow-2xl border border-white/10 p-8">
            <h2 className="text-xl font-black text-white mb-8 uppercase tracking-tighter italic">
              Order <span className="text-blue-500">Summary</span>
            </h2>
            <div className="flex gap-6 mb-8 pb-8 border-b border-white/5">
              <div className="w-24 h-24 bg-white/5 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10">
                {course.thumbnail ? (
                  <img
                    src={course.thumbnail}
                    alt=""
                    className="w-full h-full object-cover opacity-70"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-600">
                    <FaUniversity size={32} />
                  </div>
                )}
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-bold text-white text-lg line-clamp-2 leading-tight mb-2 uppercase tracking-tight">
                  {course.title}
                </h3>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  {course.level} • {course.duration} hours
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-gray-400 font-bold text-xs uppercase tracking-widest">
                <span>Subtotal</span>
                <span>₹{course.price}</span>
              </div>
              <div className="flex justify-between text-gray-400 font-bold text-xs uppercase tracking-widest">
                <span>Tax (0%)</span>
                <span>₹0</span>
              </div>
              <div className="flex justify-between text-3xl font-black text-white pt-6 border-t border-white/5 italic">
                <span className="tracking-tighter uppercase">Total</span>
                <span className="text-blue-500">₹{course.price}</span>
              </div>
            </div>
          </div>

          {course.price > 0 && (
            <div className="glass rounded-3xl shadow-2xl border border-white/10 p-8">
              <h2 className="text-xl font-black text-white mb-8 uppercase tracking-tighter italic">
                Payment <span className="text-blue-500">Gateway</span>
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {/* Card Option */}
                <div
                  className={`rounded-2xl border transition-all overflow-hidden ${paymentMethod === 'card' ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-500/10' : 'border-white/5 bg-white/5'}`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full flex items-center gap-4 p-5 text-left transition-colors ${paymentMethod === 'card' ? 'text-blue-400' : 'text-gray-400 hover:bg-white/5'}`}
                  >
                    <FaCreditCard size={20} />
                    <div className="flex-grow">
                      <p className="font-black uppercase tracking-widest text-xs">
                        Credit / Debit Card
                      </p>
                      <p className="text-[10px] font-medium opacity-60">
                        Visa, Mastercard, RuPay, Maestro
                      </p>
                    </div>
                    {paymentMethod === 'card' && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                    )}
                  </button>

                  {paymentMethod === 'card' && (
                    <div className="p-6 bg-slate-900/50 border-t border-white/5 space-y-5 animate-in slide-in-from-top-2 duration-300">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
                          Card Holder Name
                        </label>
                        <input
                          type="text"
                          name="cardHolderName"
                          value={paymentDetails.cardHolderName}
                          onChange={handlePaymentDetailsChange}
                          required
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition text-sm"
                          placeholder="FULL NAME"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
                          Card Number
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={paymentDetails.cardNumber}
                          onChange={handlePaymentDetailsChange}
                          required
                          maxLength="16"
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition text-sm font-mono tracking-widest"
                          placeholder="0000 0000 0000 0000"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
                            Expiry
                          </label>
                          <input
                            type="text"
                            name="expiryDate"
                            value={paymentDetails.expiryDate}
                            onChange={handlePaymentDetailsChange}
                            required
                            maxLength="5"
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition text-sm font-mono"
                            placeholder="MM / YY"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
                            CVV
                          </label>
                          <input
                            type="password"
                            name="cvv"
                            value={paymentDetails.cvv}
                            onChange={handlePaymentDetailsChange}
                            required
                            maxLength="3"
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition text-sm font-mono"
                            placeholder="•••"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* UPI Option */}
                <div
                  className={`rounded-2xl border transition-all overflow-hidden ${paymentMethod === 'upi' ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-500/10' : 'border-white/5 bg-white/5'}`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`w-full flex items-center gap-4 p-5 text-left transition-colors ${paymentMethod === 'upi' ? 'text-blue-400' : 'text-gray-400 hover:bg-white/5'}`}
                  >
                    <FaMobileAlt size={20} />
                    <div className="flex-grow">
                      <p className="font-black uppercase tracking-widest text-xs">
                        UPI Transaction
                      </p>
                      <p className="text-[10px] font-medium opacity-60">
                        GPay, PhonePe, Paytm, BHIM
                      </p>
                    </div>
                    {paymentMethod === 'upi' && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                    )}
                  </button>

                  {paymentMethod === 'upi' && (
                    <div className="p-6 bg-slate-900/50 border-t border-white/5 space-y-5 animate-in slide-in-from-top-2 duration-300">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          name="upiId"
                          value={paymentDetails.upiId}
                          onChange={handlePaymentDetailsChange}
                          required
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition text-sm lowercase"
                          placeholder="username@bank"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {['GPay', 'PhonePe', 'Paytm'].map((app) => (
                          <button
                            key={app}
                            type="button"
                            onClick={() =>
                              setPaymentDetails({
                                ...paymentDetails,
                                upiId: `${formData.phone}@${app.toLowerCase()}`,
                              })
                            }
                            className="px-4 py-2 text-[9px] font-black bg-white/5 text-gray-400 border border-white/10 rounded-lg hover:border-blue-500 hover:text-white transition uppercase tracking-widest"
                          >
                            {app}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Net Banking Option */}
                <div
                  className={`rounded-2xl border transition-all overflow-hidden ${paymentMethod === 'netbanking' ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-500/10' : 'border-white/5 bg-white/5'}`}
                >
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`w-full flex items-center gap-4 p-5 text-left transition-colors ${paymentMethod === 'netbanking' ? 'text-blue-400' : 'text-gray-400 hover:bg-white/5'}`}
                  >
                    <FaUniversity size={20} />
                    <div className="flex-grow">
                      <p className="font-black uppercase tracking-widest text-xs">
                        Net Banking
                      </p>
                      <p className="text-[10px] font-medium opacity-60">
                        All major Indian banks
                      </p>
                    </div>
                    {paymentMethod === 'netbanking' && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                    )}
                  </button>

                  {paymentMethod === 'netbanking' && (
                    <div className="p-6 bg-slate-900/50 border-t border-white/5 space-y-5 animate-in slide-in-from-top-2 duration-300">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
                          Select Bank
                        </label>
                        <select
                          name="bankName"
                          value={paymentDetails.bankName}
                          onChange={handlePaymentDetailsChange}
                          required
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition text-sm appearance-none"
                        >
                          <option value="" className="bg-slate-900">
                            CHOOSE BANK
                          </option>
                          <option value="SBI" className="bg-slate-900">
                            STATE BANK OF INDIA
                          </option>
                          <option value="HDFC" className="bg-slate-900">
                            HDFC BANK
                          </option>
                          <option value="ICICI" className="bg-slate-900">
                            ICICI BANK
                          </option>
                          <option value="AXIS" className="bg-slate-900">
                            AXIS BANK
                          </option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">
                          Account Holder Name
                        </label>
                        <input
                          type="text"
                          name="accountHolderName"
                          value={paymentDetails.accountHolderName}
                          onChange={handlePaymentDetailsChange}
                          required
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-1 focus:ring-blue-500/50 outline-none transition text-sm"
                          placeholder="NAME ON ACCOUNT"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 p-5 bg-white/5 rounded-2xl flex items-start gap-4 border border-white/5">
                <div className="bg-blue-500/20 p-2 rounded-full text-blue-400 flex-shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
                <p className="text-[10px] text-gray-500 leading-relaxed font-medium uppercase tracking-wider">
                  Secure transactions via{' '}
                  <strong className="text-blue-400/80">
                    Razorpay 256-bit SSL
                  </strong>
                  . Your billing information is encrypted and processed through
                  official banking portals.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
