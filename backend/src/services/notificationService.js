const admin = require('firebase-admin');
const Notification = require('../models/Notification');

// Initialize Firebase Admin (configure with your service account)
// const serviceAccount = require('../config/firebase-key.json');
// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });

exports.sendPushNotification = async (userId, title, message, data = {}) => {
  try {
    // Get user's FCM token from database
    // const user = await User.findById(userId);
    // if (user && user.fcmToken) {
    //   await admin.messaging().send({
    //     token: user.fcmToken,
    //     notification: { title, body: message },
    //     data,
    //   });
    // }

    // Save notification to database
    const notification = new Notification({
      recipient: userId,
      title,
      message,
      type: data.type || 'system',
      relatedId: data.relatedId || null,
    });

    await notification.save();
    return notification;
  } catch (error) {
    console.error('Error sending notification:', error);
    throw error;
  }
};

exports.sendBulkNotifications = async (userIds, title, message, data = {}) => {
  try {
    const notifications = userIds.map((userId) => ({
      recipient: userId,
      title,
      message,
      type: data.type || 'system',
      relatedId: data.relatedId || null,
    }));

    await Notification.insertMany(notifications);
    return notifications;
  } catch (error) {
    console.error('Error sending bulk notifications:', error);
    throw error;
  }
};

exports.getNotifications = async (userId, limit = 20) => {
  return await Notification.find({ recipient: userId })
    .sort({ createdAt: -1 })
    .limit(limit);
};

exports.markAsRead = async (notificationId) => {
  return await Notification.findByIdAndUpdate(
    notificationId,
    {
      isRead: true,
      readAt: Date.now(),
    },
    { new: true }
  );
};

exports.deleteNotification = async (notificationId) => {
  return await Notification.findByIdAndDelete(notificationId);
};
