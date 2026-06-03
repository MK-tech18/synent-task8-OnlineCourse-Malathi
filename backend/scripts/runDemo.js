/**
 * Runs the full demo scenario against the live API.
 * Prerequisite: backend on :5000, MongoDB running. Run: npm run demo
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
  console.log('\n🚀 Course Planner — Demo Scenario\n');

  const health = await api('/health');
  console.log(`✓ Health: ${health.status}, database: ${health.database}`);
  if (health.database !== 'connected') {
    throw new Error('Database not connected. Start MongoDB and the backend.');
  }

  const courses = await api('/courses');
  console.log(`✓ Public catalog: ${courses.courses?.length || 0} course(s)`);
  courses.courses?.forEach((c) => console.log(`    - ${c.title} (₹${c.price})`));

  const login = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'student@demo.com', password: 'demo123' }),
  });
  const token = login.token;
  console.log(`✓ Student login: ${login.user.email}`);

  const auth = { Authorization: `Bearer ${token}` };

  const enrollments = await api('/enrollments', { headers: auth });
  console.log(`✓ Dashboard enrollments: ${enrollments.enrollments?.length || 0}`);

  const paid = courses.courses?.find((c) => c.price > 0);
  if (!paid) {
    console.log('⚠ No paid course found. Run: npm run seed');
    return;
  }

  const alreadyIn = enrollments.enrollments?.some(
    (e) => (e.course?._id || e.course)?.toString() === paid._id
  );

  if (alreadyIn) {
    console.log(`✓ Already enrolled in paid course: "${paid.title}"`);
  } else {
    const order = await api('/payments/create-order', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({ courseId: paid._id }),
    });
    console.log(`✓ Checkout order created (demo: ${order.data?.demoMode})`);

    await api('/payments/verify', {
      method: 'POST',
      headers: auth,
      body: JSON.stringify({
        paymentId: order.data.paymentId,
        razorpay_order_id: order.data.orderId,
        razorpay_payment_id: `pay_demo_${Date.now()}`,
        razorpay_signature: 'demo',
        demoMode: true,
      }),
    });
    console.log(`✓ Paid enrollment complete: "${paid.title}"`);
  }

  const instructorLogin = await api('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'instructor@demo.com', password: 'demo123' }),
  });
  console.log(`✓ Instructor login: ${instructorLogin.user.email}`);

  console.log('\n✅ Demo scenario passed!\n');
  console.log('Open in browser: http://localhost:3001');
  console.log('Student:    student@demo.com / demo123');
  console.log('Instructor: instructor@demo.com / demo123\n');
}

run().catch((err) => {
  console.error('\n❌ Demo failed:', err.message);
  console.error('   Ensure: MongoDB running, backend: npm run dev (port 5000)\n');
  process.exit(1);
});
