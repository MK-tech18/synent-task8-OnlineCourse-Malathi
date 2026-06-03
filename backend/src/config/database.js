const mongoose = require('mongoose');

const LOCAL_MONGODB_URI = 'mongodb://127.0.0.1:27017/course_planner';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || LOCAL_MONGODB_URI;

  try {
    const conn = await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    if (uri !== LOCAL_MONGODB_URI) {
      console.warn(`⚠️ MongoDB connection failed (${error.message}). Trying local MongoDB...`);
      try {
        const conn = await mongoose.connect(LOCAL_MONGODB_URI, {
          useNewUrlParser: true,
          useUnifiedTopology: true,
        });
        console.log(`✅ MongoDB Connected (local fallback): ${conn.connection.host}`);
        return conn;
      } catch (localError) {
        console.error(`❌ Local MongoDB connection failed: ${localError.message}`);
      }
    } else {
      console.error(`❌ MongoDB connection failed: ${error.message}`);
    }

    console.error('Start MongoDB locally or set a valid MONGODB_URI in backend/.env');
    process.exit(1);
  }
};

module.exports = connectDB;
