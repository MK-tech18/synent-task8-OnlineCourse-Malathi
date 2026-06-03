exports.isDemoPaymentMode = () => {
  if (process.env.DEMO_PAYMENT_MODE === 'true') {
    return true;
  }
  const keyId = process.env.RAZORPAY_KEY_ID || '';
  return !keyId || keyId.includes('1234567890123456') || keyId === 'your_razorpay_key_id';
};
