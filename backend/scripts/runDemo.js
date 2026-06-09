/**
 * Comprehensive Test Scenario Script for Course Planner LMS.
 * This script tests the end-to-end flow:
 * 1. Admin/Instructor: Add a new course.
 * 2. Admin/Instructor: Add a module and lesson to that course.
 * 3. Admin/Instructor: Publish and update the course.
 * 4. Student: Browse the catalog.
 * 5. Student: Enroll and pay (Demo Mode).
 * 6. Student: Access the learning track and progress.
 * 7. Admin: Monitor users and global enrollments.
 */

const API = process.env.API_BASE_URL || 'http://localhost:5000/api';

async function api(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    throw new Error(data.message || data.raw || `HTTP ${res.status}`);
  }
  return data;
}

async function run() {
  console.log('\n🚀 COURSE PLANNER — END-TO-END VALIDATION SCRIPT\n');

  // --- PREPARATION ---
  console.log('--- Step 1: Authentication ---');
  const adminLogin = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'instructor@demo.com', password: 'demo123' }),
  });
  const studentLogin = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'student@demo.com', password: 'demo123' }),
  });
  console.log(`✓ Admin: ${adminLogin.user.firstName} (Authenticated)`);
  console.log(`✓ Student: ${studentLogin.user.firstName} (Authenticated)`);

  const adminToken = { Authorization: `Bearer ${adminLogin.token}` };
  const studentToken = { Authorization: `Bearer ${studentLogin.token}` };

  // --- ADMIN: COURSE MANAGEMENT ---
  console.log('\n--- Step 2: Admin — Creating a New Track ---');
  const courseRes = await api('/courses', {
    method: 'POST',
    headers: adminToken,
    body: JSON.stringify({
      title: 'Advanced System Testing Track',
      description: 'Master the art of automated validation and system architecture testing.',
      category: 'Programming',
      level: 'Advanced',
      price: 2499,
      duration: 12,
      isPublished: false
    })
  });
  const courseId = courseRes.course._id;
  console.log(`✓ Track Created: "${courseRes.course.title}" (ID: ${courseId})`);

  console.log('\n--- Step 3: Admin — Adding Modules & Lessons ---');
  const sectionRes = await api(`/content/${courseId}/sections`, {
    method: 'POST',
    headers: adminToken,
    body: JSON.stringify({ title: 'Module 1: Test Foundations', order: 1 })
  });
  const sectionId = sectionRes.section._id;
  console.log(`✓ Module Added: "${sectionRes.section.title}"`);

  const lessonRes = await api(`/content/sections/${sectionId}/lessons`, {
    method: 'POST',
    headers: adminToken,
    body: JSON.stringify({ 
      title: 'Lesson 1.1: Automated Unit Testing', 
      videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw',
      order: 1 
    })
  });
  console.log(`✓ Lesson Added: "${lessonRes.lesson.title}"`);

  console.log('\n--- Step 4: Admin — Publishing the Track ---');
  await api(`/courses/${courseId}/publish`, {
    method: 'POST',
    headers: adminToken
  });
  console.log(`✓ Track Published and Live`);

  // --- STUDENT: BROWSING & ENROLLMENT ---
  console.log('\n--- Step 5: Student — Browsing the Catalog ---');
  const catalog = await api('/courses', { headers: studentToken });
  const foundTrack = catalog.courses.find(c => c._id === courseId);
  console.log(`✓ Track Found in Catalog: ${foundTrack ? 'YES' : 'NO'}`);

  console.log('\n--- Step 6: Student — Enrollment & Payment Flow ---');
  const orderRes = await api('/payments/create-order', {
    method: 'POST',
    headers: studentToken,
    body: JSON.stringify({ 
      courseId: courseId,
      firstName: studentLogin.user.firstName,
      lastName: studentLogin.user.lastName,
      email: studentLogin.user.email,
      phone: '9876543210'
    })
  });
  console.log(`✓ Payment Order Created: ${orderRes.data.orderId}`);

  const verifyRes = await api('/payments/verify', {
    method: 'POST',
    headers: studentToken,
    body: JSON.stringify({
      paymentId: orderRes.data.paymentId,
      razorpay_order_id: orderRes.data.orderId,
      razorpay_payment_id: `pay_demo_${Date.now()}`,
      razorpay_signature: 'demo_signature',
      demoMode: true
    })
  });
  const enrollmentId = verifyRes.enrollment._id;
  console.log(`✓ Payment Verified. Enrollment ID: ${enrollmentId}`);

  // --- STUDENT: LEARNING ---
  console.log('\n--- Step 7: Student — Accessing Content & Progress ---');
  const enrollmentDetails = await api(`/enrollments/${enrollmentId}`, { headers: studentToken });
  const targetLessonId = enrollmentDetails.course.sections[0].lessons[0]._id;
  console.log(`✓ Content Accessed. Total Modules: ${enrollmentDetails.course.sections.length}`);

  const progressRes = await api('/enrollments/mark-complete', {
    method: 'POST',
    headers: studentToken,
    body: JSON.stringify({ enrollmentId, lessonId: targetLessonId })
  });
  console.log(`✓ Progress Updated: ${progressRes.enrollment.progress}% complete`);

  // --- ADMIN: MONITORING ---
  console.log('\n--- Step 8: Admin — System Monitoring ---');
  const allEnrollments = await api('/enrollments/admin/all', { headers: adminToken });
  const currentEnrollment = allEnrollments.enrollments.find(e => e._id === enrollmentId);
  console.log(`✓ Admin Monitoring: Found enrollment for student "${currentEnrollment.student.firstName}"`);

  // --- CLEANUP ---
  console.log('\n--- Step 9: Cleanup — Deleting Test Track ---');
  await api(`/courses/${courseId}`, {
    method: 'DELETE',
    headers: adminToken
  });
  console.log(`✓ Cleanup: Test track deleted from system`);

  console.log('\n✨ ALL SYSTEM SCENARIOS VERIFIED SUCCESSFULLY! ✨\n');
}

run().catch((err) => {
  console.error('\n❌ SCRIPT FAILED:', err.message);
  process.exit(1);
});
